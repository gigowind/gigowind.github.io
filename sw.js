// Service worker mínimo: hace que Android ofrezca «Instalar app». No guarda nada: todo va siempre a la red.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
