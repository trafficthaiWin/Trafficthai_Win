// 追星頁離線用：先抓網路上最新的，抓不到才用存好的。錄音上線後，把檔名加進 FILES
const BOX='ttfan-1',FILES=['./','../dict/logo.webp','../dict/thai-400.woff2','../dict/thai-600.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(BOX).then(c=>c.addAll(FILES)));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ttfan-')&&x!==BOX).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{if(r.status===200||r.type==='opaque'){const c=r.clone();e.waitUntil(caches.open(BOX).then(b=>b.put(e.request,c)));}return r;})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())));
});
