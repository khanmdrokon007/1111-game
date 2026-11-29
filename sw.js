// offline support: cache the game files, then fonts as they load
const CACHE="1111-v40";
const FILES=["./","./index.html","./three.min.js","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./fonts.css","./fonts/dotgothic16-latin-400-normal.woff2","./fonts/hind-siliguri-bengali-500-normal.woff2","./fonts/hind-siliguri-bengali-700-normal.woff2","./fonts/hind-siliguri-latin-500-normal.woff2","./fonts/hind-siliguri-latin-700-normal.woff2","./fonts/m-plus-rounded-1c-latin-500-normal.woff2","./fonts/m-plus-rounded-1c-latin-800-normal.woff2","./fonts/noto-sans-bengali-bengali-500-normal.woff2","./fonts/noto-sans-bengali-bengali-700-normal.woff2","./fonts/noto-sans-bengali-bengali-800-normal.woff2"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!=="1111-voice").map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||e.request.url.includes("api.elevenlabs.io"))return;
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{
    if(res&&(res.ok||res.type==="opaque")){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}
    return res}).catch(()=>caches.match("./index.html"))));
});
