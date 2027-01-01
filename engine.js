/* ZA DATA LENS — deterministic, local CSV data-quality engine.
 * Developed for Zaid Saad Alanazi. No network or third-party dependencies. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.DataLens = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  const LIMITS = Object.freeze({bytes: 5 * 1024 * 1024, rows: 20000, columns: 80, rules: 50, sample: 1000, cell: 20000});
  const TYPES = Object.freeze({
    required: "completeness", unique: "uniqueness", email: "validity",
    date: "validity", number: "validity", range: "validity", allowed: "consistency",
    conditional: "consistency"
  });
  const DIMENSIONS = ["completeness", "uniqueness", "validity", "consistency"];
  const clean = v => String(v ?? "").trim();
  const pct = (n,d) => d ? Math.round(n / d * 1000) / 10 : null;
  function parseCSV(input) {
    if (typeof input !== "string") throw Error("CSV_TEXT");
    if (input.length > LIMITS.bytes) throw Error("CSV_SIZE");
    let src = input.replace(/^\uFEFF/, ""), rows = [], row = [], val = "", state = 0;
    // state: 0 normal, 1 quoted, 2 just-closed quoted field
    const field = () => { if (val.length > LIMITS.cell) throw Error("CELL_SIZE"); row.push(val); if(row.length > LIMITS.columns) throw Error("COLUMN_LIMIT"); val = ""; state = 0; };
    const record = () => { field(); if (row.some(x => x !== "") || row.length > 1) { rows.push(row); if(rows.length > LIMITS.rows + 1) throw Error("ROW_LIMIT"); } row = []; };
    for (let i=0;i<src.length;i++) {
      const c = src[i];
      if (state === 1) {
        if (c === '"') { if(src[i+1] === '"') { val += '"'; i++; } else state=2; }
        else val += c;
      } else if (c === ',') field();
      else if (c === '\n' || c === '\r') { if(c==='\r'&&src[i+1]==='\n')i++; record(); }
      else if (state === 2) throw Error("CSV_QUOTE");
      else if (c === '"') { if(val.length) throw Error("CSV_QUOTE"); state=1; }
      else val += c;
    }
    if (state === 1) throw Error("CSV_QUOTE");
    if (row.length || val.length || state === 2) record();
    if (rows.length < 2) throw Error("CSV_EMPTY");
    const headers = rows.shift().map(clean);
    if (headers.some(h=>!h || h.length>200) || new Set(headers).size !== headers.length) throw Error("CSV_HEADERS");
    if (rows.some(r=>r.length!==headers.length)) throw Error("CSV_WIDTH");
    return {headers,rows};
  }
  const decimal = /^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][-+]?\d+)?$/;
  const isNum = v => decimal.test(v) && Number.isFinite(Number(v));
  function isDate(v) {
    if(!/^\d{4}-\d{2}-\d{2}$/.test(v))return false;
    const [y,m,d]=v.split("-").map(Number);
    if(y<1||m<1||m>12||d<1)return false;
    const leap=y%4===0&&(y%100!==0||y%400===0);
    const days=[31,leap?29:28,31,30,31,30,31,31,30,31,30,31];
    return d<=days[m-1];
  }
  const email = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;
  function validateRule(rule,headers) {
    if(!rule || !Object.hasOwn(TYPES,rule.type) || !headers.includes(rule.field)) throw Error("RULE_INVALID");
    if(rule.type==="range"&&(!isNum(clean(rule.min))||!isNum(clean(rule.max))||Number(rule.min)>Number(rule.max)))throw Error("RULE_RANGE");
    if(rule.type==="allowed"&&(!Array.isArray(rule.values)||!rule.values.map(clean).some(Boolean)))throw Error("RULE_VALUES");
    if(rule.type==="conditional"&&(!headers.includes(rule.whenField)||!clean(rule.whenValue)))throw Error("RULE_CONDITION");
  }
  function analyze(dataset, rules) {
    if(!dataset || !Array.isArray(dataset.headers)||!Array.isArray(dataset.rows)||!dataset.rows.length)throw Error("CSV_EMPTY");
    if(!Array.isArray(rules)||!rules.length||rules.length>LIMITS.rules)throw Error("RULE_COUNT");
    const {headers,rows}=dataset;
    const dimensions=Object.fromEntries(DIMENSIONS.map(k=>[k,{passed:0,failed:0,skipped:0}]));
    const total={passed:0,failed:0,skipped:0}, affected=new Set(), sample=[], outcomes=[];
    const seenRule=new Set();
    for(let j=0;j<rules.length;j++) {
      const rule=rules[j]; validateRule(rule,headers);
      const dim=TYPES[rule.type], index=headers.indexOf(rule.field), whenIndex=headers.indexOf(rule.whenField);
      const id=String(rule.id || "R"+(j+1));
      if(seenRule.has(id))throw Error("RULE_ID"); seenRule.add(id);
      const result={id,type:rule.type,field:rule.field,dimension:dim,passed:0,failed:0,skipped:0};
      const counts=new Map(), options=new Set((rule.values||[]).map(clean).filter(Boolean));
      if(rule.type==="unique") for(const row of rows){const v=clean(row[index]);if(v)counts.set(v,(counts.get(v)||0)+1);}
      for(let i=0;i<rows.length;i++){
        const v=clean(rows[i][index]); let passed=null;
        switch(rule.type){
          case "required": passed=Boolean(v);break;
          case "conditional": if(clean(rows[i][whenIndex])===clean(rule.whenValue))passed=Boolean(v);break;
          case "unique": if(v)passed=counts.get(v)===1;break;
          case "email": if(v)passed=email.test(v);break;
          case "date": if(v)passed=isDate(v);break;
          case "number": if(v)passed=isNum(v);break;
          case "range": if(v)passed=isNum(v)&&Number(v)>=Number(rule.min)&&Number(v)<=Number(rule.max);break;
          case "allowed": if(v)passed=options.has(v);break;
        }
        const key=passed===null?"skipped":passed?"passed":"failed";
        result[key]++; dimensions[dim][key]++;total[key]++;
        if(passed===false){affected.add(i);if(sample.length<LIMITS.sample)sample.push({record:i+1,rule:id,field:rule.field,type:rule.type,dimension:dim});}
      }
      result.score=pct(result.passed,result.passed+result.failed);outcomes.push(result);
    }
    for(const d of Object.values(dimensions))d.score=pct(d.passed,d.passed+d.failed);
    const profiles=headers.map((field,index)=>{
      let missing=0;const distinct=new Set();
      for(const row of rows){const v=clean(row[index]);if(v)distinct.add(v);else missing++;}
      return {field,missing,nonEmpty:rows.length-missing,distinctNonEmpty:distinct.size,completeness:pct(rows.length-missing,rows.length)};
    });
    const coverage={checkedColumns:new Set(rules.map(r=>r.field)).size,columns:headers.length};
    return {schemaVersion:"1.0",records:rows.length,columns:headers.length,ruleCount:rules.length,coverage,
      score:pct(total.passed,total.passed+total.failed),affectedRecords:affected.size,totals:total,dimensions,outcomes,profiles,
      issues:sample,issuesTruncated:total.failed>sample.length};
  }
  function safeCSV(value) {
    let s=String(value??"");
    // Prevent spreadsheet formula execution in exported text.
    if(/^[\s\u0000-\u001F]*[=+\-@]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;
    return '"'+s.replace(/"/g,'""')+'"';
  }
  function issuesCSV(report) {
    return "\uFEFF"+["record,rule,field,type,dimension",...report.issues.map(i=>[i.record,i.rule,i.field,i.type,i.dimension].map(safeCSV).join(","))].join("\r\n");
  }
  return Object.freeze({LIMITS,TYPES,DIMENSIONS,parseCSV,analyze,issuesCSV,isDate});
});
