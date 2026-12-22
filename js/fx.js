/* Shared motion helpers. Motion (vendor/motion.js) gives FX.animate, FX.inView, FX.stagger and FX.spring.
   Everything must still work when FX.on() is false (reduced motion, or the library didn't load). */
const FX=(()=>{const M=window.Motion||{};const rm=matchMedia("(prefers-reduced-motion: reduce)");
 return{...M,on:()=>!!M.animate&&!rm.matches,
 /* runs fn(view) each time a page has been drawn. view is "home", "days", "tickets"... */
 onView(fn){addEventListener("korea:view",e=>fn(e.detail.view,e.detail))}}})();
