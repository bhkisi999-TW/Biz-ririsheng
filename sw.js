const prefix='ririsheng-street-',version=prefix+'mobile-20261224a'
const home=new URL('./',self.registration.scope).href
const assets=['art/back.webp','art/body.webp','art/footA.webp','art/footB.webp','art/line.jpg','art/orders.jpg','art/pet.webp','art/result.jpg','art/review-demo.jpg','art/schedule.jpg','art/shop1.webp','art/shop2.webp','art/shop3.webp','art/shop4.webp','art/shop5.webp','art/shop6.webp','art/stock.jpg','art/website.jpg','manifest.webmanifest','icon-16.png?v=02','icon-32.png?v=02','icon-48.png?v=02','icon-180.png?v=02','icon-192.png?v=02','icon-512.png?v=02']
const urls=assets.map(name=>new URL(name,home).href)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll([home,...urls].map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url)
 if(req.method!=='GET'||!req.url.startsWith(home))return
 const entry=req.mode==='navigate'&&['','index.html'].includes(url.pathname.slice(new URL(home).pathname.length))
 if(!entry&&!urls.includes(req.url))return
 event.respondWith((async()=>{
  const cache=await caches.open(version)
  if(entry){
   try{const response=await fetch(req);if(response.ok)return response}catch{}
   return (await cache.match(home))||Response.error()
  }
  return (await cache.match(req))||fetch(req)
 })())
})
