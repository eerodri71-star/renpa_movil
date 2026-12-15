const CACHE='renpa-movil-ais20-20261214T145131Z-part4-mpna-filtros2';
const CORE=["js/mpna-core.js?v=14","js/mpna.js?v=20261215-filtros2","css/mpna.css?v=20","data/mpna.json?v=20261214T145131Z","data/mpna-municipios.json?v=20261214T145131Z","index.html","js/punto-original.js?v=20261214T145131Z-part4","css/styles.css?v=ais14r1","js/public.js?v=20261214T145131Z-ui1","js/tutorial.js?v=313","manifest.webmanifest","manifest.webmanifest?v=ais14r1","assets/cabecera.png","icon-180.png","icon-192.png","icon-512.png","miniatura-ais-andalucia-13.png","data/estadisticas.js?v=20261214T145131Z","data/RENPA_datos.js?v=20261214T145131Z","data/RENPA_geo.js?v=20261214T145131Z-part4","data/RENPA_espacios_completos.js?v=20261214T145131Z","config-publicacion.js","correcciones-iniciales.js?v=20261214T145131Z","cargar-correcciones.js?v=20261214T145131Z-ui1","data/punto-indice.json?v=20261214T145131Z-part4","data/RENPA_geo-part-001.js?v=20261214T145131Z-part4","data/RENPA_geo-part-002.js?v=20261214T145131Z-part4","data/RENPA_geo-part-003.js?v=20261214T145131Z-part4","data/RENPA_geo-part-004.js?v=20261214T145131Z-part4","data/RENPA_geo-part-005.js?v=20261214T145131Z-part4","data/punto-original-001.bin?v=20261214T145131Z-part4","data/punto-original-002.bin?v=20261214T145131Z-part4","data/punto-original-003.bin?v=20261214T145131Z-part4","data/punto-original-004.bin?v=20261214T145131Z-part4","data/punto-original-005.bin?v=20261214T145131Z-part4","data/punto-original-006.bin?v=20261214T145131Z-part4"];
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
 if(u.pathname.endsWith('/manifest.webmanifest')){e.respondWith((async()=>{try{const v=await fetch(r,{cache:'no-cache'});if(v.ok)return v;}catch(e){}const c=await caches.open(CACHE);return (await c.match(absolute(path)))||(await c.match(absolute('manifest.webmanifest?v=ais14r1')))||Response.error();})());return;}
 if(r.mode==='navigate'){e.respondWith(caches.open(CACHE).then(c=>c.match(absolute('index.html'))).then(v=>v||fetch(r)));return;}
 if(CORE.includes(path))e.respondWith(caches.open(CACHE).then(c=>c.match(absolute(path))).then(v=>v||fetch(r)));
});
