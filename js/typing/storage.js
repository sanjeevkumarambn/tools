(function(global){

const DB_NAME="rsTyping";

const DB_VERSION=1;

const STORES=["tests","keys","levels","passages","meta"];

const SETTINGS_KEY="rs_typing_settings";

const DRAFT_KEY="rs_typing_draft";

const DEFAULT_SETTINGS={fontSize:18,theme:"light",sound:false,highlight:true,lineHeight:1.8,shiftCountsKey:1,category:"UR",examId:"ssc_chsl_ldc",lang:"en",layout:"qwerty",mode:"practice",warmupMin:0};

const memStores={tests:new Map(),keys:new Map(),levels:new Map(),passages:new Map(),meta:new Map()};

let dbPromise=null;

function hasIDB(){return typeof indexedDB!=="undefined"&&indexedDB!==null}

function newId(){if(typeof crypto!=="undefined"&&crypto.randomUUID)return crypto.randomUUID();return"t-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}

function openDB(){if(!hasIDB())return Promise.resolve(null);if(dbPromise)return dbPromise;dbPromise=new Promise((resolve,reject)=>{const req=indexedDB.open(DB_NAME,DB_VERSION);req.onupgradeneeded=function(e){const db=e.target.result;if(!db.objectStoreNames.contains("tests"))db.createObjectStore("tests",{keyPath:"id"});if(!db.objectStoreNames.contains("keys"))db.createObjectStore("keys",{keyPath:"id"});if(!db.objectStoreNames.contains("levels"))db.createObjectStore("levels",{keyPath:"id"});if(!db.objectStoreNames.contains("passages"))db.createObjectStore("passages",{keyPath:"id"});if(!db.objectStoreNames.contains("meta"))db.createObjectStore("meta",{keyPath:"name"})};req.onsuccess=function(){resolve(req.result)};req.onerror=function(){reject(req.error)}});return dbPromise}

function storeGetAll(storeName){if(!hasIDB())return Promise.resolve(Array.from(memStores[storeName].values()));return openDB().then(db=>new Promise((resolve,reject)=>{const tx=db.transaction(storeName,"readonly");const req=tx.objectStore(storeName).getAll();req.onsuccess=()=>resolve(req.result||[]);req.onerror=()=>reject(req.error)}))}

function storeGet(storeName,key){if(!hasIDB())return Promise.resolve(memStores[storeName].get(key)||null);return openDB().then(db=>new Promise((resolve,reject)=>{const tx=db.transaction(storeName,"readonly");const req=tx.objectStore(storeName).get(key);req.onsuccess=()=>resolve(req.result||null);req.onerror=()=>reject(req.error)}))}

function storePut(storeName,item){const k=storeName==="meta"?item.name:item.id;if(!hasIDB()){memStores[storeName].set(k,JSON.parse(JSON.stringify(item)));return Promise.resolve(item)}return openDB().then(db=>new Promise((resolve,reject)=>{const tx=db.transaction(storeName,"readwrite");tx.objectStore(storeName).put(item);tx.oncomplete=()=>resolve(item);tx.onerror=()=>reject(tx.error)}))}

function storeDelete(storeName,key){if(!hasIDB()){memStores[storeName].delete(key);return Promise.resolve(true)}return openDB().then(db=>new Promise((resolve,reject)=>{const tx=db.transaction(storeName,"readwrite");tx.objectStore(storeName).delete(key);tx.oncomplete=()=>resolve(true);tx.onerror=()=>reject(tx.error)}))}

function storeClear(storeName){if(!hasIDB()){memStores[storeName].clear();return Promise.resolve(true)}return openDB().then(db=>new Promise((resolve,reject)=>{const tx=db.transaction(storeName,"readwrite");tx.objectStore(storeName).clear();tx.oncomplete=()=>resolve(true);tx.onerror=()=>reject(tx.error)}))}

function getSettings(){let saved={};try{if(typeof localStorage!=="undefined"){const raw=localStorage.getItem(SETTINGS_KEY);if(raw)saved=JSON.parse(raw)}}catch(e){}return Object.assign({},DEFAULT_SETTINGS,saved)}

function saveSettings(partial){const next=Object.assign({},getSettings(),partial||{});try{if(typeof localStorage!=="undefined")localStorage.setItem(SETTINGS_KEY,JSON.stringify(next))}catch(e){}return storePut("meta",{name:"settings",value:next}).then(()=>next)}

function saveDraft(draft){try{if(typeof localStorage!=="undefined")localStorage.setItem(DRAFT_KEY,JSON.stringify(Object.assign({},draft,{savedAt:Date.now()})))}catch(e){}return true}

function loadDraft(){try{if(typeof localStorage!=="undefined"){const raw=localStorage.getItem(DRAFT_KEY);return raw?JSON.parse(raw):null}}catch(e){}return null}

function clearDraft(){try{if(typeof localStorage!=="undefined")localStorage.removeItem(DRAFT_KEY)}catch(e){}return true}

function getMeta(name){return storeGet("meta",name).then(r=>r?r.value:null)}

function setMeta(name,value){return storePut("meta",{name:name,value:value}).then(()=>value)}

function saveTest(record){const item=Object.assign({id:newId(),createdAt:new Date().toISOString()},record||{});return storePut("tests",item).then(()=>getMeta("testsSinceBackup")).then(n=>setMeta("testsSinceBackup",(Number(n)||0)+1)).then(()=>item)}

function getAllTests(){return storeGetAll("tests").then(list=>list.sort((a,b)=>String(b.createdAt||"").localeCompare(String(a.createdAt||""))))}

function deleteTest(id){return storeDelete("tests",id)}

function recordKeyStats(lang,layout,deltas){const items=Array.isArray(deltas)?deltas:[];if(!items.length)return Promise.resolve([]);const tasks=items.map(d=>{const id=lang+"|"+layout+"|"+d.key;return storeGet("keys",id).then(prev=>{const next={id:id,lang:lang,layout:layout,key:String(d.key),attempts:(prev?prev.attempts:0)+(Number(d.attempts)||0),errors:(prev?prev.errors:0)+(Number(d.errors)||0),totalMs:(prev?prev.totalMs:0)+(Number(d.totalMs)||0)};return storePut("keys",next)})});return Promise.all(tasks)}

function getKeyStats(lang,layout){return storeGetAll("keys").then(list=>list.filter(k=>(!lang||k.lang===lang)&&(!layout||k.layout===layout)))}

function getLevelState(lang,layout){const id=lang+"|"+layout;return storeGet("levels",id).then(r=>r||{id:id,lang:lang,layout:layout,level:1,history:[]})}

function saveLevelState(state){const item=Object.assign({id:state.lang+"|"+state.layout,level:1,history:[]},state);return storePut("levels",item)}

function getCustomPassages(){return storeGetAll("passages")}

function saveCustomPassage(p){const item={id:p.id||"cp-"+newId().slice(0,8),lang:p.lang==="hi"?"hi":"en",level:["easy","medium","hard"].indexOf(p.level)!==-1?p.level:"medium",topic:String(p.topic||"Custom").slice(0,40),text:String(p.text||"").trim(),custom:true,updatedAt:new Date().toISOString()};return storePut("passages",item)}

function deleteCustomPassage(id){return storeDelete("passages",id)}

function requestPersistence(){if(typeof navigator==="undefined"||!navigator.storage||!navigator.storage.persist)return Promise.resolve({supported:false,persisted:false});return navigator.storage.persist().then(ok=>({supported:true,persisted:Boolean(ok)})).catch(()=>({supported:true,persisted:false}))}

function shouldRemindBackup(){return Promise.all([getMeta("lastBackupAt"),getMeta("testsSinceBackup"),getAllTests()]).then(res=>{const last=res[0];const since=Number(res[1])||0;const total=res[2].length;if(total===0)return{remind:false,reason:""};if(since>=10)return{remind:true,reason:since+" new tests since last backup."};if(last){const days=(Date.now()-Date.parse(last))/86400000;if(days>=7)return{remind:true,reason:Math.floor(days)+" days since last backup."}}else if(total>=5){return{remind:true,reason:"No backup exported yet."}}return{remind:false,reason:""}})}

function getBackupFilename(){const d=new Date();const y=d.getFullYear();const m=String(d.getMonth()+1).padStart(2,"0");const day=String(d.getDate()).padStart(2,"0");return"typing-backup-"+y+"-"+m+"-"+day+".json"}

function exportBackup(){return Promise.all([storeGetAll("tests"),storeGetAll("keys"),storeGetAll("levels"),storeGetAll("passages")]).then(res=>{const payload={app:"rs-typing",schema:1,exportedAt:new Date().toISOString(),tests:res[0],keys:res[1],levels:res[2],passages:res[3],settings:getSettings()};return setMeta("lastBackupAt",payload.exportedAt).then(()=>setMeta("testsSinceBackup",0)).then(()=>payload)})}

function validateBackup(raw){let obj=raw;if(typeof raw==="string"){try{obj=JSON.parse(raw)}catch(e){return{ok:false,error:"Invalid JSON file."}}}if(!obj||typeof obj!=="object"||Array.isArray(obj))return{ok:false,error:"Backup root must be a JSON object."};if(obj.app!=="rs-typing")return{ok:false,error:"Unrecognized backup file (app mismatch)."};if(obj.schema!==1)return{ok:false,error:"Unsupported backup schema version."};if(!Array.isArray(obj.tests)||!Array.isArray(obj.keys)||!Array.isArray(obj.levels)||!Array.isArray(obj.passages))return{ok:false,error:"Backup is missing required arrays."};const tests=obj.tests.filter(t=>t&&typeof t==="object"&&typeof t.id==="string").map(t=>Object.assign({},t,{id:String(t.id),lang:t.lang==="hi"?"hi":"en",layout:String(t.layout||"qwerty"),netWpm:Number(t.netWpm)||0,grossWpm:Number(t.grossWpm)||0,accuracy:Number(t.accuracy)||0,level:Math.max(1,Math.min(10,Number(t.level)||1))}));const keys=obj.keys.filter(k=>k&&typeof k==="object"&&typeof k.id==="string").map(k=>({id:String(k.id),lang:k.lang==="hi"?"hi":"en",layout:String(k.layout||"qwerty"),key:String(k.key||""),attempts:Number(k.attempts)||0,errors:Number(k.errors)||0,totalMs:Number(k.totalMs)||0}));const levels=obj.levels.filter(l=>l&&typeof l==="object"&&typeof l.id==="string").map(l=>({id:String(l.id),lang:l.lang==="hi"?"hi":"en",layout:String(l.layout||"qwerty"),level:Math.max(1,Math.min(10,Number(l.level)||1)),history:Array.isArray(l.history)?l.history:[]}));const passages=obj.passages.filter(p=>p&&typeof p==="object"&&typeof p.text==="string").map(p=>({id:String(p.id||"cp-"+newId().slice(0,8)),lang:p.lang==="hi"?"hi":"en",level:["easy","medium","hard"].indexOf(p.level)!==-1?p.level:"medium",topic:String(p.topic||"Custom").slice(0,40),text:String(p.text).trim(),custom:true}));const settings=obj.settings&&typeof obj.settings==="object"&&!Array.isArray(obj.settings)?obj.settings:{};const maxLevel=levels.reduce((mx,l)=>Math.max(mx,l.level),1);return{ok:true,error:"",summary:{testsCount:tests.length,keysCount:keys.length,levelsCount:levels.length,passagesCount:passages.length,maxLevel:maxLevel,exportedAt:String(obj.exportedAt||"")},data:{tests:tests,keys:keys,levels:levels,passages:passages,settings:settings}}}

function recomputeKeysFromTests(tests,fallbackKeys){const agg=new Map();let hasDeltas=false;tests.forEach(t=>{if(Array.isArray(t.keyDeltas)&&t.keyDeltas.length){hasDeltas=true;t.keyDeltas.forEach(d=>{const id=t.lang+"|"+t.layout+"|"+d.key;const prev=agg.get(id)||{id:id,lang:t.lang,layout:t.layout,key:String(d.key),attempts:0,errors:0,totalMs:0};prev.attempts+=Number(d.attempts)||0;prev.errors+=Number(d.errors)||0;prev.totalMs+=Number(d.totalMs)||0;agg.set(id,prev)})}});if(!hasDeltas&&Array.isArray(fallbackKeys)){fallbackKeys.forEach(k=>{const prev=agg.get(k.id);if(!prev||k.attempts>prev.attempts)agg.set(k.id,k)})}return Array.from(agg.values())}

function importBackup(raw,mode){const v=validateBackup(raw);if(!v.ok)return Promise.reject(new Error(v.error));const d=v.data;if(mode==="replace"){return Promise.all(STORES.map(storeClear)).then(()=>Promise.all([].concat(d.tests.map(x=>storePut("tests",x)),d.keys.map(x=>storePut("keys",x)),d.levels.map(x=>storePut("levels",x)),d.passages.map(x=>storePut("passages",x))))).then(()=>saveSettings(d.settings)).then(()=>setMeta("schemaVersion",1)).then(()=>({mode:"replace",summary:v.summary}))}return Promise.all([storeGetAll("tests"),storeGetAll("keys"),storeGetAll("levels"),storeGetAll("passages")]).then(cur=>{const testMap=new Map();cur[0].forEach(t=>testMap.set(t.id,t));d.tests.forEach(t=>{if(!testMap.has(t.id))testMap.set(t.id,t)});const mergedTests=Array.from(testMap.values());const levelMap=new Map();cur[2].forEach(l=>levelMap.set(l.id,l));d.levels.forEach(l=>{const prev=levelMap.get(l.id);if(!prev||l.level>prev.level){const hist=(prev&&prev.history?prev.history:[]).concat(l.history||[]).slice(-30);levelMap.set(l.id,Object.assign({},prev||{},l,{level:Math.max(prev?prev.level:1,l.level),history:hist}))}});const mergedLevels=Array.from(levelMap.values());const passMap=new Map();cur[3].forEach(p=>passMap.set(p.id,p));d.passages.forEach(p=>{if(!passMap.has(p.id))passMap.set(p.id,p)});const mergedPassages=Array.from(passMap.values());const mergedKeys=recomputeKeysFromTests(mergedTests,cur[1].concat(d.keys));return Promise.all([storeClear("tests"),storeClear("keys"),storeClear("levels"),storeClear("passages")]).then(()=>Promise.all([].concat(mergedTests.map(x=>storePut("tests",x)),mergedKeys.map(x=>storePut("keys",x)),mergedLevels.map(x=>storePut("levels",x)),mergedPassages.map(x=>storePut("passages",x))))).then(()=>({mode:"merge",summary:{testsCount:mergedTests.length,keysCount:mergedKeys.length,levelsCount:mergedLevels.length,passagesCount:mergedPassages.length}}))})}

function csvCell(v){const s=String(v===undefined||v===null?"":v);return/[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s}

function exportCsv(tests){const header=["Date","Exam","Category","Language","Layout","Mode","Level","Gross WPM","Net WPM","KDPH","Accuracy %","Error %","Full Mistakes","Half Mistakes","Keystrokes","Backspaces","Qualified","Marks"];const rows=[header.map(csvCell).join(",")];(tests||[]).forEach(t=>{const mStr=t.marks?t.marks.score+"/"+t.marks.max:"";const qStr=t.qualified===true?"Qualified":t.qualified===false?"Not Qualified":"Practice";rows.push([t.createdAt||"",t.examName||t.examId||"",t.category||"",t.lang||"",t.layout||"",t.mode||"",t.level||1,t.grossWpm||0,t.netWpm||0,t.kdph||0,t.accuracy||0,t.errorPct||0,t.fullMistakes||0,t.halfMistakes||0,t.keystrokes||0,t.backspaces||0,qStr,mStr].map(csvCell).join(","))});return rows.join("\n")}

function clearAllData(confirmText){if(String(confirmText||"").trim()!=="DELETE")return Promise.reject(new Error("Type DELETE to confirm clearing all data."));clearDraft();try{if(typeof localStorage!=="undefined")localStorage.removeItem(SETTINGS_KEY)}catch(e){}return Promise.all(STORES.map(storeClear)).then(()=>true)}

const api={DB_NAME:DB_NAME,DB_VERSION:DB_VERSION,DEFAULT_SETTINGS:DEFAULT_SETTINGS,newId:newId,openDB:openDB,getSettings:getSettings,saveSettings:saveSettings,saveDraft:saveDraft,loadDraft:loadDraft,clearDraft:clearDraft,getMeta:getMeta,setMeta:setMeta,saveTest:saveTest,getAllTests:getAllTests,deleteTest:deleteTest,recordKeyStats:recordKeyStats,getKeyStats:getKeyStats,getLevelState:getLevelState,saveLevelState:saveLevelState,getCustomPassages:getCustomPassages,saveCustomPassage:saveCustomPassage,deleteCustomPassage:deleteCustomPassage,requestPersistence:requestPersistence,shouldRemindBackup:shouldRemindBackup,getBackupFilename:getBackupFilename,exportBackup:exportBackup,validateBackup:validateBackup,importBackup:importBackup,exportCsv:exportCsv,clearAllData:clearAllData};

if(typeof module!=="undefined"&&module.exports)module.exports=api;

if(global)global.RSTypingStorage=api;

})(typeof window!=="undefined"?window:globalThis);