const AdConfig={
publisherId:"ca-pub-8557928352583408",
leaderboardSlot:"",
rectangleSlot:"",
responsiveSlot:"",
showAds:false,
isDemo:false
};

const AdManager={
init(){this.loadAdSenseScript();this.renderAds()},
loadAdSenseScript(){if(document.querySelector('script[src*="adsbygoogle.js"]'))return;const script=document.createElement("script");script.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client="+AdConfig.publisherId;script.async=true;script.crossOrigin="anonymous";document.head.appendChild(script)},
removeSlot(slot){const section=slot.closest("section");slot.remove();if(section&&!section.textContent.trim()&&!section.querySelector("img,svg,a,input,button,canvas,iframe"))section.remove()},
renderAds(){const slots=document.querySelectorAll(".ad-manager-placeholder");const isMobile=window.innerWidth<=768;slots.forEach(slot=>{const type=slot.dataset.adType;if(!AdConfig.showAds){this.removeSlot(slot);return}if(type==="leaderboard"&&isMobile||type==="rectangle"&&!isMobile){slot.style.setProperty("display","none","important");return}if(AdConfig.isDemo){this.showDemoPlaceholder(slot,type);return}const slotId=type==="leaderboard"?AdConfig.leaderboardSlot:type==="rectangle"?AdConfig.rectangleSlot:AdConfig.responsiveSlot;if(!slotId){this.removeSlot(slot);return}const ins=document.createElement("ins");ins.className="adsbygoogle";ins.dataset.adClient=AdConfig.publisherId;ins.dataset.adSlot=slotId;ins.style.display="block";ins.style.margin="15px auto";if(type==="leaderboard"){ins.dataset.adFormat="horizontal";ins.style.width="100%";ins.style.minHeight="90px"}else if(type==="rectangle"){ins.style.width="300px";ins.style.height="250px"}else{ins.dataset.adFormat="auto";ins.dataset.fullWidthResponsive="true";ins.style.width="100%";ins.style.minHeight="250px"}slot.innerHTML="";slot.style.setProperty("display","block","important");slot.appendChild(ins);try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}})},
showDemoPlaceholder(slot,type){const size=type==="leaderboard"?"728x90":type==="rectangle"?"300x250":"Responsive";slot.innerHTML='<div style="color:#667799; font-size:12px; font-weight:bold;">DEMO AD BOX ('+size+")</div>";slot.style.setProperty("display","flex","important")}
};

document.addEventListener("DOMContentLoaded",()=>AdManager.init());
