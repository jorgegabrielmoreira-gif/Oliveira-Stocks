// Service worker mínimo: só serve para o browser deixar instalar a app (Chrome, Edge, Brave).
// Não guarda nada em cache: a app instalada usa sempre a versão publicada no GitHub.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
