// Service worker du Foirail : affiche les notifications push (le texte est lu sur le serveur à chaque réveil)
var API = 'https://script.google.com/macros/s/AKfycbyUnovzsxP8vO7MEr9QkhxbM7im1sZOOvXL8aqqUv_FygdqLmqS8NpBtmRzKgydfGaFXg/exec';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  e.waitUntil((async function () {
    var titre = 'Le Foirail', msg = 'Nouvelle information dans l’application.';
    try {
      var s = await self.registration.pushManager.getSubscription();
      if (s) {
        var r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: 'pushLire', args: [{ ep: s.endpoint }] }) });
        var j = await r.json();
        if (j && j.ok && j.result && j.result.message) { titre = j.result.titre || titre; msg = j.result.message; }
      }
    } catch (x) {}
    await self.registration.showNotification(titre, { body: msg, icon: 'icone-192.png', badge: 'icone-192.png', data: { url: './' } });
  })());
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (l) {
    for (var i = 0; i < l.length; i++) { if ('focus' in l[i]) return l[i].focus(); }
    return self.clients.openWindow('./');
  }));
});
