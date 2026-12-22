/* Home screen app: offline copy, plus a card that explains how to add it */
{
if("serviceWorker"in navigator&&(location.protocol==="https:"||/[?&]sw=1/.test(location.search)))navigator.serviceWorker.register("sw.js").catch(()=>{});
const app=matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
document.documentElement.classList.toggle("isapp",app);
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),phone=ios||/Android/.test(navigator.userAgent);
const off=()=>{try{return localStorage.getItem("korea-install-off")==="1"}catch(e){return false}};
let ask=null;
const SHARE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>';
function card(view){const old=document.querySelector(".inst");if(old)old.remove();if(app||!phone&&!ask||(view!=="home"&&view!=="more")||(view==="home"&&off()))return;
 const c=document.createElement("div");c.className="card inst";
 c.innerHTML=`<img src="icons/icon-192.png" alt="" width="56" height="56"><div><h3>Get it as an app</h3><p>${ask?"Put it on your home screen. It opens full screen and works with no signal.":ios?`In Safari, tap Share ${SHARE}, then <b>Add to Home Screen</b>. It opens full screen and works with no signal. Enter the passcode once more in the app.`:"Open your browser menu and tap <b>Add to Home screen</b>. It opens full screen and works with no signal."}</p>${ask?'<button class="btn pri" type="button" data-inst>Add it</button>':""}</div>${view==="home"?'<button class="instx" type="button" aria-label="Hide this">×</button>':""}`;
 const v=document.getElementById("v-"+view),at=view==="home"?v.querySelector(".hgrid"):v.querySelector(".mg,.more");if(!at)return;
 if(view==="home"){c.classList.add("w12");(at.children[1]||at.children[0]).after(c)}else at.before(c)}
const now=()=>card((document.querySelector(".view.on")?.id||"").slice(2));
addEventListener("beforeinstallprompt",e=>{e.preventDefault();ask=e;now()});
addEventListener("appinstalled",()=>{ask=null;document.querySelector(".inst")?.remove()});
document.addEventListener("click",e=>{if(e.target.closest("[data-inst]")&&ask){ask.prompt();ask.userChoice.finally(()=>{ask=null;now()})}
 if(e.target.closest(".instx")){try{localStorage.setItem("korea-install-off","1")}catch(x){}now()}});
FX.onView(card);now();
}
