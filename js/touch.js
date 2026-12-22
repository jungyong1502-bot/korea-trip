/* Small touches: sliding tab highlight, ticks, lock shake, search keys, page reveals.
   Loads after app.js has drawn the first page. Everything here is extra: the site works without it. */
{
const root=document.documentElement;
const motion=matchMedia("(prefers-reduced-motion: reduce)");
const setFx=()=>root.classList.toggle("fxon",FX.on());
setFx();motion.addEventListener?.("change",setFx);
/* iPhone only shows :active styles when something listens for touches */
document.addEventListener("touchstart",()=>{},{passive:true});

/* ---------- sliding highlight on the tab bar and side menu ---------- */
const navs=["#btab","#sidenav"].map(s=>document.querySelector(s)).filter(Boolean).map(nav=>{
 const pill=document.createElement("i");pill.className="navpill";pill.setAttribute("aria-hidden","true");nav.prepend(pill);return{nav,pill}});
function place(slide){navs.forEach(({nav,pill})=>{const a=nav.querySelector("a.on");
 if(!a||!a.offsetWidth){nav.classList.remove("has-pill");pill.hidden=true;return}
 pill.hidden=false;pill.classList.toggle("gliding",slide&&nav.classList.contains("has-pill"));
 pill.style.width=a.offsetWidth+"px";pill.style.height=a.offsetHeight+"px";pill.style.transform=`translate(${a.offsetLeft}px,${a.offsetTop}px)`;
 nav.classList.add("has-pill")})}
if(window.ResizeObserver){const ro=new ResizeObserver(()=>place(false));navs.forEach(n=>ro.observe(n.nav))}else addEventListener("resize",()=>place(false));
document.fonts?.ready.then(()=>place(false));
place(false);
document.addEventListener("click",e=>{const a=e.target.closest("#btab a,#sidenav a");const s=a&&a.querySelector("svg");if(s&&FX.on())FX.animate(s,{scale:[1,.78,1.22,1]},{duration:.45})});

/* ---------- checklists ---------- */
function sweep(label,span){const r=document.createRange();r.selectNodeContents(span);const box=label.getBoundingClientRect();
 const bars=[...r.getClientRects()].filter(c=>c.width>1).map(c=>{const b=document.createElement("i");b.className="strike";b.setAttribute("aria-hidden","true");
  b.style.cssText=`left:${c.left-box.left}px;top:${c.top-box.top+c.height*.55}px;width:${c.width}px`;label.appendChild(b);return b});
 if(!bars.length)return;span.classList.add("sweeping");
 bars.forEach((b,i)=>FX.animate(b,{transform:["scaleX(0)","scaleX(1)"]},{duration:.26,delay:.1+i*.2,ease:"easeOut"}));
 span._sw=setTimeout(()=>unsweep(label,span),120+bars.length*260)}
function unsweep(label,span){clearTimeout(span._sw);span.classList.remove("sweeping");label.querySelectorAll(".strike").forEach(b=>b.remove())}
function party(prog){const col=["#1f4fd8","#d7263d","#f5b83d","#2fbf80"];
 for(let i=0;i<22;i++){const b=document.createElement("i");b.className="bit";b.setAttribute("aria-hidden","true");b.style.background=col[i%4];prog.appendChild(b);
  const x=(i/21-.5)*260+(Math.random()-.5)*30,y=-30-Math.random()*50;
  FX.animate(b,{opacity:[1,1,0],transform:["translate(0px,0px) rotate(0deg)",`translate(${x*.7}px,${y}px) rotate(${i*40}deg)`,`translate(${x}px,${y+90}px) rotate(${i*80}deg)`]},{duration:1.1,ease:"easeOut"});
  setTimeout(()=>b.remove(),1200)}}
document.addEventListener("change",e=>{const box=e.target,list=box.closest?.(".ticks");if(!list)return;
 const label=box.closest("label"),span=label.querySelector("span"),prog=list.previousElementSibling;
 const all=list.querySelectorAll("input"),n=list.querySelectorAll("input:checked").length,full=n===all.length,was=prog.classList.contains("full");
 prog.querySelector("b").textContent=`${n} of ${all.length}`;prog.querySelector(".pbar i").style.transform=`scaleX(${n/all.length})`;prog.classList.toggle("full",full);
 unsweep(label,span);
 if(box.checked&&FX.on()){FX.animate(box,{scale:[1,.7,1.25,1]},{duration:.4});FX.animate(label.querySelector(".tk"),{scale:[1,.7,1.25,1]},{duration:.4});sweep(label,span)}
 if(full&&!was){const t=document.querySelector("#toast");t.textContent=list.dataset.key==="korea-pack"?"All packed!":"All done!";t.classList.add("on");clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove("on"),1800);if(FX.on())party(prog)}});

/* ---------- lock: shake on a wrong passcode ---------- */
let pinWatch=null;
document.addEventListener("submit",e=>{const f=e.target.closest("form.pin");const m=f&&f.querySelector(".pmsg");if(!m)return;
 pinWatch?.disconnect();pinWatch=new MutationObserver(()=>{const t=m.textContent;if(t==="Checking…")return;pinWatch.disconnect();
  if(!t||!FX.on())return;const k={translate:["0px","-6px","6px","-4px","4px","0px"]};
  FX.animate(document.querySelector("#lbtn"),k,{duration:.45});FX.animate(f.querySelector("input"),k,{duration:.45})});
 pinWatch.observe(m,{childList:true,characterData:true,subtree:true})});

/* ---------- search: arrow keys ---------- */
const modal=document.querySelector("#modal"),q=document.querySelector("#q"),res=document.querySelector("#sres");
q.addEventListener("input",()=>modal.classList.add("typed"));
new MutationObserver(()=>{if(!modal.classList.contains("on")&&modal.classList.contains("typed"))modal.classList.remove("typed")}).observe(modal,{attributes:true,attributeFilter:["class"]});
modal.addEventListener("keydown",e=>{const links=[...res.querySelectorAll("a")],i=links.indexOf(document.activeElement);
 if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();if(!links.length)return;
  const n=e.key==="ArrowDown"?Math.min(i+1,links.length-1):i-1;const to=n<0?q:links[n];to.focus();to.scrollIntoView({block:"nearest"})}
 else if(e.key==="Enter"&&e.target===q&&q.value.trim()&&links[0]){e.preventDefault();links[0].click()}
 else if(i>=0&&(e.key.length===1&&e.key!==" "||e.key==="Backspace")&&!e.ctrlKey&&!e.metaKey)q.focus()});

/* ---------- diary: mark written days ---------- */
document.addEventListener("input",e=>{const t=e.target.closest?.("#v-diary textarea");if(t)t.closest(".card").classList.toggle("wrote",!!t.value.trim())});

/* ---------- quick answers: bring the answer into view ---------- */
document.addEventListener("click",e=>{if(!e.target.closest("#askb [data-q]"))return;const a=document.querySelector("#ans");
 if(a.getBoundingClientRect().top>innerHeight-220)a.scrollIntoView({block:"start",behavior:FX.on()?"smooth":"auto"})});

/* ---------- per page ---------- */
let stops=[],timer=0;
const reveal=(sel,fn)=>{if(!FX.on()||!FX.inView)return;document.querySelectorAll(sel).forEach(el=>{const stop=FX.inView(el,()=>{fn(el);stop()});stops.push(stop)})};
function nowMark(){const m=document.querySelector("#v-sun .nowm");if(!m)return;const k=new Date(Date.now()+9*36e5),min=k.getUTCHours()*60+k.getUTCMinutes(),pct=(min-300)/960*100;
 m.hidden=pct<0||pct>100;m.style.left=pct+"%"}
function page(view){stops.forEach(s=>s());stops=[];clearInterval(timer);
 if(view==="sun"){nowMark();timer=setInterval(nowMark,60000);
  reveal("#v-sun .sunc",c=>FX.animate(c.querySelector(".lightbar"),{transform:["scaleX(0)","scaleX(1)"]},{duration:.8,ease:[.2,.8,.2,1]}))}
 if(view==="photos")reveal("#v-photos .shot",s=>FX.animate(s.firstElementChild,{opacity:[0,1],transform:["scale(1.15)","scale(1)"]},{duration:.8,ease:[.2,.8,.2,1]}));
 if(view==="ask")document.querySelector("#ans")?.setAttribute("aria-live","polite")}
FX.onView(v=>{setFx();place(true);page(v)});
const first=document.querySelector(".view.on");if(first)page(first.id.slice(2));
}
