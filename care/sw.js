/* 알림이 오면 아이콘에 숫자를 띄웁니다. 알림에는 숫자만 있고 이름은 없습니다 */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data.json(); } catch (x) {}
  var jobs = [self.registration.showNotification('수정교구 돌봄', { body: d.t || '오늘 연락드릴 분을 확인해 주세요', icon: 'icon-192.png', tag: 'care' })];
  if (self.navigator.setAppBadge && d.n) jobs.push(self.navigator.setAppBadge(+d.n).catch(function () {}));
  e.waitUntil(Promise.all(jobs));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (w) {
    return w.length && w[0].focus ? w[0].focus() : self.clients.openWindow('./');
  }));
});
