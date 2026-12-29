(function(global){

const DISCLAIMER="Practice estimate. Check the latest official notification.";

const UPDATED_ON="2026-12-29";

const PRESETS=[
{id:"ssc_cgl_dest",name:"SSC CGL DEST",category:"SSC",languages:["en"],layouts:{en:["qwerty"]},minutes:15,targetType:"keys",target:{en:2000},backspace:"full",highlight:false,wordBasis:"standard",errorLimit:{UR:20,OBC:25,EWS:25,SC:30,ST:30,PWD:30,Others:30},penaltyWords:0,freeErrors:0,freePercent:0,marks:null,editableRules:["backspace","errorLimit"],source:"SSC CGL DEST practice guidelines (2026 general error limits)",confidence:"medium",updatedOn:UPDATED_ON,note:"General 2026 error limits shown. Strict post-specific limits (5%/7%/10%) can be set via Error Limit."},
{id:"ssc_chsl_ldc",name:"SSC CHSL LDC / JSA",category:"SSC",languages:["en","hi"],layouts:{en:["qwerty"],hi:["inscript","device"]},minutes:10,targetType:"wpm",target:{en:35,hi:30},backspace:"full",highlight:false,wordBasis:"standard",errorLimit:{UR:7,OBC:10,EWS:10,SC:10,ST:10,PWD:10,Others:10},penaltyWords:0,freeErrors:0,freePercent:0,marks:null,editableRules:["errorLimit"],source:"SSC CHSL LDC/JSA 2025 typing skill test norms",confidence:"medium",updatedOn:UPDATED_ON,note:""},
{id:"ssc_chsl_deo",name:"SSC CHSL DEO",category:"SSC",languages:["en"],layouts:{en:["qwerty"]},minutes:15,targetType:"kdph",target:{en:8000},backspace:"full",highlight:false,wordBasis:"standard",errorLimit:{UR:5,OBC:7,EWS:7,SC:7,ST:7,PWD:7,Others:7},penaltyWords:0,freeErrors:0,freePercent:0,marks:null,editableRules:["errorLimit","target"],source:"SSC CHSL DEO 2025 DEST norms",confidence:"low",updatedOn:UPDATED_ON,note:"Verify CAG vs other ministry KDPH (8000/15000) in official notification."},
{id:"rrb_ntpc_cbtst",name:"RRB NTPC CBTST",category:"Railway",languages:["en","hi"],layouts:{en:["qwerty"],hi:["inscript","device"]},minutes:10,targetType:"wpm",target:{en:30,hi:25},backspace:"off",highlight:false,wordBasis:"actual",errorLimit:null,penaltyWords:10,freeErrors:0,freePercent:5,marks:null,editableRules:["backspace"],source:"RRB NTPC CBTST standard formula",confidence:"medium",updatedOn:UPDATED_ON,note:"Check latest RRB notice (e.g. RBE 82/2026) for post-wise typing applicability."},
{id:"upsssc_ja",name:"UPSSSC Junior Assistant",category:"UP State",languages:["en","hi"],layouts:{en:["qwerty"],hi:["inscript","device"]},minutes:5,dualMinutes:{en:5,hi:5},targetType:"wpm",target:{en:30,hi:25},backspace:"twoWords",highlight:false,wordBasis:"actual",errorLimit:null,penaltyWords:5,freeErrors:5,freePercent:0,marks:null,editableRules:["backspace"],source:"UPSSSC JA typing notice (Mangal InScript / Kruti Dev 010)",confidence:"medium",updatedOn:UPDATED_ON,note:"5 min English + 5 min Hindi. Only Mangal InScript or Kruti Dev 010 allowed."},
{id:"allahabad_hc_ja",name:"Allahabad HC Junior Assistant",category:"High Court",languages:["en","hi"],layouts:{en:["qwerty"],hi:["inscript"]},minutes:10,dualMinutes:{en:10,hi:10},targetType:"wpm",target:{en:30,hi:25},backspace:"full",highlight:false,wordBasis:"actual",errorLimit:null,penaltyWords:0,freeErrors:0,freePercent:0,marks:{type:"deduct",max:25,minPass:10,enPerMistake:0.0833,hiPerMistake:0.1},editableRules:[],source:"Allahabad High Court JA skill test norms (InScript only)",confidence:"medium",updatedOn:UPDATED_ON,note:"10 min EN + 10 min HI, 25 marks each (min 10). Hindi InScript only."},
{id:"uppsc_ro_aro",name:"UPPSC RO / ARO",category:"UP State",languages:["hi"],layouts:{hi:["inscript","device"]},minutes:5,targetType:"wpm",target:{hi:25},backspace:"word",highlight:false,wordBasis:"actual",errorLimit:null,penaltyWords:5,freeErrors:0,freePercent:5,marks:null,editableRules:["backspace","freePercent","penaltyWords"],source:"UPPSC ARO Hindi typing practice estimate",confidence:"low",updatedOn:UPDATED_ON,note:"Confirm exact backspace and penalty rule from current UPPSC notice."},
{id:"up_police_co",name:"UP Police CO / SI / ASI",category:"Police",languages:["en","hi"],layouts:{en:["qwerty"],hi:["inscript"]},minutes:15,dualMinutes:{en:15,hi:15},targetType:"wpm",target:{en:30,hi:25},backspace:"full",highlight:false,wordBasis:"standard",errorLimit:null,minAccuracy:85,penaltyWords:0,freeErrors:0,freePercent:0,marks:null,editableRules:["backspace","minAccuracy"],source:"UPPRPB Computer Operator / SI-ASI typing norms",confidence:"low",updatedOn:UPDATED_ON,note:"15 min EN + 15 min HI, Hindi InScript, minimum 85% accuracy."},
{id:"capf_hcm",name:"CAPF HCM (CRPF/BSF/CISF)",category:"Defence",languages:["en","hi"],layouts:{en:["qwerty"],hi:["inscript","device"]},minutes:10,targetType:"wpm",target:{en:35,hi:30},backspace:"full",highlight:false,wordBasis:"actual",errorLimit:null,penaltyWords:10,freeErrors:0,freePercent:5,marks:null,editableRules:["backspace","penaltyWords","freePercent"],source:"CAPF Head Constable Ministerial typing norms",confidence:"low",updatedOn:UPDATED_ON,note:"5% mistakes ignored; 10 words deducted per excess mistake."},
{id:"delhi_police_hcm",name:"Delhi Police HCM",category:"Police",languages:["en","hi"],layouts:{en:["qwerty"],hi:["inscript","device"]},minutes:10,targetType:"wpm",target:{en:30,hi:25},backspace:"full",highlight:false,wordBasis:"actual",errorLimit:null,penaltyWords:1,freeErrors:0,freePercent:0,marks:{type:"table",max:25,minPass:10,en:[{min:0,max:29.9999,marks:0},{min:30,max:30.9999,marks:10},{min:31,max:35.9999,marks:12},{min:36,max:40.9999,marks:15},{min:41,max:45.9999,marks:18},{min:46,max:50,marks:21},{min:50.0001,max:999,marks:25}],hi:[{min:0,max:24.9999,marks:0},{min:25,max:25.9999,marks:10},{min:26,max:30.9999,marks:12},{min:31,max:35.9999,marks:15},{min:36,max:40.9999,marks:18},{min:41,max:45,marks:21},{min:45.0001,max:999,marks:25}]},editableRules:["backspace"],source:"Delhi Police HCM 25-mark speed slab table",confidence:"medium",updatedOn:UPDATED_ON,note:"1 word deducted per mistake; marks awarded as per Net WPM slab."},
{id:"mp_cpct",name:"MP CPCT",category:"State",languages:["en","hi"],layouts:{en:["qwerty"],hi:["inscript","device"]},minutes:15,dualMinutes:{en:15,hi:15},targetType:"wpm",target:{en:30,hi:20},backspace:"full",highlight:false,wordBasis:"actual",scoringMode:"correctOnly",errorLimit:null,penaltyWords:0,freeErrors:0,freePercent:0,marks:null,editableRules:[],source:"MP CPCT scoring guidelines (NWPM = correct words / min)",confidence:"medium",updatedOn:UPDATED_ON,note:"NWPM calculated from correct words divided by 15 minutes."},
{id:"rajasthan_ldc",name:"Rajasthan LDC (RSMSSB)",category:"State",languages:["en","hi"],layouts:{en:["qwerty"],hi:["inscript","device"]},minutes:10,dualMinutes:{en:10,hi:10},targetType:"wpm",target:{en:25,hi:20},minWords:{en:500,hi:400},backspace:"full",highlight:false,wordBasis:"actual",errorLimit:null,penaltyWords:0,freeErrors:0,freePercent:0,marks:{type:"perWord",max:25,minPass:9,enPerWord:0.05,hiPerWord:0.0625},editableRules:["backspace","minWords"],source:"Rajasthan LDC typing speed test marking scheme",confidence:"medium",updatedOn:UPDATED_ON,note:"EN 500-word passage (0.05/word), HI 400-word passage (0.0625/word), 25 marks each."},
{id:"dsssb_ldc",name:"DSSSB LDC / JSA",category:"State",languages:["en","hi"],layouts:{en:["qwerty"],hi:["inscript","device"]},minutes:10,targetType:"wpm",target:{en:35,hi:30},backspace:"full",highlight:false,wordBasis:"standard",errorLimit:{UR:5,OBC:5,EWS:5,SC:5,ST:5,PWD:5,Others:5},penaltyWords:0,freeErrors:0,freePercent:0,marks:null,editableRules:["backspace","errorLimit"],source:"DSSSB LDC/JSA skill test estimate",confidence:"low",updatedOn:UPDATED_ON,note:"Error limit and backspace policy vary by post code; editable on screen."},
{id:"custom",name:"Custom Practice",category:"Custom",languages:["en","hi"],layouts:{en:["qwerty","device"],hi:["inscript","device"]},minutes:10,targetType:"wpm",target:{en:35,hi:30},backspace:"full",highlight:true,wordBasis:"standard",errorLimit:null,penaltyWords:0,freeErrors:0,freePercent:0,marks:null,editableRules:["minutes","target","backspace","highlight","errorLimit","penaltyWords","freeErrors","freePercent"],source:"User-defined custom test",confidence:"none",updatedOn:UPDATED_ON,note:"Configure your own duration, target WPM, backspace and error rules."}
];

const LEVELS=[
{level:1,name:"Home Row",focus:"Home row keys & finger placement",highlight:true,backspace:"full",minutes:1,passageLevel:"easy"},
{level:2,name:"Top & Bottom Row",focus:"Top and bottom row key reaches",highlight:true,backspace:"full",minutes:2,passageLevel:"easy"},
{level:3,name:"Easy Words",focus:"Common short words and steady rhythm",highlight:true,backspace:"full",minutes:3,passageLevel:"easy"},
{level:4,name:"Sentences & Punctuation",focus:"Complete sentences with punctuation",highlight:true,backspace:"full",minutes:5,passageLevel:"easy"},
{level:5,name:"Long Paragraphs",focus:"Multi-sentence paragraph flow",highlight:true,backspace:"full",minutes:5,passageLevel:"medium"},
{level:6,name:"Numbers & Conjuncts",focus:"Digits, symbols and Hindi conjuncts",highlight:true,backspace:"full",minutes:10,passageLevel:"medium"},
{level:7,name:"Official Vocabulary",focus:"Government and administrative terms",highlight:false,backspace:"full",minutes:10,passageLevel:"medium"},
{level:8,name:"Hard Passages & Caps",focus:"Capital letters, numbers and complex words",highlight:false,backspace:"word",minutes:10,passageLevel:"hard"},
{level:9,name:"Full Exam Simulation",focus:"Real exam rules without live hints",highlight:false,backspace:"exam",minutes:10,passageLevel:"hard"},
{level:10,name:"Stamina Test (15 Min)",focus:"15-minute endurance with backspace off",highlight:false,backspace:"off",minutes:15,passageLevel:"hard"}
];

function cloneObj(o){return JSON.parse(JSON.stringify(o))}

function getAllPresets(){return PRESETS.map(cloneObj)}

function getPreset(id){const f=PRESETS.find(p=>p.id===id);return cloneObj(f||PRESETS[0])}

function getPresetsByCategory(cat){if(!cat||cat==="All")return getAllPresets();return PRESETS.filter(p=>p.category===cat).map(cloneObj)}

function getCategories(){const set=[];PRESETS.forEach(p=>{if(set.indexOf(p.category)===-1)set.push(p.category)});return set}

function getLevelSpec(level){const lv=Math.max(1,Math.min(10,Number(level)||1));return cloneObj(LEVELS[lv-1])}

function getAllLevels(){return LEVELS.map(cloneObj)}

function buildPresetWithOverrides(baseId,overrides){const p=getPreset(baseId||"custom");const ov=overrides||{};if(ov.minutes!==undefined)p.minutes=Math.max(1,Math.min(60,Number(ov.minutes)||p.minutes));if(ov.backspace!==undefined)p.backspace=ov.backspace;if(ov.highlight!==undefined)p.highlight=Boolean(ov.highlight);if(ov.errorLimit!==undefined&&ov.errorLimit!==null&&ov.errorLimit!=="")p.errorLimit=Number(ov.errorLimit);if(ov.minAccuracy!==undefined&&ov.minAccuracy!==null&&ov.minAccuracy!=="")p.minAccuracy=Number(ov.minAccuracy);if(ov.penaltyWords!==undefined)p.penaltyWords=Math.max(0,Number(ov.penaltyWords)||0);if(ov.freeErrors!==undefined)p.freeErrors=Math.max(0,Number(ov.freeErrors)||0);if(ov.freePercent!==undefined)p.freePercent=Math.max(0,Number(ov.freePercent)||0);if(ov.targetWpm!==undefined&&Number(ov.targetWpm)>0){const t=Number(ov.targetWpm);p.target={en:t,hi:t}}return p}

function getDisclaimer(){return DISCLAIMER}

const api={DISCLAIMER:DISCLAIMER,PRESETS:PRESETS,LEVELS:LEVELS,getAllPresets:getAllPresets,getPreset:getPreset,getPresetsByCategory:getPresetsByCategory,getCategories:getCategories,getLevelSpec:getLevelSpec,getAllLevels:getAllLevels,buildPresetWithOverrides:buildPresetWithOverrides,getDisclaimer:getDisclaimer};

if(typeof module!=="undefined"&&module.exports)module.exports=api;

if(global)global.RSTypingPresets=api;

})(typeof window!=="undefined"?window:globalThis);