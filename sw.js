const CACHE='renpa-movil-mapa-ais13-r1';
const CORE=['index.html','js/punto-original.js?v=37','data/punto-indice.json?v=37','data/punto-original.bin?v=37','css/styles.css?v=ais13r1','js/public.js?v=ais13r1','js/tutorial.js?v=313','manifest.webmanifest','manifest.webmanifest?v=ais13r1','assets/cabecera.png','icon-180.png','icon-192.png','icon-512.png','miniatura-ais-andalucia-13.png','data/estadisticas.js?v=37','data/RENPA_datos.js','data/RENPA_geo.js','data/RENPA_espacios_completos.js','config-publicacion.js','correcciones-iniciales.js?v=37','cargar-correcciones.js?v=37'];
const absolute=p=>new URL(p,self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll(CORE.map(p=>new Request(absolute(p),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(k=>k.startsWith('renpa-movil-')&&k!==CACHE).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
 const path=u.pathname.slice(new URL(self.registration.scope).pathname.length)+u.search;
 if(u.pathname.endsWith('/manifest.webmanifest')){e.respondWith((async()=>{try{const v=await fetch(r,{cache:'no-cache'});if(v.ok)return v;}catch(e){}const c=await caches.open(CACHE);return (await c.match(absolute(path)))||(await c.match(absolute('manifest.webmanifest?v=ais13r1')))||Response.error();})());return;}
 if(r.mode==='navigate'){e.respondWith(caches.open(CACHE).then(c=>c.match(absolute('index.html'))).then(v=>v||fetch(r)));return;}
 if(CORE.includes(path))e.respondWith(caches.open(CACHE).then(c=>c.match(absolute(path))).then(v=>v||fetch(r)));
});
