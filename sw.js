// L'ancienne adresse a déménagé sur unydex.app (07/12/2026) : le service worker se retire, sans rien recharger.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.registration.unregister()));
