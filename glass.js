/* Edge refraction for glass panels on Chromium browsers.
   createRefractionMap is ported from Liquid Glass UI by Bilal Abdullah Gürşen
   (github.com/bilalgursen/liquid-glass, MIT licence, (c) 2026), which bakes the
   liquid-glass edge bend into an feDisplacementMap image so backdrop-filter can bend
   what's behind a DOM element. Other browsers keep the plain frosted CSS glass. */
{
const ok=/Chrome\/\d/.test(navigator.userAgent)&&!/CriOS|FxiOS|Edg\/|OPR\//.test(navigator.userAgent)&&!matchMedia("(prefers-reduced-transparency: reduce)").matches;
if(ok){
const SEL=".btab,.top,.sarrow,.dots,.htit .glasst,.dhero .tg span,.next,.modal .card,.ibtn,.dpick button:not(.on),.chip:not(.on)";
const ss=(a,b,x)=>{const t=Math.min(Math.max((x-a)/(b-a),0),1);return t*t*(3-2*t)};
const sdBox=(px,py,bx,by)=>{const dx=Math.abs(px)-bx,dy=Math.abs(py)-by;return Math.hypot(Math.max(dx,0),Math.max(dy,0))+Math.min(Math.max(dx,dy),0)};
function createRefractionMap(width,height,radius,strength,basis){
 const w=Math.max(1,Math.round(width)),h=Math.max(1,Math.round(height));const cv=document.createElement("canvas");cv.width=w;cv.height=h;const ctx=cv.getContext("2d");if(!ctx)return null;
 const hx=width/2,hy=height/2,minHalf=Math.min(hx,hy),r=Math.min(radius,minHalf);const off=new Float32Array(w*h*2);let max=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const px=x+.5-hx,py=y+.5-hy;const d=sdBox(px,py,hx-r,hy-r)-r;const ratio=Math.min(Math.max(1-Math.abs(d)/minHalf,0),1);const len=Math.max(Math.hypot(px,py),1e-4);const k=strength*Math.pow(ratio,8)*ss(1.5,-.5,d);const ox=-px/len*k*basis.width,oy=-py/len*k*basis.height;off[(y*w+x)*2]=ox;off[(y*w+x)*2+1]=oy;max=Math.max(max,Math.abs(ox),Math.abs(oy))}
 const scale=Math.max(max*2,1);const im=ctx.createImageData(w,h);for(let i=0;i<w*h;i++){im.data[i*4]=Math.round((off[i*2]/scale+.5)*255);im.data[i*4+1]=Math.round((off[i*2+1]/scale+.5)*255);im.data[i*4+2]=128;im.data[i*4+3]=255}
 ctx.putImageData(im,0,0);return{href:cv.toDataURL(),scale}}
const NS="http://www.w3.org/2000/svg";const svg=document.createElementNS(NS,"svg");svg.setAttribute("width","0");svg.setAttribute("height","0");svg.setAttribute("aria-hidden","true");svg.style.position="absolute";document.body.appendChild(svg);
let n=0;const seen=new WeakMap();const cache=new Map();
function apply(el){const w=Math.round(el.offsetWidth),h=Math.round(el.offsetHeight);if(w<8||h<8||w*h>600000)return;const st=seen.get(el)||{};if(st.w===w&&st.h===h)return;
 const cs=getComputedStyle(el);const r=parseFloat(cs.borderTopLeftRadius)||0;const blur=(/blur\(([\d.]+)px\)/.exec(cs.backdropFilter)||[0,14])[1];const sat=(/saturate\(([\d.]+)\)/.exec(cs.backdropFilter)||[0,1.5])[1];
 const key=`${w}x${h}r${Math.round(r)}`;let id=cache.get(key);
 if(!id){const m=createRefractionMap(w,h,r,.02,{width:Math.min(innerWidth,1400),height:Math.min(innerHeight,1000)});if(!m)return;id="lgf"+(++n);
  const f=document.createElementNS(NS,"filter");f.setAttribute("id",id);f.setAttribute("x","0");f.setAttribute("y","0");f.setAttribute("width",w);f.setAttribute("height",h);f.setAttribute("filterUnits","userSpaceOnUse");f.setAttribute("color-interpolation-filters","sRGB");
  const fi=document.createElementNS(NS,"feImage");fi.setAttribute("href",m.href);fi.setAttribute("x","0");fi.setAttribute("y","0");fi.setAttribute("width",w);fi.setAttribute("height",h);fi.setAttribute("preserveAspectRatio","none");fi.setAttribute("result","map");
  const dm=document.createElementNS(NS,"feDisplacementMap");dm.setAttribute("in","SourceGraphic");dm.setAttribute("in2","map");dm.setAttribute("scale",m.scale);dm.setAttribute("xChannelSelector","R");dm.setAttribute("yChannelSelector","G");
  f.append(fi,dm);svg.appendChild(f);cache.set(key,id)}
 el.style.backdropFilter=`url(#${id}) blur(${blur}px) saturate(${sat})`;seen.set(el,{w,h})}
const ro=new ResizeObserver(es=>es.forEach(e=>apply(e.target)));
const scan=()=>{document.querySelectorAll('[style*="lgf"]').forEach(el=>{if(!el.matches(SEL)){el.style.backdropFilter="";seen.delete(el)}});document.querySelectorAll(SEL).forEach(el=>{if(!el._lg){el._lg=1;ro.observe(el)}else apply(el)})};
const mo=new MutationObserver(()=>{clearTimeout(mo._t);mo._t=setTimeout(scan,60)});mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["class"]});
scan()}
}
