// Bitácora: guarda la app en el dispositivo para que abra sin internet.
const V='libreta-1.0.0-75508578';
const EXT='libreta-externos';
const CORE=['./','index.html','config.js','terminos.html','recursos/paginas.css','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('libreta-1')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const conTiempo=(p,ms)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error('lento')),ms))]);
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(/(^|\.)google(apis)?\.com$/.test(u.hostname)&&!/^fonts\./.test(u.hostname))return; // Google Drive e inicio de sesión: siempre por internet
  if(u.origin===location.origin){
    // primero internet (así llegan las actualizaciones); sin conexión, lo guardado
    e.respondWith(conTiempo(fetch(r),5000).then(res=>{if(res.ok){const cl=res.clone();caches.open(V).then(c=>c.put(r,cl))}return res})
      .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));
    return}
  if(/^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com)$/.test(u.hostname)){
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cl=res.clone();caches.open(EXT).then(c=>c.put(r,cl));return res})))}
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>cs.length?cs[0].focus():clients.openWindow('./')))});
