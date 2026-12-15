const CACHE='renpa-movil-ais-2.0.1-20261215-r2';
const CORE=["js/mpna-core.js?v=14","js/mpna-2.0.1.js","css/mpna-2.0.1.css","data/mpna.json?v=20261214T145131Z","data/mpna-municipios.json?v=20261214T145131Z","index.html","js/punto-original.js?v=20261214T145131Z-part4","css/styles.css?v=ais14r1","js/public.js?v=20261214T145131Z-ui1","js/tutorial.js?v=313","manifest.webmanifest","manifest.webmanifest?v=ais14r1","assets/cabecera.png","icon-180.png","icon-192.png","icon-512.png","miniatura-ais-andalucia-13.png","data/estadisticas.js?v=20261214T145131Z","data/RENPA_datos.js?v=20261214T145131Z","data/RENPA_geo.js?v=20261214T145131Z-part4","data/RENPA_espacios_completos.js?v=20261214T145131Z","config-publicacion.js","correcciones-iniciales.js?v=20261214T145131Z","cargar-correcciones.js?v=20261214T145131Z-ui1","data/punto-indice.json?v=20261214T145131Z-part4","data/RENPA_geo-part-001.js?v=20261214T145131Z-part4","data/RENPA_geo-part-002.js?v=20261214T145131Z-part4","data/RENPA_geo-part-003.js?v=20261214T145131Z-part4","data/RENPA_geo-part-004.js?v=20261214T145131Z-part4","data/RENPA_geo-part-005.js?v=20261214T145131Z-part4","data/punto-original-001.bin?v=20261214T145131Z-part4","data/punto-original-002.bin?v=20261214T145131Z-part4","data/punto-original-003.bin?v=20261214T145131Z-part4","data/punto-original-004.bin?v=20261214T145131Z-part4","data/punto-original-005.bin?v=20261214T145131Z-part4","data/punto-original-006.bin?v=20261214T145131Z-part4"];
const REQUIRED={"js/mpna-2.0.1.js": "05216931388a10cb56c16ee25c83e16c011738953e753ff3186e3df68180a9fa", "css/mpna-2.0.1.css": "7b18509d1dd7eef38e73b7e0828b3ace01a72c15048a1a074766ffacf4708998", "index.html": "d00c3d239adae5cbdebdfb700e664ab72d4ac7267993f05820300481c1d43d89"};
const REUSABLE={"data/mpna-municipios.json?v=20261214T145131Z":"b1d5b1a3351ae1f882b6d974b7ce923c0a9f61f88c17df43fb0c19812cc5f2bd","data/estadisticas.js?v=20261214T145131Z":"24d9934a2bcf3080cf32b5e3446f6b770e2636016ea789c47824e4a15b66d8c4","data/RENPA_datos.js?v=20261214T145131Z":"e55414dc1a9114883267b520e9888dde7b9041599bce6cab2790cacfb8db1a12","data/RENPA_geo.js?v=20261214T145131Z-part4":"5c8f1695871b4101835e98c50e32e6467a9d1e55691362891d7705bc6e924c10","data/RENPA_espacios_completos.js?v=20261214T145131Z":"b756885a1a0a3673171e7e0a18ff95782164c6903dc40edb22e8426c75424d48","data/punto-indice.json?v=20261214T145131Z-part4":"ebf8e5031fe8bf64aa42fd8e5faa3697fa9e5dfab5876a3c7a41b1f1917cd74e","data/RENPA_geo-part-001.js?v=20261214T145131Z-part4":"f821be5aab212aa7d18c493002fc9c2c148ff9b9042e21e5abcb04f329b27219","data/RENPA_geo-part-002.js?v=20261214T145131Z-part4":"f46fa901ab82727d7610e83f30c6ef37e052f9853c6521982f6c2492d8257587","data/RENPA_geo-part-003.js?v=20261214T145131Z-part4":"0fb72d3327a2c0a8486eb52982904a942cf0cc93142e68a79675082bac25aca4","data/RENPA_geo-part-004.js?v=20261214T145131Z-part4":"bb22c676339f05f138738753babd8296bf45e325df6928307bd2cd14bf4a4a68","data/RENPA_geo-part-005.js?v=20261214T145131Z-part4":"98015aa9e7107f16ba389bb9f2f08c50bb1facb910ea47fdfc03927943792bb4","data/punto-original-001.bin?v=20261214T145131Z-part4":"d83e107c074a78542fbaea1efe988f2d0cffa945d0ce8df572f200f304ff24ab","data/punto-original-002.bin?v=20261214T145131Z-part4":"4fb442e75f1093f9a8ce416429c0708f2bf91d1b665607df942227add17e2af6","data/punto-original-003.bin?v=20261214T145131Z-part4":"7c2ecb32728e7349c45b42eeda21deac40c8fd47ffe2b88f464b2706ee8ed5b9","data/punto-original-004.bin?v=20261214T145131Z-part4":"287ca1e9e88211597816d4cad6ec58bb19d7399db41830aa3743e4e69eb7bc14","data/punto-original-005.bin?v=20261214T145131Z-part4":"fb8576e999dcb2234b6753217085ffa9d3b44296f41ae5ed8da89ff85b695fbe","data/punto-original-006.bin?v=20261214T145131Z-part4":"71176df73880ed729a62c6a6d77bf4a940ad3ab565bb6d1f83f0a09732747b4b"};
const absolute=p=>new URL(p,self.registration.scope).href;
// Preparar una versión completa, con reintentos y sin tocar la anterior.
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function notify(message){
 try{for(const client of await self.clients.matchAll({type:'window',includeUncontrolled:true}))client.postMessage({kind:'AIS_UPDATE',...message});}catch(_){}
}
async function digest(bytes){
 const value=await crypto.subtle.digest('SHA-256',bytes);
 return Array.from(new Uint8Array(value),b=>b.toString(16).padStart(2,'0')).join('');
}
async function matches(response,path,hash){
 const bytes=await response.clone().arrayBuffer();
 if(await digest(bytes)===hash)return true;
 // A text file can have different line endings after upload, without changing its content.
 if(/\.(js|json|css|html)(?:\?|$)/i.test(path)){
  const text=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(bytes);
  return await digest(new TextEncoder().encode(text.replace(/\r\n/g,'\n')))===hash;
 }
 return false;
}
async function reuseVerified(c,path){
 const expected=REUSABLE[path];if(!expected)return false;
 for(const name of await caches.keys()){
  if(name===CACHE||!name.startsWith('renpa-movil-'))continue;
  try{
   const old=await caches.open(name);
   const keys=await old.keys();
   const target=new URL(absolute(path));
   const candidates=keys.filter(k=>{const u=new URL(k.url);return u.origin===target.origin&&u.pathname===target.pathname;});
   candidates.sort((a,b)=>Number(b.url===target.href)-Number(a.url===target.href));
   for(const key of candidates){
    const response=await old.match(key);
    if(response&&response.ok&&await matches(response,path,expected)){
     await c.put(absolute(path),response);return true;
    }
   }
  }catch(error){if(error.name==='QuotaExceededError')throw error;console.warn('AIS: recurso guardado no reutilizable',path,error);}
 }
 return false;
}
async function download(c,path){
 if(await reuseVerified(c,path))return;
 let failure;
 const target=absolute(path), bare=absolute(path.split('?')[0]);
 const urls=path==='index.html'?[absolute('index.html?ais-release=2.0.1'),target]:[target,...(bare===target?[]:[bare])];
 for(let attempt=1;attempt<=3;attempt++){
  for(const url of urls){
   const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),45000);
   try{
    const response=await fetch(new Request(url,{cache:'reload',signal:controller.signal}));
    if(!response.ok)throw Error('HTTP '+response.status);
    if(path!=='index.html' && /text\/html/i.test(response.headers.get('content-type')||''))throw Error('el servidor devolvió HTML en lugar del archivo');
    const expected=REQUIRED[path]||REUSABLE[path];
    if(expected&&!(await matches(response,path,expected)))throw Error('el archivo no corresponde a esta edición');
    await c.put(target,response);return;
   }catch(error){failure=error;if(error.name==='QuotaExceededError')throw error;}
   finally{clearTimeout(timeout);}
  }
  if(attempt<3)await pause(attempt*700);
 }
 throw Error(path.split('?')[0]+': '+(failure?.message||String(failure))+' (sin copia compatible disponible)');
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
