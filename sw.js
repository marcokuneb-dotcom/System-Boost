/* Sistema BOOST · Service worker: funciona sin conexión. Sube CACHE en cada cambio de archivos. */
const CACHE='boost-v3';
const FILES=['./','index.html','manifest.json','css/base.css','css/animations.css',
'js/utils.js','js/config.js','js/state.js','js/rules.js','js/anim.js','js/views.js','js/windows.js','js/sync.js','js/app.js',
'assets/logo.svg','assets/icon-192.png','assets/icon-512.png','assets/apple-touch-icon.png','assets/maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
if(u.hostname==='api.github.com')return;
const font=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
if(u.origin!==location.origin&&!font)return;
e.respondWith(caches.match(r,{ignoreSearch:u.origin===location.origin}).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res}).catch(()=>r.mode==='navigate'?caches.match('index.html'):Response.error())))});
