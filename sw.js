/* Offline copy. Page, code and locked codes: newest version first, saved copy if there's no signal.
   Photos, fonts and the map library: saved copy first. Raise CACHE when photos change. */
const CACHE="korea-1";
const CORE=["./","css/base.css?v=3","css/home.css?v=3","css/days.css?v=3","css/tickets.css?v=3","css/touch.css?v=3","css/app.css?v=3","vendor/motion.js?v=3","js/fx.js?v=3","data.js?v=3","app.js?v=3","js/touch.js?v=3","js/tickets.js?v=3","js/install.js?v=3","glass.js?v=3","geo.json","secrets.enc.json","manifest.webmanifest","icons/icon-192.png",
"photos/backdrop.jpg","photos/ski.jpg",..."biff bsn bukhan coex ddp gbg gwang gwangjang hongdae huin ikseon jagal lwt mipo nampo pus seomyeon seongsu songdo ssn sstay taejong xsky".split(" ").map(k=>`photos/${k}.jpg`)];
const CDN=["https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css","https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled([...CORE.map(u=>c.add(new Request(u,{cache:"reload"}))),...CDN.map(u=>fetch(u,{mode:"no-cors"}).then(r=>c.put(u,r)))])))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("korea-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
const save=(req,r)=>{if(r&&(r.ok||r.type==="opaque")){const c=r.clone();caches.open(CACHE).then(x=>x.put(req,c))}return r};
self.addEventListener("fetch",e=>{const q=e.request,u=new URL(q.url);if(q.method!=="GET")return;const mine=u.origin===location.origin;
 if(!mine&&!/(^|\.)(cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(u.hostname))return;
 if(!mine||/\/(photos|icons)\//.test(u.pathname)){e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>save(q,r))));return}
 const key=q.mode==="navigate"?new URL("./",self.registration.scope).href:q;
 const net=fetch(q.mode==="navigate"?q.url:q,{cache:"no-cache"}).then(r=>save(key,r));e.waitUntil(net.catch(()=>{}));
 e.respondWith((async()=>{const old=await caches.match(key);if(!old)return net;
  /* weak signal: don't leave people staring at a blank screen in the subway */
  return Promise.race([net.then(r=>r.ok?r:old).catch(()=>old),new Promise(r=>setTimeout(()=>r(old),3000))])})())});
