// Ține aplicația în telefon, ca să meargă și fără internet.
const C='sala-3',F=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "fonts/fonts.css", "fonts/f1.woff2", "fonts/f2.woff2", "fonts/f3.woff2", "fonts/f4.woff2", "fonts/f5.woff2", "fonts/f6.woff2", "fonts/f7.woff2", "fonts/f8.woff2", "fonts/f9.woff2", "fonts/f10.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
// La o versiune nouă se șterge memoria veche și se reîncarcă aplicația deschisă.
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const old=(await caches.keys()).filter(x=>x.startsWith('sala-')&&x!==C);
  await Promise.all(old.map(x=>caches.delete(x)));await self.clients.claim();
  if(old.length)for(const w of await self.clients.matchAll({type:'window'}))w.navigate(w.url).catch(()=>{});
})()));
// Pagina vine de pe net, dacă răspunde repede. Altfel, din telefon.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith((async()=>{
    const c=await caches.open(C),nav=e.request.mode==='navigate',key=nav?'./':e.request,old=await c.match(key);
    if(old&&!nav)return old;
    const net=fetch(nav?new Request(e.request.url,{cache:'no-cache'}):e.request).then(r=>{if(r.ok)c.put(key,r.clone());return r});
    if(!old)return net;
    e.waitUntil(net.catch(()=>{}));
    return Promise.race([net.then(r=>r.ok?r:old).catch(()=>old),new Promise(ok=>setTimeout(()=>ok(old),2500))]);
  })());
});
