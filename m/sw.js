// Cache only this player. The page validates and stores its own media bytes.
const name9='snow-screen-m-d81c47aafcbd',scope9=self.registration.scope
self.addEventListener('install', e=>e.waitUntil((async()=>{
 const r=await fetch(scope9,{cache:'reload'})
 if(!r.ok||!(await r.clone().text()).includes(name9))throw Error('Release incomplete')
 await (await caches.open(name9)).put(scope9,r)
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.mode!=='navigate'||e.request.method!=='GET')return
 const u=new URL(e.request.url)
 u.search='';u.hash=''
 if(![scope9,scope9+'index.html',scope9+'play.html'].includes(u.href))return
 e.respondWith((async()=>await (await caches.open(name9)).match(scope9)||fetch(e.request))())
})
