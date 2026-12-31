const C='eddiefitzherbert-v1';const A=["./index.html", "./manifest.webmanifest", "assets/exit143-back.jpg", "assets/exit143.jpg", "assets/hero.jpg", "assets/mj-anyway-back.webp", "assets/mj-anyway.webp", "assets/npc.png", "assets/roommate-room.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
