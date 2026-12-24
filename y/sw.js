// Only keep the /y/ player shell. The player saves and validates its own
// film assets. No other page or request on this site is intercepted.
const name9='snow-model-y-8c3d1ee2cc7c',scope9=self.registration.scope
self.addEventListener('install', e=>e.waitUntil((async()=>{
 const r=await fetch(scope9,{cache:'reload'})
 if(!r.ok||!(await r.clone().text()).includes(name9))throw Error('Release incomplete')
 await (await caches.open(name9)).put(scope9,r)
 await self.skipWaiting()
})()))
self.addEventListener('activate', e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.mode!=='navigate'||e.request.method!=='GET')return
 const u=new URL(e.request.url)
 u.search='';u.hash=''
 if(u.href!==scope9&&u.href!==scope9+'index.html')return
 e.respondWith((async()=>await (await caches.open(name9)).match(scope9)||fetch(e.request))())
})
