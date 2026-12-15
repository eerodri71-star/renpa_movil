const CACHE='renpa-movil-ais20-20261214T145131Z-part4-mpna-gestos1-updatefix1';
const CORE=["js/mpna-core.js?v=14","js/mpna.js?v=20261215-gestos1","css/mpna.css?v=21","data/mpna.json?v=20261214T145131Z","data/mpna-municipios.json?v=20261214T145131Z","index.html","js/punto-original.js?v=20261214T145131Z-part4","css/styles.css?v=ais14r1","js/public.js?v=20261214T145131Z-ui1","js/tutorial.js?v=313","manifest.webmanifest","manifest.webmanifest?v=ais14r1","assets/cabecera.png","icon-180.png","icon-192.png","icon-512.png","miniatura-ais-andalucia-13.png","data/estadisticas.js?v=20261214T145131Z","data/RENPA_datos.js?v=20261214T145131Z","data/RENPA_geo.js?v=20261214T145131Z-part4","data/RENPA_espacios_completos.js?v=20261214T145131Z","config-publicacion.js","correcciones-iniciales.js?v=20261214T145131Z","cargar-correcciones.js?v=20261214T145131Z-ui1","data/punto-indice.json?v=20261214T145131Z-part4","data/RENPA_geo-part-001.js?v=20261214T145131Z-part4","data/RENPA_geo-part-002.js?v=20261214T145131Z-part4","data/RENPA_geo-part-003.js?v=20261214T145131Z-part4","data/RENPA_geo-part-004.js?v=20261214T145131Z-part4","data/RENPA_geo-part-005.js?v=20261214T145131Z-part4","data/punto-original-001.bin?v=20261214T145131Z-part4","data/punto-original-002.bin?v=20261214T145131Z-part4","data/punto-original-003.bin?v=20261214T145131Z-part4","data/punto-original-004.bin?v=20261214T145131Z-part4","data/punto-original-005.bin?v=20261214T145131Z-part4","data/punto-original-006.bin?v=20261214T145131Z-part4"];
const absolute=p=>new URL(p,self.registration.scope).href;
// Preparar una versión completa, con reintentos y sin tocar la anterior.
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function notify(message){
 try{for(const client of await self.clients.matchAll({type:'window',includeUncontrolled:true}))client.postMessage({kind:'AIS_UPDATE',...message});}catch(_){}
}
async function download(c,path){
 let failure;
 for(let attempt=1;attempt<=3;attempt++){
  const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),45000);
  try{
   const request=new Request(absolute(path),{cache:'reload',signal:controller.signal});
   const response=await fetch(request);
   if(!response.ok)throw Error('HTTP '+response.status);
   if(path!=='index.html' && /text\/html/i.test(response.headers.get('content-type')||''))throw Error('el servidor devolvió HTML en lugar del archivo');
   await c.put(absolute(path),response);return;
  }catch(error){failure=error;if(error.name==='QuotaExceededError')break;}
  finally{clearTimeout(timeout);}
  if(attempt<3)await pause(attempt*700);
 }
 throw Error(path.split('?')[0]+': '+(failure?.name==='QuotaExceededError'?'espacio de almacenamiento insuficiente':(failure?.message||String(failure))));
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 try{
  const c=await caches.open(CACHE);let done=0;
  await notify({phase:'progress',done,total:CORE.length});
  // Limitar las descargas simultáneas evita saturar dispositivos móviles.
  for(let i=0;i<CORE.length;i+=3){
   const results=await Promise.allSettled(CORE.slice(i,i+3).map(async path=>{await download(c,path);await notify({phase:'progress',done:++done,total:CORE.length});}));
   const failed=results.find(r=>r.status==='rejected');if(failed)throw failed.reason;
  }
  for(const path of CORE)if(!await c.match(absolute(path)))throw Error('Falta '+path);
  await self.skipWaiting();
 }catch(error){
  await notify({phase:'error',detail:error.message||String(error)});
  console.error('AIS: no se pudo preparar la actualización',error);
  try{await caches.delete(CACHE);}catch(_){}
  throw error;
 }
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
