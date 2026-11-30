// Nave Brasil: service worker mínimo (permite instalar como app; não guarda cache para o site sempre vir atualizado)
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
