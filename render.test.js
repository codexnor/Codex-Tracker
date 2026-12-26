// Lightweight DOM-independent integration smoke test for the renderer and state mutations.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const base=path.join(__dirname,'..'), memory=new Map(), els=new Map();
function element(){return {innerHTML:'',textContent:'',open:false,dataset:{},classList:{add(){},remove(){},toggle(){}},showModal(){this.open=true},close(){this.open=false},addEventListener(){},querySelector(){return null},querySelectorAll(){return []},click(){}}}
const doc={querySelector(s){if(s==='#tracker-form')return null;if(!els.has(s))els.set(s,element());return els.get(s)},documentElement:{dataset:{}},addEventListener(){},createElement(){return element()}};
const ctx=vm.createContext({document:doc,console,Date,Intl,URL,Blob,Math,JSON,localStorage:{getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v)},navigator:{},location:{protocol:'file:'},window:{scrollTo(){}},setTimeout,clearTimeout,confirm:()=>true,FormData:class{constructor(f){this.data=f.data||{}} get(k){const v=this.data[k];return Array.isArray(v)?v[0]:v??null}getAll(k){const v=this.data[k];return Array.isArray(v)?v:v==null?[]:[v]}has(k){return k in this.data}},crypto:require('node:crypto').webcrypto});
for(const f of ['engine.js','app.js'])vm.runInContext(fs.readFileSync(path.join(base,f),'utf8'),ctx,{filename:f});
const run=s=>vm.runInContext(s,ctx), html=()=>doc.querySelector('#app').innerHTML;
setImmediate(async()=>{
try{
run('state=E.demo();render()');assert(html().includes('Min oversikt'));assert(html().includes('Bilvask'));assert(html().includes('data-action="record"'));
const id=run("state.trackers.find(t=>t.name==='Kaffe').id");const before=run("E.trackerSummary(state,tBy("+JSON.stringify(id)+")).count");
run('quickRecord('+JSON.stringify(id)+',1)');assert.equal(run("E.trackerSummary(state,tBy("+JSON.stringify(id)+")).count"),before+1);
await run('saveChain');assert.equal(JSON.parse(memory.get('codex-tracker-v1')).entries.length,run('state.entries.length'));
for(const p of ['home','trackers','log','analysis','more']){run('page='+JSON.stringify(p)+';groupId=null;trackerId=null;render()');assert(html().includes('Hovedmeny'))}
run("page='log';historyMode='calendar';render()");assert(html().includes('calendar-day'));
run("page='trackers';sub='groups';groupId=state.groups[0].id;render()");assert(html().includes('Feriesparing'));
run("page='trackers';groupId=null;trackerId=state.trackers[0].id;detailTab='stats';render()");assert(html().includes('Vis gjennomsnittslinje'));
run("trackerEditor(null,'combined')");assert(doc.querySelector('#modal-body').innerHTML.includes('Countdown'));
run(`submitTracker({dataset:{id:''},data:{name:'Ny kombinert',features:['count','countup','countdown'],primary:'count',icon:'◈',color:'blue',category:'Test',unit:'stk',startDate:'2026-12-26',countdownMode:'interval',targetDate:'',interval:'14',goal:'',goalPeriod:'month',favorite:'on',details:'on',displayPeriod:'all',notifyTime:'17:00',notifyBefore:'0',notifyRepeat:'none'}})`);
assert(run("state.trackers.some(t=>t.name==='Ny kombinert'&&t.features.length===3)"));
run(`submitGroup({dataset:{id:''},data:{name:'Ny gruppe',description:'Test',trackers:[state.trackers.at(-1).id],startDate:'',endDate:'',favorite:'on'}})`);assert(run("state.groups.some(g=>g.name==='Ny gruppe')"));
run(`submitRecord({dataset:{id:state.trackers.at(-1).id,entry:''},data:{at:E.dateTimeLocal(),count:'2',note:'test'}})`);assert.equal(run("E.trackerSummary(state,state.trackers.at(-1)).count"),2);
await run('saveChain');assert(run('E.validate(JSON.parse(JSON.stringify(state))).version===1'));console.log('Render- og integrasjonstest OK: alle faner, opprettelse, kombinerte data, samlinger, registrering og lokal lagring (simulert DOM).');
}catch(e){console.error(e);process.exitCode=1}
});
