const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const {test}=require("node:test");
class Elem{
 constructor(tag){this.tag=tag;this.children=[];this.textContent="";this.value="";this.hidden=false;this.disabled=false;this.events={};this.dataset={};this.attrib={};}
 append(...items){this.children.push(...items);}
 replaceChildren(...items){this.children=items;if(this.tag==="select"){this.value=items[0]?.value||"";}}
 addEventListener(event,fn){this.events[event]=fn;}
 setAttribute(k,v){this.attrib[k]=v;}
}
test("demo, language, rule editing, import and reset logic",async()=>{
 const elems=new Map(),selects=new Set(["field","type"]),get=id=>{if(!elems.has(id))elems.set(id,new Elem(selects.has(id)?"select":"div"));return elems.get(id);};
 const doc={documentElement:{},getElementById:get,querySelectorAll:()=>[],createElement:tag=>new Elem(tag),body:new Elem("body")};
 const context=vm.createContext({document:doc,window:{print:()=>{}},DataLens:require("../engine"),Intl,Date,Blob,URL,TextDecoder,setTimeout});
 vm.runInContext(fs.readFileSync(require.resolve("../demo.js"),"utf8"),context);
 vm.runInContext(fs.readFileSync(require.resolve("../app.js"),"utf8"),context);
 assert.equal(get("report").hidden,false);assert.equal(get("records").textContent,"20");assert.equal(get("score").textContent,"94.2%");
 assert.equal(get("failures").textContent,"10");assert.equal(get("profiles").children.length,7);
 get("language").events.click();assert.equal(doc.documentElement.dir,"rtl");
 get("language").events.click();
 const bytes=new TextEncoder().encode("id,status\n1,Active\n2,");
 await get("file").events.change({target:{files:[{name:"test.csv",size:bytes.length,arrayBuffer:async()=>bytes.buffer}]}});
 assert.equal(get("report").hidden,true);assert.equal(get("ruleCount").textContent,"0");
 get("field").value="status";get("type").value="required";get("ruleForm").events.submit({preventDefault(){}});
 get("run").events.click();assert.equal(get("score").textContent,"50%");
 const item=get("rulesList").children[0];item.children[1].events.click();assert.equal(get("report").hidden,true);
 get("reset").events.click();assert.equal(get("run").disabled,true);get("demo").events.click();assert.equal(get("records").textContent,"20");
});
