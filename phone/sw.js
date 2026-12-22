self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => e.waitUntil(self.registration.showNotification('Message from your PC', {
  body: e.data ? e.data.text() : '',
  requireInteraction: true,
})));
self.addEventListener('notificationclick', e => e.notification.close());
