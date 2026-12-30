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

function cleanStr(v,maxLen){return String(v===undefined||v===null?"":v).replace(/[\u0000-\u001F\u007F]/g,"").slice(0,maxLen||120)}

function cleanNum(v,minV,maxV){const n=Number(v);if(!isFinite(n))return minV||0;if(minV!==undefined&&n<minV)return minV;if(maxV!==undefined&&n>maxV)return maxV;return n}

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

function recordKeyStats(lang,layout,deltas){const items=Array.isArray(deltas)?deltas:[];if(!items.length)return Promise.resolve([]);const tasks=items.map(d=>{const id=lang+"|"+layout+"|"+d.key;return storeGet("keys",id).then(prev=>{const next={id:id,lang:lang,layout:layout,key:cleanStr(d.key,12),attempts:(prev?prev.attempts:0)+cleanNum(d.attempts,0,100000),errors:(prev?prev.errors:0)+cleanNum(d.errors,0,100000),totalMs:(prev?prev.totalMs:0)+cleanNum(d.totalMs,0,1e9)};return storePut("keys",next)})});return Promise.all(tasks)}

function getKeyStats(lang,layout){return storeGetAll("keys").then(list=>list.filter(k=>(!lang||k.lang===lang)&&(!layout||k.layout===layout)))}

function getLevelState(lang,layout){const id=lang+"|"+layout;return storeGet("levels",id).then(r=>r||{id:id,lang:lang,layout:layout,level:1,history:[]})}

function saveLevelState(state){const item=Object.assign({id:state.lang+"|"+state.layout,level:1,history:[]},state);return storePut("levels",item)}

function getCustomPassages(){return storeGetAll("passages")}

function saveCustomPassage(p){const item={id:cleanStr(p.id||"cp-"+newId().slice(0,8),40),lang:p.lang==="hi"?"hi":"en",level:["easy","medium","hard"].indexOf(p.level)!==-1?p.level:"medium",topic:cleanStr(p.topic||"Custom",40),text:String(p.text||"").trim().slice(0,15000),custom:true,updatedAt:new Date().toISOString()};return storePut("passages",item)}

function deleteCustomPassage(id){return storeDelete("passages",id)}

function requestPersistence(){if(typeof navigator==="undefined"||!navigator.storage||!navigator.storage.persist)return Promise.resolve({supported:false,persisted:false});return navigator.storage.persist().then(ok=>({supported:true,persisted:Boolean(ok)})).catch(()=>({supported:true,persisted:false}))}

function shouldRemindBackup(){return Promise.all([getMeta("lastBackupAt"),getMeta("testsSinceBackup"),getAllTests()]).then(res=>{const last=res[0];const since=Number(res[1])||0;const total=res[2].length;if(total===0)return{remind:false,reason:""};if(since>=10)return{remind:true,reason:since+" new tests since last backup."};if(last){const days=(Date.now()-Date.parse(last))/86400000;if(days>=7)return{remind:true,reason:Math.floor(days)+" days since last backup."}}else if(total>=5){return{remind:true,reason:"No backup exported yet."}}return{remind:false,reason:""}})}

function getBackupFilename(){const d=new Date();const y=d.getFullYear();const m=String(d.getMonth()+1).padStart(2,"0");const day=String(d.getDate()).padStart(2,"0");return"typing-backup-"+y+"-"+m+"-"+day+".json"}

function exportBackup(){return Promise.all([storeGetAll("tests"),storeGetAll("keys"),storeGetAll("levels"),storeGetAll("passages")]).then(res=>{const payload={app:"rs-typing",schema:1,exportedAt:new Date().toISOString(),tests:res[0],keys:res[1],levels:res[2],passages:res[3],settings:getSettings()};return setMeta("lastBackupAt",payload.exportedAt).then(()=>setMeta("testsSinceBackup",0)).then(()=>payload)})}

function sanitizeBreakdown(bd){const b=bd&&typeof bd==="object"?bd:{};return{omission:cleanNum(b.omission,0,10000),addition:cleanNum(b.addition,0,10000),spelling:cleanNum(b.spelling,0,10000),incomplete:cleanNum(b.incomplete,0,10000),space:cleanNum(b.space,0,10000),case:cleanNum(b.case,0,10000),punct:cleanNum(b.punct,0,10000),transposition:cleanNum(b.transposition,0,10000),paragraph:cleanNum(b.paragraph,0,10000)}}

function sanitizeMarks(m){if(!m||typeof m!=="object")return null;const out={score:cleanNum(m.score,0,1000),max:cleanNum(m.max,1,1000)};if(m.minPass!==undefined)out.minPass=cleanNum(m.minPass,0,1000);if(m.unit)out.unit=cleanStr(m.unit,6);return out}

function sanitizeOps(ops){if(!Array.isArray(ops))return[];const validTypes=["match","half","sub","omit","add"];return ops.slice(0,2500).filter(o=>o&&typeof o==="object"&&validTypes.indexOf(o.type)!==-1).map(o=>({type:o.type,sub:cleanStr(o.sub||"",20),ref:cleanStr(o.ref||"",80),typed:cleanStr(o.typed||"",80)}))}

function sanitizeTest(t){return{id:cleanStr(t.id,60),createdAt:cleanStr(t.createdAt||new Date().toISOString(),40),examId:cleanStr(t.examId||"custom",40),examName:cleanStr(t.examName||t.examId||"Practice",80),category:cleanStr(t.category||"UR",20),lang:t.lang==="hi"?"hi":"en",layout:["qwerty","inscript","device"].indexOf(t.layout)!==-1?t.layout:"qwerty",mode:["practice","exam","paper"].indexOf(t.mode)!==-1?t.mode:"practice",level:cleanNum(t.level||1,1,10),durationSec:cleanNum(t.durationSec||60,1,7200),minutes:cleanNum(t.minutes||1,0.01,120),keystrokes:cleanNum(t.keystrokes,0,500000),backspaces:cleanNum(t.backspaces,0,100000),standardWords:cleanNum(t.standardWords,0,100000),actualWords:cleanNum(t.actualWords,0,100000),correctWords:cleanNum(t.correctWords,0,100000),untypedWords:cleanNum(t.untypedWords,0,100000),grossWpm:cleanNum(t.grossWpm,0,500),netWpm:cleanNum(t.netWpm,0,500),kdph:cleanNum(t.kdph,0,150000),fullMistakes:cleanNum(t.fullMistakes,0,50000),halfMistakes:cleanNum(t.halfMistakes,0,50000),weightedErrors:cleanNum(t.weightedErrors,0,50000),freeAllowed:cleanNum(t.freeAllowed,0,50000),chargeableErrors:cleanNum(t.chargeableErrors,0,50000),penaltyWordsDeducted:cleanNum(t.penaltyWordsDeducted,0,50000),errorPct:cleanNum(t.errorPct,0,1000),accuracy:cleanNum(t.accuracy,0,100),breakdown:sanitizeBreakdown(t.breakdown),ops:sanitizeOps(t.ops),marks:sanitizeMarks(t.marks),qualified:t.qualified===true?true:t.qualified===false?false:null,incomplete:Boolean(t.incomplete),reasons:Array.isArray(t.reasons)?t.reasons.slice(0,10).map(r=>cleanStr(r,160)):[],minuteWpm:Array.isArray(t.minuteWpm)?t.minuteWpm.slice(0,60).map((p,i)=>({min:cleanNum(p&&p.min,1,60)||i+1,wpm:cleanNum(p&&p.wpm,0,500)})):[],keyDeltas:Array.isArray(t.keyDeltas)?t.keyDeltas.slice(0,200).filter(d=>d&&typeof d==="object").map(d=>({key:cleanStr(d.key,12),attempts:cleanNum(d.attempts,0,100000),errors:cleanNum(d.errors,0,100000),totalMs:cleanNum(d.totalMs,0,1e9)})):[]}}

function sanitizeSettings(s){if(!s||typeof s!=="object"||Array.isArray(s))return{};return{fontSize:cleanNum(s.fontSize||18,14,28),theme:s.theme==="dark"?"dark":"light",sound:Boolean(s.sound),highlight:s.highlight!==false,lineHeight:cleanNum(s.lineHeight||1.8,1.3,2.5),shiftCountsKey:Number(s.shiftCountsKey)===2?2:1,category:cleanStr(s.category||"UR",20),examId:cleanStr(s.examId||"ssc_chsl_ldc",40),lang:s.lang==="hi"?"hi":"en",layout:["qwerty","inscript","device"].indexOf(s.layout)!==-1?s.layout:"qwerty",mode:["practice","exam","paper"].indexOf(s.mode)!==-1?s.mode:"practice",warmupMin:cleanNum(s.warmupMin||0,0,10)}}

function validateBackup(raw){let obj=raw;if(typeof raw==="string"){try{obj=JSON.parse(raw)}catch(e){return{ok:false,error:"Invalid JSON file."}}}if(!obj||typeof obj!=="object"||Array.isArray(obj))return{ok:false,error:"Backup root must be a JSON object."};if(obj.app!=="rs-typing")return{ok:false,error:"Unrecognized backup file (app mismatch)."};if(obj.schema!==1)return{ok:false,error:"Unsupported backup schema version."};if(!Array.isArray(obj.tests)||!Array.isArray(obj.keys)||!Array.isArray(obj.levels)||!Array.isArray(obj.passages))return{ok:false,error:"Backup is missing required arrays."};const tests=obj.tests.filter(t=>t&&typeof t==="object"&&typeof t.id==="string").map(sanitizeTest);const keys=obj.keys.filter(k=>k&&typeof k==="object"&&typeof k.id==="string").map(k=>({id:cleanStr(k.id,60),lang:k.lang==="hi"?"hi":"en",layout:["qwerty","inscript","device"].indexOf(k.layout)!==-1?k.layout:"qwerty",key:cleanStr(k.key||"",12),attempts:cleanNum(k.attempts,0,1e7),errors:cleanNum(k.errors,0,1e7),totalMs:cleanNum(k.totalMs,0,1e11)}));const levels=obj.levels.filter(l=>l&&typeof l==="object"&&typeof l.id==="string").map(l=>({id:cleanStr(l.id,40),lang:l.lang==="hi"?"hi":"en",layout:["qwerty","inscript","device"].indexOf(l.layout)!==-1?l.layout:"qwerty",level:cleanNum(l.level||1,1,10),history:Array.isArray(l.history)?l.history.slice(-30).filter(h=>h&&typeof h==="object").map(h=>({level:cleanNum(h.level||1,1,10),netWpm:cleanNum(h.netWpm,0,500),accuracy:cleanNum(h.accuracy,0,100),at:cleanStr(h.at||"",40)})):[]}));const passages=obj.passages.filter(p=>p&&typeof p==="object"&&typeof p.text==="string").map(p=>({id:cleanStr(p.id||"cp-"+newId().slice(0,8),40),lang:p.lang==="hi"?"hi":"en",level:["easy","medium","hard"].indexOf(p.level)!==-1?p.level:"medium",topic:cleanStr(p.topic||"Custom",40),text:String(p.text).trim().slice(0,15000),custom:true}));const settings=sanitizeSettings(obj.settings);const maxLevel=levels.reduce((mx,l)=>Math.max(mx,l.level),1);return{ok:true,error:"",summary:{testsCount:tests.length,keysCount:keys.length,levelsCount:levels.length,passagesCount:passages.length,maxLevel:maxLevel,exportedAt:cleanStr(obj.exportedAt||"",40)},data:{tests:tests,keys:keys,levels:levels,passages:passages,settings:settings}}}

function recomputeKeysFromTests(tests,fallbackKeys){const agg=new Map();let hasDeltas=false;tests.forEach(t=>{if(Array.isArray(t.keyDeltas)&&t.keyDeltas.length){hasDeltas=true;t.keyDeltas.forEach(d=>{const id=t.lang+"|"+t.layout+"|"+d.key;const prev=agg.get(id)||{id:id,lang:t.lang,layout:t.layout,key:cleanStr(d.key,12),attempts:0,errors:0,totalMs:0};prev.attempts+=cleanNum(d.attempts,0,100000);prev.errors+=cleanNum(d.errors,0,100000);prev.totalMs+=cleanNum(d.totalMs,0,1e9);agg.set(id,prev)})}});if(!hasDeltas&&Array.isArray(fallbackKeys)){fallbackKeys.forEach(k=>{const prev=agg.get(k.id);if(!prev||k.attempts>prev.attempts)agg.set(k.id,k)})}return Array.from(agg.values())}

function importBackup(raw,mode){const v=validateBackup(raw);if(!v.ok)return Promise.reject(new Error(v.error));const d=v.data;if(mode==="replace"){return Promise.all(STORES.map(storeClear)).then(()=>Promise.all([].concat(d.tests.map(x=>storePut("tests",x)),d.keys.map(x=>storePut("keys",x)),d.levels.map(x=>storePut("levels",x)),d.passages.map(x=>storePut("passages",x))))).then(()=>saveSettings(d.settings)).then(()=>setMeta("schemaVersion",1)).then(()=>({mode:"replace",summary:v.summary}))}return Promise.all([storeGetAll("tests"),storeGetAll("keys"),storeGetAll("levels"),storeGetAll("passages")]).then(cur=>{const testMap=new Map();cur[0].forEach(t=>testMap.set(t.id,t));d.tests.forEach(t=>{if(!testMap.has(t.id))testMap.set(t.id,t)});const mergedTests=Array.from(testMap.values());const levelMap=new Map();cur[2].forEach(l=>levelMap.set(l.id,l));d.levels.forEach(l=>{const prev=levelMap.get(l.id);if(!prev||l.level>prev.level){const hist=(prev&&prev.history?prev.history:[]).concat(l.history||[]).slice(-30);levelMap.set(l.id,Object.assign({},prev||{},l,{level:Math.max(prev?prev.level:1,l.level),history:hist}))}});const mergedLevels=Array.from(levelMap.values());const passMap=new Map();cur[3].forEach(p=>passMap.set(p.id,p));d.passages.forEach(p=>{if(!passMap.has(p.id))passMap.set(p.id,p)});const mergedPassages=Array.from(passMap.values());const mergedKeys=recomputeKeysFromTests(mergedTests,cur[1].concat(d.keys));return Promise.all([storeClear("tests"),storeClear("keys"),storeClear("levels"),storeClear("passages")]).then(()=>Promise.all([].concat(mergedTests.map(x=>storePut("tests",x)),mergedKeys.map(x=>storePut("keys",x)),mergedLevels.map(x=>storePut("levels",x)),mergedPassages.map(x=>storePut("passages",x))))).then(()=>({mode:"merge",summary:{testsCount:mergedTests.length,keysCount:mergedKeys.length,levelsCount:mergedLevels.length,passagesCount:mergedPassages.length}}))})}

function csvCell(v){const s=String(v===undefined||v===null?"":v);return/[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s}

function exportCsv(tests){const header=["Date","Exam","Category","Language","Layout","Mode","Level","Gross WPM","Net WPM","KDPH","Accuracy %","Error %","Full Mistakes","Half Mistakes","Keystrokes","Backspaces","Qualified","Marks"];const rows=[header.map(csvCell).join(",")];(tests||[]).forEach(t=>{const mStr=t.marks?t.marks.score+"/"+t.marks.max:"";const qStr=t.qualified===true?"Qualified":t.qualified===false?"Not Qualified":t.incomplete?"Practice (Incomplete)":"Practice";rows.push([t.createdAt||"",t.examName||t.examId||"",t.category||"",t.lang||"",t.layout||"",t.mode||"",t.level||1,t.grossWpm||0,t.netWpm||0,t.kdph||0,t.accuracy||0,t.errorPct||0,t.fullMistakes||0,t.halfMistakes||0,t.keystrokes||0,t.backspaces||0,qStr,mStr].map(csvCell).join(","))});return rows.join("\n")}

function clearAllData(confirmText){if(String(confirmText||"").trim()!=="DELETE")return Promise.reject(new Error("Type DELETE to confirm clearing all data."));clearDraft();try{if(typeof localStorage!=="undefined")localStorage.removeItem(SETTINGS_KEY)}catch(e){}return Promise.all(STORES.map(storeClear)).then(()=>true)}

const api={DB_NAME:DB_NAME,DB_VERSION:DB_VERSION,DEFAULT_SETTINGS:DEFAULT_SETTINGS,newId:newId,openDB:openDB,getSettings:getSettings,saveSettings:saveSettings,saveDraft:saveDraft,loadDraft:loadDraft,clearDraft:clearDraft,getMeta:getMeta,setMeta:setMeta,saveTest:saveTest,getAllTests:getAllTests,deleteTest:deleteTest,recordKeyStats:recordKeyStats,getKeyStats:getKeyStats,getLevelState:getLevelState,saveLevelState:saveLevelState,getCustomPassages:getCustomPassages,saveCustomPassage:saveCustomPassage,deleteCustomPassage:deleteCustomPassage,requestPersistence:requestPersistence,shouldRemindBackup:shouldRemindBackup,getBackupFilename:getBackupFilename,exportBackup:exportBackup,validateBackup:validateBackup,importBackup:importBackup,exportCsv:exportCsv,clearAllData:clearAllData};

if(typeof module!=="undefined"&&module.exports)module.exports=api;

if(global)global.RSTypingStorage=api;

})(typeof window!=="undefined"?window:globalThis);
