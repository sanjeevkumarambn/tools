(function(global){

const ROWS=[
["Backquote","Digit1","Digit2","Digit3","Digit4","Digit5","Digit6","Digit7","Digit8","Digit9","Digit0","Minus","Equal","Backspace"],
["Tab","KeyQ","KeyW","KeyE","KeyR","KeyT","KeyY","KeyU","KeyI","KeyO","KeyP","BracketLeft","BracketRight","Backslash"],
["CapsLock","KeyA","KeyS","KeyD","KeyF","KeyG","KeyH","KeyJ","KeyK","KeyL","Semicolon","Quote","Enter"],
["ShiftLeft","KeyZ","KeyX","KeyC","KeyV","KeyB","KeyN","KeyM","Comma","Period","Slash","ShiftRight"],
["ControlLeft","MetaLeft","AltLeft","Space","AltRight","MetaRight","ControlRight"]
];

const SPECIAL_LABELS={Backspace:"Backspace",Tab:"Tab",CapsLock:"Caps Lock",Enter:"Enter",ShiftLeft:"Shift",ShiftRight:"Shift",ControlLeft:"Ctrl",ControlRight:"Ctrl",MetaLeft:"Win",MetaRight:"Win",AltLeft:"Alt",AltRight:"Alt",Space:"Space"};

const EN_HINT={Backquote:"`",Digit1:"1",Digit2:"2",Digit3:"3",Digit4:"4",Digit5:"5",Digit6:"6",Digit7:"7",Digit8:"8",Digit9:"9",Digit0:"0",Minus:"-",Equal:"=",KeyQ:"Q",KeyW:"W",KeyE:"E",KeyR:"R",KeyT:"T",KeyY:"Y",KeyU:"U",KeyI:"I",KeyO:"O",KeyP:"P",BracketLeft:"[",BracketRight:"]",Backslash:"\\",KeyA:"A",KeyS:"S",KeyD:"D",KeyF:"F",KeyG:"G",KeyH:"H",KeyJ:"J",KeyK:"K",KeyL:"L",Semicolon:";",Quote:"'",KeyZ:"Z",KeyX:"X",KeyC:"C",KeyV:"V",KeyB:"B",KeyN:"N",KeyM:"M",Comma:",",Period:".",Slash:"/"};

const FINGERS={
Backquote:"LP",Digit1:"LP",Digit2:"LR",Digit3:"LM",Digit4:"LI",Digit5:"LI",Digit6:"RI",Digit7:"RI",Digit8:"RM",Digit9:"RR",Digit0:"RP",Minus:"RP",Equal:"RP",Backspace:"RP",
Tab:"LP",KeyQ:"LP",KeyW:"LR",KeyE:"LM",KeyR:"LI",KeyT:"LI",KeyY:"RI",KeyU:"RI",KeyI:"RM",KeyO:"RR",KeyP:"RP",BracketLeft:"RP",BracketRight:"RP",Backslash:"RP",
CapsLock:"LP",KeyA:"LP",KeyS:"LR",KeyD:"LM",KeyF:"LI",KeyG:"LI",KeyH:"RI",KeyJ:"RI",KeyK:"RM",KeyL:"RR",Semicolon:"RP",Quote:"RP",Enter:"RP",
ShiftLeft:"LP",KeyZ:"LP",KeyX:"LR",KeyC:"LM",KeyV:"LI",KeyB:"LI",KeyN:"RI",KeyM:"RI",Comma:"RM",Period:"RR",Slash:"RP",ShiftRight:"RP",
ControlLeft:"LP",MetaLeft:"LP",AltLeft:"TH",Space:"TH",AltRight:"TH",MetaRight:"RP",ControlRight:"RP"
};

const FINGER_CODES={LP:"L1",LR:"L2",LM:"L3",LI:"L4",RI:"R4",RM:"R3",RR:"R2",RP:"R1",TH:"T"};

const FINGER_NAMES={LP:"Left Pinky (L1)",LR:"Left Ring (L2)",LM:"Left Middle (L3)",LI:"Left Index (L4)",RI:"Right Index (R4)",RM:"Right Middle (R3)",RR:"Right Ring (R2)",RP:"Right Pinky (R1)",TH:"Thumb (T)"};

const LAYOUTS={
qwerty:{
id:"qwerty",name:"English QWERTY (Built-in)",lang:"en",mode:"builtin",
normal:{Backquote:"`",Digit1:"1",Digit2:"2",Digit3:"3",Digit4:"4",Digit5:"5",Digit6:"6",Digit7:"7",Digit8:"8",Digit9:"9",Digit0:"0",Minus:"-",Equal:"=",KeyQ:"q",KeyW:"w",KeyE:"e",KeyR:"r",KeyT:"t",KeyY:"y",KeyU:"u",KeyI:"i",KeyO:"o",KeyP:"p",BracketLeft:"[",BracketRight:"]",Backslash:"\\",KeyA:"a",KeyS:"s",KeyD:"d",KeyF:"f",KeyG:"g",KeyH:"h",KeyJ:"j",KeyK:"k",KeyL:"l",Semicolon:";",Quote:"'",KeyZ:"z",KeyX:"x",KeyC:"c",KeyV:"v",KeyB:"b",KeyN:"n",KeyM:"m",Comma:",",Period:".",Slash:"/",Space:" "},
shift:{Backquote:"~",Digit1:"!",Digit2:"@",Digit3:"#",Digit4:"$",Digit5:"%",Digit6:"^",Digit7:"&",Digit8:"*",Digit9:"(",Digit0:")",Minus:"_",Equal:"+",KeyQ:"Q",KeyW:"W",KeyE:"E",KeyR:"R",KeyT:"T",KeyY:"Y",KeyU:"U",KeyI:"I",KeyO:"O",KeyP:"P",BracketLeft:"{",BracketRight:"}",Backslash:"|",KeyA:"A",KeyS:"S",KeyD:"D",KeyF:"F",KeyG:"G",KeyH:"H",KeyJ:"J",KeyK:"K",KeyL:"L",Semicolon:":",Quote:"\"",KeyZ:"Z",KeyX:"X",KeyC:"C",KeyV:"V",KeyB:"B",KeyN:"N",KeyM:"M",Comma:"<",Period:">",Slash:"?",Space:" "}
},
inscript:{
id:"inscript",name:"Hindi Mangal InScript (Built-in)",lang:"hi",mode:"builtin",
normal:{Backquote:"\u094A",Digit1:"1",Digit2:"2",Digit3:"3",Digit4:"4",Digit5:"5",Digit6:"6",Digit7:"7",Digit8:"8",Digit9:"9",Digit0:"0",Minus:"-",Equal:"\u0943",KeyQ:"\u094C",KeyW:"\u0948",KeyE:"\u093E",KeyR:"\u0940",KeyT:"\u0942",KeyY:"\u092C",KeyU:"\u0939",KeyI:"\u0917",KeyO:"\u0926",KeyP:"\u091C",BracketLeft:"\u0921",BracketRight:"\u093C",Backslash:"\u0949",KeyA:"\u094B",KeyS:"\u0947",KeyD:"\u094D",KeyF:"\u093F",KeyG:"\u0941",KeyH:"\u092A",KeyJ:"\u0930",KeyK:"\u0915",KeyL:"\u0924",Semicolon:"\u091A",Quote:"\u091F",KeyZ:"\u0946",KeyX:"\u0902",KeyC:"\u092E",KeyV:"\u0928",KeyB:"\u0935",KeyN:"\u0932",KeyM:"\u0938",Comma:",",Period:".",Slash:"\u092F",Space:" "},
shift:{Backquote:"\u0912",Digit1:"\u090D",Digit2:"\u0945",Digit3:"\u094D\u0930",Digit4:"\u0930\u094D",Digit5:"\u091C\u094D\u091E",Digit6:"\u0924\u094D\u0930",Digit7:"\u0915\u094D\u0937",Digit8:"\u0936\u094D\u0930",Digit9:"(",Digit0:")",Minus:"\u0903",Equal:"\u090B",KeyQ:"\u0914",KeyW:"\u0910",KeyE:"\u0906",KeyR:"\u0908",KeyT:"\u090A",KeyY:"\u092D",KeyU:"\u0919",KeyI:"\u0918",KeyO:"\u0927",KeyP:"\u091D",BracketLeft:"\u0922",BracketRight:"\u091E",Backslash:"\u0911",KeyA:"\u0913",KeyS:"\u090F",KeyD:"\u0905",KeyF:"\u0907",KeyG:"\u0909",KeyH:"\u092B",KeyJ:"\u0931",KeyK:"\u0916",KeyL:"\u0925",Semicolon:"\u091B",Quote:"\u0920",KeyZ:"\u090E",KeyX:"\u0901",KeyC:"\u0923",KeyV:"\u0929",KeyB:"\u0934",KeyN:"\u0933",KeyM:"\u0936",Comma:"\u0937",Period:"\u0964",Slash:"\u095F",Space:" "}
},
device:{id:"device",name:"Device Keyboard (OS / IME)",lang:"both",mode:"device",normal:{},shift:{}}
};

const LEARN_LESSONS={
qwerty:[
{id:"en_l1",title:"Lesson 1: Home Row (ASDF JKL;)",keys:["a","s","d","f","j","k","l",";"],text:"asdf jkl; asdf jkl; dad sad lad ask fall flask salad all lads ask dad; a sad lad falls;"},
{id:"en_l2",title:"Lesson 2: Home Row + G & H",keys:["g","h"],text:"glad half hall dash flash flag glass shall has had; a glad lad had a half glass flash;"},
{id:"en_l3",title:"Lesson 3: Top Row Left (QWERT)",keys:["q","w","e","r","t"],text:"we were wet tree free rate trade water great treat quiet west rest test; we eat fresh wheat;"},
{id:"en_l4",title:"Lesson 4: Top Row Right (YUIOP)",keys:["y","u","i","o","p"],text:"you your our out put top pot oil point power input output policy priority; you put your copy up;"},
{id:"en_l5",title:"Lesson 5: Bottom Row (ZXCVBNM)",keys:["z","x","c","v","b","n","m"],text:"can man van ban exam zone next box calm move name number common branch; exam notice can move next;"},
{id:"en_l6",title:"Lesson 6: Shift & Capitals",keys:["Shift"],text:"India Delhi Patna Lucknow Jaipur Bhopal SSC RRB UPSSSC High Court; Public Service Commission Office;"},
{id:"en_l7",title:"Lesson 7: Punctuation & Sentences",keys:[",",".","?",":","-"],text:"Notice: All candidates must report at 9:30 AM. Are you ready? Bring admit card, photo, and ID-proof."},
{id:"en_l8",title:"Lesson 8: Numbers & Dates",keys:["1","2","3","4","5","6","7","8","9","0"],text:"Order No. 2026/148 dated 29-12-2026 covers 450 posts, 35 WPM target, 10 minutes, and 95% accuracy."}
],
inscript:[
{id:"hi_l1",title:"Lesson 1: Home Row Consonants (प र क त च ट)",keys:["\u092A","\u0930","\u0915","\u0924","\u091A","\u091F"],text:"कर पर तक चर टक कप तप रत कटक परक चटक पटक रपट तपक कर पर तक चर टक कप तप रत"},
{id:"hi_l2",title:"Lesson 2: Home Row Matras (ो े ् ि ु)",keys:["\u094B","\u0947","\u094D","\u093F","\u0941"],text:"को के कि कु रो रे रि रु तो ते ति तु पो पे पि पु चो चे चि चु टो टे टि टु"},
{id:"hi_l3",title:"Lesson 3: Top Row Consonants (ब ह ग द ज ड)",keys:["\u092C","\u0939","\u0917","\u0926","\u091C","\u0921"],text:"जब कब तब हर घर दर जग पग डग बगद जगत दहर गदर बहर जहर बगड दबदब"},
{id:"hi_l4",title:"Lesson 4: Top Row Matras (ौ ै ा ी ू)",keys:["\u094C","\u0948","\u093E","\u0940","\u0942"],text:"का की कू कै कौ रा री रू रै रौ पा पी पू पै पौ दा दी दू दै दौ जा जी जू जै जौ"},
{id:"hi_l5",title:"Lesson 5: Bottom Row (ं म न व ल स य)",keys:["\u0902","\u092E","\u0928","\u0935","\u0932","\u0938","\u092F"],text:"मन वन जल फल नल कल चल सब अब समय नमन कमल सरल नयन वचन लय संबल मंगल"},
{id:"hi_l6",title:"Lesson 6: Shift Vowels (अ आ इ ई उ ऊ ए ऐ ओ औ)",keys:["\u0905","\u0906","\u0907","\u0908","\u0909","\u090A","\u090F","\u0910","\u0913","\u0914"],text:"अब आम इस ईख उन ऊन एक ऐनक ओर औरत अमर आज इधर ईमान उपकार ऊर्जा एकता औजार"},
{id:"hi_l7",title:"Lesson 7: Shift Consonants & Danda (ख घ छ झ ठ थ ध फ भ श ष ।)",keys:["\u0916","\u0918","\u091B","\u091D","\u0920","\u0925","\u0927","\u092B","\u092D","\u0936","\u0937","\u0964"],text:"घर धन फल भर शरण भाषा विषय भारत। छात्र परीक्षा के लिए अभ्यास करते हैं।"},
{id:"hi_l8",title:"Lesson 8: Halant, Conjuncts & Numbers (क् + ष, त्र, ज्ञ, श्र)",keys:["\u094D","\u0915\u094D\u0937","\u0924\u094D\u0930","\u091C\u094D\u091E","\u0936\u094D\u0930"],text:"परीक्षा पत्र ज्ञान श्रम कार्य राष्ट्र शिक्षा व्यवस्था 2026 में 25 शब्द प्रति मिनट।"}
]
};

function fmtCap(ch){if(!ch)return "";return /^[\u0901-\u0903\u093C\u093E-\u094D]$/.test(ch)?"\u25CC"+ch:ch}

function getLayout(id){return LAYOUTS[id]||LAYOUTS.qwerty}

function getLayoutsForLang(lang){const out=[];Object.keys(LAYOUTS).forEach(k=>{const l=LAYOUTS[k];if(l.lang===lang||l.lang==="both")out.push({id:l.id,name:l.name,mode:l.mode,lang:l.lang})});return out}

function mapKeyEvent(layoutId,code,shift){const l=LAYOUTS[layoutId];if(!l||l.mode!=="builtin")return null;const tbl=shift?l.shift:l.normal;return tbl[code]!==undefined?tbl[code]:null}

function getKeyInfo(layoutId,code){const l=LAYOUTS[layoutId]||LAYOUTS.qwerty;const f=FINGERS[code]||"LI";const sp=SPECIAL_LABELS[code]||"";return{code:code,special:Boolean(sp),label:sp,enHint:EN_HINT[code]||"",normal:l.normal[code]||"",shift:l.shift[code]||"",finger:f,fingerCode:FINGER_CODES[f]||"",fingerName:FINGER_NAMES[f]||""}}

function getRows(layoutId){const l=LAYOUTS[layoutId]||LAYOUTS.qwerty;return ROWS.map(row=>row.map(code=>getKeyInfo(l.id,code)))}

function findKeyForChar(layoutId,ch){const l=LAYOUTS[layoutId];if(!l||l.mode!=="builtin"||!ch)return null;const codes=Object.keys(l.normal);for(let i=0;i<codes.length;i++){const c=codes[i];if(l.normal[c]===ch)return{code:c,shift:false,finger:FINGERS[c]||"LI",fingerName:FINGER_NAMES[FINGERS[c]]||""}}const scodes=Object.keys(l.shift);for(let i=0;i<scodes.length;i++){const c=scodes[i];if(l.shift[c]===ch)return{code:c,shift:true,finger:FINGERS[c]||"LI",fingerName:FINGER_NAMES[FINGERS[c]]||""}}return null}

function getSupportedChars(layoutId){const l=LAYOUTS[layoutId];const set=new Set([" ","\n"]);if(!l||l.mode!=="builtin")return set;Object.values(l.normal).forEach(v=>{for(const ch of v)set.add(ch)});Object.values(l.shift).forEach(v=>{for(const ch of v)set.add(ch)});return set}

function isTextTypeable(layoutId,text){const l=LAYOUTS[layoutId];if(!l||l.mode!=="builtin")return{ok:true,unsupported:[]};const set=getSupportedChars(layoutId);const bad=[];const norm=String(text||"").normalize("NFC");for(const ch of norm){if(!set.has(ch)&&bad.indexOf(ch)===-1)bad.push(ch)}return{ok:bad.length===0,unsupported:bad}}

function getLearnLessons(layoutId){return LEARN_LESSONS[layoutId]||LEARN_LESSONS.qwerty}

function renderKeyboardHtml(layoutId,opts){const o=opts||{};const activeCode=o.activeCode||"";const needShift=Boolean(o.needShift);const heatMap=o.heatMap||{};const isHi=layoutId==="inscript";const rows=getRows(layoutId);let html='<div class="kb-wrap" data-layout="'+layoutId+'">';rows.forEach((row,ri)=>{html+='<div class="kb-row kb-r'+ri+'">';row.forEach(k=>{const cls=["kb-key","kb-f-"+k.finger];if(k.special)cls.push("kb-sp","kb-c-"+k.code.toLowerCase());if(k.code==="KeyF"||k.code==="KeyJ")cls.push("kb-home");if(k.code===activeCode||(needShift&&(k.code==="ShiftLeft"||k.code==="ShiftRight")))cls.push("kb-active");const score=!k.special?(heatMap[k.normal]||heatMap[k.shift]||0):0;if(score>=40)cls.push("kb-weak-hi");else if(score>=20)cls.push("kb-weak-md");let inner="";if(k.special){inner='<span class="kb-sp-lbl">'+esc(k.label)+'</span><span class="kb-fc">'+k.fingerCode+'</span>'}else if(isHi){inner='<span class="kb-en">'+esc(k.enHint)+'</span>'+(k.shift?'<span class="kb-s-r">'+esc(fmtCap(k.shift))+'</span>':"")+'<span class="kb-n">'+esc(fmtCap(k.normal))+'</span><span class="kb-fc">'+k.fingerCode+'</span>'}else{inner=(k.shift&&k.shift!==k.normal?'<span class="kb-s">'+esc(k.shift)+'</span>':"")+'<span class="kb-n">'+esc(k.normal)+'</span><span class="kb-fc">'+k.fingerCode+'</span>'}html+='<div class="'+cls.join(" ")+'" data-code="'+k.code+'" title="'+esc(k.fingerName)+'">'+inner+'</div>'});html+="</div>"});html+='<div class="kb-legend"><span class="kb-lg"><i class="lg-dot lg-p"></i>Pinky (L1/R1)</span><span class="kb-lg"><i class="lg-dot lg-r"></i>Ring (L2/R2)</span><span class="kb-lg"><i class="lg-dot lg-m"></i>Middle (L3/R3)</span><span class="kb-lg"><i class="lg-dot lg-i"></i>Index (L4/R4)</span><span class="kb-lg"><i class="lg-dot lg-t"></i>Thumb (T)</span>'+(needShift?'<span class="kb-hint-pill">Hold Shift + Key</span>':"")+'</div></div>';return html}

function esc(s){return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}

const api={ROWS:ROWS,FINGERS:FINGERS,FINGER_CODES:FINGER_CODES,FINGER_NAMES:FINGER_NAMES,LAYOUTS:LAYOUTS,getLayout:getLayout,getLayoutsForLang:getLayoutsForLang,mapKeyEvent:mapKeyEvent,getKeyInfo:getKeyInfo,getRows:getRows,findKeyForChar:findKeyForChar,getSupportedChars:getSupportedChars,isTextTypeable:isTextTypeable,getLearnLessons:getLearnLessons,renderKeyboardHtml:renderKeyboardHtml};

if(typeof module!=="undefined"&&module.exports)module.exports=api;

if(global)global.RSTypingKeyboards=api;

})(typeof window!=="undefined"?window:globalThis);
