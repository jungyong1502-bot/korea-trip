/* Tickets extras: full-screen codes, the plane/train that flies the arc once, and the unlock reveal. */
{
/* ---- full-screen code ---- */
const dlg=document.createElement("dialog");dlg.id="qrfs";dlg.setAttribute("aria-labelledby","qrfs-t");
dlg.innerHTML=`<h2 id="qrfs-t"></h2><div class="qrbox"><img alt=""></div><button type="button" autofocus>Close</button>`;
document.body.appendChild(dlg);
const big=dlg.querySelector("img");let from=null,lock=null;
const nameOf=img=>{const p=img.closest(".pass");if(p&&p.dataset.name)return p.dataset.name;
 const box=img.closest(".bk,.it,li,.card");const h=box&&box.querySelector("h3,h4");return (h&&h.childNodes[0]&&h.childNodes[0].textContent.trim())||"Your code"};
const size=()=>{const w=big.naturalWidth,h=big.naturalHeight;if(!w||!h)return;const box=dlg.querySelector(".qrbox");
 const fit=Math.floor(Math.min(box.clientWidth,box.clientHeight*w/h,900));big.style.width=fit+"px";
 /* sharp edges only when a square code is being blown up */
 big.style.imageRendering=fit>w&&w/h>.9&&w/h<1.1?"pixelated":"auto"};
const wake=()=>{if(!navigator.wakeLock)return;navigator.wakeLock.request("screen").then(l=>{if(dlg.open&&!lock)lock=l;else l.release()}).catch(()=>{})};
const unwake=()=>{if(lock){lock.release().catch(()=>{});lock=null}};
function show(img){if(dlg.open||!dlg.showModal)return;from=img;
 dlg.querySelector("h2").textContent=nameOf(img);big.style.width="";big.alt=nameOf(img)+" code";big.src=img.currentSrc||img.src;
 document.documentElement.style.overflow="hidden";dlg.showModal();size();wake();addEventListener("resize",size)}
/* tidy up straight away: the dialog's own "close" event can wait for the next frame */
function done(){if(dlg.open||!from)return;document.documentElement.style.overflow="";removeEventListener("resize",size);unwake();big.removeAttribute("src");if(from.isConnected)from.focus({preventScroll:true});from=null}
function shut(){if(dlg.open)dlg.close();done()}
big.addEventListener("load",size);
dlg.addEventListener("click",e=>{if(e.target!==big&&e.target!==dlg.querySelector("h2"))shut()});
dlg.addEventListener("cancel",e=>{e.preventDefault();shut()});
dlg.addEventListener("close",done);
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&dlg.open){lock=null;wake()}});
addEventListener("hashchange",shut);
document.addEventListener("click",e=>{const i=e.target.closest(".qr img");if(i)show(i);else{const h=e.target.closest(".qrhint");if(h){const q=h.parentNode.querySelector("img");if(q)show(q)}}});
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches(".qr img")){e.preventDefault();show(e.target)}});

/* codes arrive after unlocking, so dress each one as it appears */
const dress=()=>document.querySelectorAll(".qr img:not([role])").forEach(i=>{i.setAttribute("role","button");i.tabIndex=0;i.setAttribute("aria-label",nameOf(i)+": show code full screen");
 const s=document.createElement("small");s.className="qrhint";s.textContent="Tap to show full screen";i.after(s)});

/* ---- plane or train flies to the top of its arc, once ---- */
function fly(arc){if(!FX.on())return;const veh=arc.querySelector(".fly"),icon=veh&&veh.firstElementChild;const w=arc.clientWidth;if(!icon||!w||!icon.animate)return;
 const turn=!arc.closest(".train"),path=[],tilt=[];
 for(let n=0;n<=16;n++){const t=.5*n/16;path.push({transform:`translate(${(t-.5)*.96*w}px,${23-92*t*(1-t)}px)`});tilt.push({transform:`rotate(${turn?Math.atan2(92*(2*t-1),.96*w)*180/Math.PI:0}deg)`})}
 const o={duration:1500,delay:150,easing:"cubic-bezier(.45,0,.2,1)",fill:"backwards"};veh.animate(path,o);icon.animate(tilt,o)}
let io=null;const flown=new WeakSet();
function watch(){if(io)io.disconnect();if(!("IntersectionObserver" in window))return;
 io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);flown.add(e.target);fly(e.target)}),{threshold:.9});
 document.querySelectorAll(".view.on .pass .arc, #modal .pass .arc").forEach(a=>{if(!flown.has(a))io.observe(a)})}
FX.onView(watch);

let queued=0;
new MutationObserver(()=>{if(queued)return;queued=1;setTimeout(()=>{queued=0;dress()},60)}).observe(document.body,{childList:true,subtree:true});
/* quick answers draws its pass after a tap */
document.addEventListener("click",e=>{if(e.target.closest("#askb"))requestAnimationFrame(watch)});
dress();watch();

/* ---- locking and unlocking (the header padlock flips its "open" class) ---- */
const btn=document.querySelector("#lbtn");
if(btn){let open=btn.classList.contains("open");
 new MutationObserver(()=>{const now=btn.classList.contains("open");if(now===open)return;open=now;
  if(!now){shut();return}
  if(!FX.on())return;
  document.querySelectorAll(".view.on [data-sx]").forEach((el,i)=>{const c=el.firstElementChild;if(c&&c.animate)c.animate([{opacity:0,transform:"translateY(6px) scale(.94)"},{opacity:1,transform:"none"}],{duration:320,delay:Math.min(i*25,300),easing:"cubic-bezier(.3,1.4,.5,1)",fill:"backwards"})})
 }).observe(btn,{attributes:true,attributeFilter:["class"]})}
}
