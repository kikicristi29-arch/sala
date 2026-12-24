// Ține aplicația în telefon, ca să meargă și fără internet.
const C='sala-2',F=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "fonts/fonts.css", "fonts/f1.woff2", "fonts/f2.woff2", "fonts/f3.woff2", "fonts/f4.woff2", "fonts/f5.woff2", "fonts/f6.woff2", "fonts/f7.woff2", "fonts/f8.woff2", "fonts/f9.woff2", "fonts/f10.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('sala-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(C),key=e.request.mode==='navigate'?'./':e.request,old=await c.match(key);
    const net=fetch(e.request).then(r=>{if(r.ok)c.put(key,r.clone());return r});
    if(old){e.waitUntil(net.catch(()=>{}));return old}return net})());
});
