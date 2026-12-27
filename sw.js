const CACHE='gambit-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','stockfish-19.js','stockfish-19.wasm'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(CACHE);let res;
if(r.mode==='navigate'){try{res=await fetch(r);if(res.ok)c.put('./',res.clone())}catch{res=await c.match('./')}}
else{res=await c.match(r,{ignoreSearch:true});if(!res){res=await fetch(r);if(res.ok)c.put(r,res.clone())}}
const h=new Headers(res.headers);h.set('Cross-Origin-Opener-Policy','same-origin');h.set('Cross-Origin-Embedder-Policy','require-corp');h.set('Cross-Origin-Resource-Policy','same-origin');
return new Response(res.body,{status:res.status,statusText:res.statusText,headers:h})})())});
