"use strict";
const $=id=>document.getElementById(id);
const translations={
en:{
subtitle:"Data Quality & Governance",local:"Local processing",eyebrow:"DATA QUALITY WORKSPACE",heading:"Trust begins with data.",intro:"Profile a CSV dataset, apply explicit rules and turn evidence into a practical improvement plan.",developer:"DEVELOPED BY",dataset:"Dataset",datasetHelp:"Use the synthetic sample or choose a CSV file. Data never leaves this page.",selectFile:"Choose CSV file",fileLimit:"UTF-8 · max 5 MB · 20,000 records",demo:"Load demo",reset:"Reset",rules:"Quality rules",rulesHelp:"Define the checks. Blank optional values are skipped unless a required rule applies.",field:"Column",check:"Check type",add:"+ Add rule",run:"Run assessment",reportLabel:"ASSESSMENT RESULTS",reportTitle:"Data quality report",json:"Export JSON",csv:"Issue CSV",print:"Print / PDF",synthetic:"Synthetic demonstration — not real organizational data.",qualityScore:"Quality score",scoreNote:"Passed / evaluated checks",records:"Records",failures:"Failed checks",affected:"Affected records",dimensions:"Quality dimensions",priorities:"Improvement priorities",ruleBreakdown:"Rule-level results",rule:"Rule",pass:"Passed",fail:"Failed",skip:"Skipped",result:"Score",issueSample:"Issue sample",record:"Record",dimension:"Dimension",profile:"Column profile",nonEmpty:"Non-empty",missing:"Missing",distinct:"Distinct non-empty",completeness:"Completeness",uniqueness:"Uniqueness",validity:"Validity",consistency:"Consistency",method:"This score reflects only configured rules and evaluated checks. It does not establish factual accuracy, complete governance, or regulatory compliance. Record numbers refer to logical data records excluding the header. Exports omit cell values but may expose column names and structure; review before sharing.",footer:"Deterministic rules · No cloud uploads",required:"Required",unique:"Unique",email:"Email syntax",date:"ISO date (YYYY-MM-DD)",number:"Number",range:"Numeric range",allowed:"Allowed values",conditional:"Required when another column matches",min:"Minimum",max:"Maximum",values:"Allowed values (separate with |)",whenField:"Condition column",whenValue:"Condition value",remove:"Remove",noData:"Choose a file or load the synthetic demo.",noRules:"Add a rule to begin.",demoName:"Synthetic operations dataset",columns:"columns",checked:"columns checked",checks:"evaluated checks",skipped:"checks skipped",noPriority:"No failed checks in the configured rules.",sampleNote:"Showing {shown} of {total} failed checks. CSV/JSON exports include up to 1,000 observations; totals include all.",reportDate:"Report generated",ruleError:"Check the rule settings before adding it.",requiredFix:"Identify missing values and confirm required fields with the data owner.",uniqueFix:"Investigate duplicate values; confirm the intended business key before merging or deleting records.",emailFix:"Correct malformed email syntax; syntax does not establish ownership or deliverability.",dateFix:"Confirm valid calendar dates using the YYYY-MM-DD format.",numberFix:"Review data types and normalize approved numeric formats.",rangeFix:"Review values against the configured numeric range and validate exceptions.",allowedFix:"Confirm the approved vocabulary and align inconsistent values.",conditionalFix:"Review dependent fields for records meeting the configured condition.",CSV_TEXT:"Choose a valid CSV text file.",CSV_SIZE:"The file exceeds 5 MB.",CELL_SIZE:"A cell exceeds the supported length.",COLUMN_LIMIT:"The maximum is 80 columns.",ROW_LIMIT:"The maximum is 20,000 records.",CSV_QUOTE:"Malformed CSV quoting. Use a valid comma-separated export.",CSV_EMPTY:"The CSV must include a header and at least one data record.",CSV_HEADERS:"Column names must be non-empty, unique and no longer than 200 characters.",CSV_WIDTH:"Every record must have the same number of fields as the header.",RULE_INVALID:"Choose a valid column and rule.",RULE_RANGE:"Enter a valid numeric minimum and maximum.",RULE_VALUES:"Enter at least one allowed value.",RULE_CONDITION:"Choose a condition column and enter a matching value.",RULE_COUNT:"Add between 1 and 50 rules.",RULE_ID:"Rule IDs must be unique.",READ_ERROR:"Could not read a valid UTF-8 file.",FILE_TYPE:"Choose a CSV file."
},
ar:{
subtitle:"جودة البيانات وحوكمتها",local:"معالجة محلية",eyebrow:"مساحة عمل جودة البيانات",heading:"الثقة تبدأ من البيانات.",intro:"حلّل خصائص ملف CSV، وطبّق قواعد واضحة، وحوّل الأدلة إلى أولويات تحسين عملية.",developer:"تطوير",dataset:"مجموعة البيانات",datasetHelp:"استخدم العينة الاصطناعية أو اختر ملف CSV. البيانات لا تغادر هذه الصفحة.",selectFile:"اختر ملف CSV",fileLimit:"UTF-8 · حتى 5 MB · 20,000 سجل",demo:"تحميل العينة التجريبية",reset:"إعادة ضبط",rules:"قواعد الجودة",rulesHelp:"حدّد الفحوصات. تُتجاوز القيم الاختيارية الفارغة ما لم تطبق قاعدة إلزامية.",field:"العمود",check:"نوع الفحص",add:"+ إضافة قاعدة",run:"بدء التقييم",reportLabel:"نتائج التقييم",reportTitle:"تقرير جودة البيانات",json:"تصدير JSON",csv:"ملاحظات CSV",print:"طباعة / PDF",synthetic:"عينة اصطناعية للتجربة — ليست بيانات مؤسسية حقيقية.",qualityScore:"مؤشر الجودة",scoreNote:"الفحوصات الناجحة / المقيّمة",records:"السجلات",failures:"الفحوصات غير المستوفاة",affected:"السجلات المتأثرة",dimensions:"أبعاد جودة البيانات",priorities:"أولويات التحسين",ruleBreakdown:"نتائج القواعد",rule:"القاعدة",pass:"مستوفى",fail:"غير مستوفى",skip:"متجاوز",result:"المؤشر",issueSample:"عينة الملاحظات",record:"السجل",dimension:"البُعد",profile:"خصائص الأعمدة",nonEmpty:"غير فارغة",missing:"فارغة",distinct:"قيم مميزة غير فارغة",completeness:"الاكتمال",uniqueness:"التفرّد",validity:"الصلاحية",consistency:"الاتساق",method:"يعكس المؤشر القواعد المحددة والفحوصات المقيّمة فقط؛ ولا يثبت دقة البيانات الفعلية أو اكتمال الحوكمة أو الامتثال النظامي. أرقام السجلات تشير إلى السجلات المنطقية دون صف العناوين. لا تتضمن الصادرات قيم الخلايا، لكنها قد تكشف أسماء الأعمدة وهيكل البيانات؛ راجعها قبل المشاركة.",footer:"قواعد محددة · دون إرسال سحابي",required:"حقل إلزامي",unique:"قيم فريدة",email:"صيغة البريد الإلكتروني",date:"تاريخ ISO (YYYY-MM-DD)",number:"قيمة رقمية",range:"نطاق رقمي",allowed:"القيم المسموحة",conditional:"إلزامي عند تحقق شرط في عمود آخر",min:"الحد الأدنى",max:"الحد الأعلى",values:"القيم المسموحة (الفاصل |)",whenField:"عمود الشرط",whenValue:"قيمة الشرط",remove:"حذف",noData:"اختر ملفًا أو حمّل العينة التجريبية.",noRules:"أضف قاعدة للبدء.",demoName:"عينة عمليات اصطناعية",columns:"عمود",checked:"أعمدة مقيّمة",checks:"فحص مقيّم",skipped:"فحص متجاوز",noPriority:"لا توجد فحوصات غير مستوفاة في القواعد المحددة.",sampleNote:"معروض {shown} من {total} فحص غير مستوفى. تتضمن الصادرات حتى 1,000 ملاحظة؛ وتشمل الإجماليات جميع النتائج.",reportDate:"وقت إصدار التقرير",ruleError:"تحقق من إعدادات القاعدة قبل إضافتها.",requiredFix:"تحقق من القيم الناقصة واعتمد الحقول الإلزامية مع مالك البيانات.",uniqueFix:"راجع القيم المكررة وتأكد من مفتاح العمل المعتمد قبل دمج السجلات أو حذفها.",emailFix:"صحح صيغة البريد؛ صحة الصيغة لا تثبت الملكية أو إمكانية التسليم.",dateFix:"تحقق من التواريخ الفعلية وفق الصيغة YYYY-MM-DD.",numberFix:"راجع أنواع البيانات ووحّد الصيغ الرقمية المعتمدة.",rangeFix:"راجع القيم خارج النطاق المعتمد وتحقق من الاستثناءات.",allowedFix:"راجع قائمة القيم المعتمدة ووحّد القيم غير المتسقة.",conditionalFix:"راجع الحقول التابعة للسجلات التي تحقق الشرط.",CSV_TEXT:"اختر ملف CSV نصيًا صالحًا.",CSV_SIZE:"يتجاوز الملف 5 MB.",CELL_SIZE:"تجاوز طول إحدى الخلايا الحد المدعوم.",COLUMN_LIMIT:"الحد الأقصى 80 عمودًا.",ROW_LIMIT:"الحد الأقصى 20,000 سجل.",CSV_QUOTE:"علامات اقتباس غير صالحة في CSV.",CSV_EMPTY:"يجب أن يحتوي الملف على عناوين وسجل بيانات واحد على الأقل.",CSV_HEADERS:"يجب أن تكون أسماء الأعمدة فريدة وغير فارغة ولا تتجاوز 200 حرف.",CSV_WIDTH:"يجب أن يتطابق عدد الحقول في كل سجل مع العناوين.",RULE_INVALID:"اختر عمودًا وقاعدة صالحين.",RULE_RANGE:"أدخل حدين رقميين صالحين.",RULE_VALUES:"أدخل قيمة مسموحة واحدة على الأقل.",RULE_CONDITION:"اختر عمود الشرط وقيمته.",RULE_COUNT:"أضف من قاعدة واحدة إلى 50 قاعدة.",RULE_ID:"يجب أن تكون معرفات القواعد فريدة.",READ_ERROR:"تعذرت قراءة ملف UTF-8 صالح.",FILE_TYPE:"اختر ملف CSV."
}};
let lang="en",dataset=null,source="",mode="",rules=[],report=null,nextID=1,loadID=0;
const t=k=>translations[lang][k]||k;
const num=n=>new Intl.NumberFormat(lang==="ar"?"ar-SA":"en-US",{maximumFractionDigits:1}).format(n);
const score=n=>n===null?"—":num(n)+"%";
function el(tag,txt,cls){const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e;}
function option(value,label){const e=el("option",label);e.value=value;return e;}
function showError(msg){$("error").textContent=t(msg);$("error").hidden=false;}
function clearError(){$("error").hidden=true;$("error").textContent="";}
function clearReport(){report=null;$("report").hidden=true;}
function fillSelect(node,values,labels){const current=node.value;node.replaceChildren(...values.map(v=>option(v,labels?labels(v):v)));if(values.includes(current))node.value=current;}
function renderOptions(){
  const type=$("type").value,box=$("options");box.replaceChildren();
  function field(id,label,kind,value=""){
    const lab=el("label");lab.append(el("span",t(label)));let input;
    if(kind==="select"){input=el("select");fillSelect(input,dataset?dataset.headers:[]);}
    else{input=el("input");input.type=kind;input.value=value;if(kind==="number")input.step="any";}
    input.id=id;input.required=true;lab.append(input);box.append(lab);
  }
  if(type==="range"){field("min","min","number","0");field("max","max","number","100");}
  if(type==="allowed")field("allowed","values","text");
  if(type==="conditional"){field("whenField","whenField","select");field("whenValue","whenValue","text");}
}
function renderDataset(){
  const info=$("datasetInfo");info.replaceChildren();
  if(!dataset){info.append(el("span",t("noData")));return;}
  info.append(el("strong",mode==="demo"?t("demoName"):source),el("span",num(dataset.rows.length)+" "+t("records")+" · "+num(dataset.headers.length)+" "+t("columns")));
}
function ruleDetail(r){
  if(r.type==="range")return r.min+" – "+r.max;
  if(r.type==="allowed")return r.values.join(" | ");
  if(r.type==="conditional")return r.whenField+" = "+r.whenValue;
  return t(DataLens.TYPES[r.type]);
}
function renderRules(){
  const box=$("rulesList");box.replaceChildren();$("ruleCount").textContent=String(rules.length);
  if(!rules.length)box.append(el("div",t("noRules"),"empty"));
  for(const r of rules){
    const item=el("div",undefined,"rule-item"),desc=el("span");
    desc.append(el("strong",r.id+" · "+t(r.type)+" · "+r.field),el("small",ruleDetail(r)));
    const remove=el("button",t("remove"),"remove");remove.type="button";remove.addEventListener("click",()=>{rules=rules.filter(x=>x.id!==r.id);clearReport();renderRules();});
    item.append(desc,remove);box.append(item);
  }
  $("run").disabled=!dataset||!rules.length;
  $("add").disabled=!dataset||rules.length>=DataLens.LIMITS.rules;
}
function updateInputs(){
  fillSelect($("field"),dataset?dataset.headers:[]);
  fillSelect($("type"),Object.keys(DataLens.TYPES),t);
  $("field").disabled=!dataset;$("type").disabled=!dataset;
  renderOptions();renderDataset();renderRules();
}
function applyLanguage(){
  document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  $("language").textContent=lang==="ar"?"English":"العربية";
  document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
  updateInputs();if(report)renderReport();
}
function loadDemo(){
  loadID++;$("file").value="";clearError();clearReport();
  dataset=DataLens.parseCSV(window.DEMO_DATA.csv);source="synthetic-demo";mode="demo";
  rules=window.DEMO_DATA.rules.map(r=>({...r}));nextID=rules.length+1;updateInputs();runAssessment();
}
function reset(){
  loadID++;dataset=null;source="";mode="";rules=[];nextID=1;$("file").value="";clearError();clearReport();updateInputs();
}
async function loadFile(event){
  const file=event.target.files[0];if(!file)return;
  const id=++loadID;dataset=null;rules=[];nextID=1;clearError();clearReport();updateInputs();
  try{
    if(!file.name.toLowerCase().endsWith(".csv"))throw Error("FILE_TYPE");
    if(file.size>DataLens.LIMITS.bytes)throw Error("CSV_SIZE");
    const buf=await file.arrayBuffer();if(id!==loadID)return;
    let content;try{content=new TextDecoder("utf-8",{fatal:true}).decode(buf);}catch{throw Error("READ_ERROR");}
    const data=DataLens.parseCSV(content);
    dataset=data;source=file.name;mode="import";updateInputs();
  }catch(e){if(id===loadID)showError(translations.en[e.message]?e.message:"READ_ERROR");}
}
function addRule(e){
  e.preventDefault();clearError();if(!dataset||rules.length>=DataLens.LIMITS.rules)return;
  const rule={id:"R"+String(nextID).padStart(2,"0"),type:$("type").value,field:$("field").value};
  if(rule.type==="range"){rule.min=$("min").value;rule.max=$("max").value;if(!rule.min||!rule.max||Number(rule.min)>Number(rule.max)){showError("RULE_RANGE");return;}}
  if(rule.type==="allowed"){rule.values=$("allowed").value.split("|").map(v=>v.trim()).filter(Boolean);if(!rule.values.length){showError("RULE_VALUES");return;}}
  if(rule.type==="conditional"){rule.whenField=$("whenField").value;rule.whenValue=$("whenValue").value.trim();if(!rule.whenValue){showError("RULE_CONDITION");return;}}
  rules.push(rule);nextID++;clearReport();renderRules();
}
function runAssessment(){
  clearError();try{
    const result=DataLens.analyze(dataset,rules);
    report={...result,tool:"ZA DATA LENS",version:"1.0.0",mode,generatedAt:new Date().toISOString()};
    renderReport();
  }catch(e){clearReport();showError(translations.en[e.message]?e.message:"RULE_INVALID");}
}
function tableRow(tbody,values){const tr=el("tr");for(const v of values)tr.append(el("td",String(v)));tbody.append(tr);}
function renderReport(){
  $("report").hidden=false;$("demoNotice").hidden=mode!=="demo";
  $("reportContext").textContent=(mode==="demo"?t("demoName"):source)+" · "+t("reportDate")+": "+new Date(report.generatedAt).toLocaleString(lang==="ar"?"ar-SA":"en-US");
  $("score").textContent=score(report.score);$("records").textContent=num(report.records);
  $("coverage").textContent=num(report.coverage.checkedColumns)+"/"+num(report.columns)+" "+t("checked");
  $("failures").textContent=num(report.totals.failed);$("evaluated").textContent=num(report.totals.passed+report.totals.failed)+" "+t("checks");
  $("affected").textContent=num(report.affectedRecords);$("skipped").textContent=num(report.totals.skipped)+" "+t("skipped");
  const dims=$("dimensions");dims.replaceChildren();
  for(const k of DataLens.DIMENSIONS){const d=report.dimensions[k],wrap=el("div"),label=el("div",undefined,"dimension-label");label.append(el("span",t(k)),el("b",score(d.score)));wrap.append(label);const bar=el("progress",undefined,"meter");bar.max=100;bar.value=d.score??0;bar.setAttribute("aria-label",t(k)+": "+score(d.score));wrap.append(bar);dims.append(wrap);}
  const priorities=$("priorities");priorities.replaceChildren();
  const sorted=report.outcomes.filter(r=>r.failed>0).sort((a,b)=>b.failed-a.failed||a.id.localeCompare(b.id)).slice(0,3);
  if(!sorted.length)priorities.append(el("p",t("noPriority"),"empty"));
  sorted.forEach(r=>{const item=el("div",undefined,"priority");item.append(el("strong",t(r.type)+" · "+r.field+" · "+num(r.failed)+" "+t("fail")),el("p",t(r.type+"Fix")));priorities.append(item);});
  const profile=$("profiles");profile.replaceChildren();
  for(const p of report.profiles)tableRow(profile,[p.field,num(p.nonEmpty),num(p.missing),num(p.distinctNonEmpty),score(p.completeness)]);
  const rows=$("ruleResults");rows.replaceChildren();
  for(const r of report.outcomes)tableRow(rows,[r.id+" · "+t(r.type),r.field,num(r.passed),num(r.failed),num(r.skipped),score(r.score)]);
  const issues=$("issues");issues.replaceChildren();
  const shown=report.issues.slice(0,100);
  shown.forEach(i=>tableRow(issues,[num(i.record),i.rule+" · "+t(i.type),i.field,t(i.dimension)]));
  $("issueNote").textContent=t("sampleNote").replace("{shown}",num(shown.length)).replace("{total}",num(report.totals.failed));
}
function download(content,name,type){
  if(!report)return;
  const url=URL.createObjectURL(new Blob([content],{type})),a=el("a");
  a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
$("language").addEventListener("click",()=>{lang=lang==="en"?"ar":"en";applyLanguage();});
$("demo").addEventListener("click",loadDemo);$("reset").addEventListener("click",reset);
$("file").addEventListener("change",loadFile);$("type").addEventListener("change",renderOptions);
$("ruleForm").addEventListener("submit",addRule);$("run").addEventListener("click",runAssessment);
$("json").addEventListener("click",()=>{if(report)download(JSON.stringify(report,null,2),"ZA-DATA-LENS-report.json","application/json");});
$("csv").addEventListener("click",()=>{if(report)download(DataLens.issuesCSV(report),"ZA-DATA-LENS-issues.csv","text/csv;charset=utf-8");});
$("print").addEventListener("click",()=>{if(report)window.print();});
applyLanguage();loadDemo();
