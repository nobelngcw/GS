importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");  // 手機通知（OneSignal）
/* 時光屋家務 service worker（版本 c1f6fb7dc9）
   畫面檔案：先抓網路上最新的，沒網路才用快取；資料 API（Google）不經過這裡。 */
const CACHE = "timehouse-c1f6fb7dc9";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./icon-maskable.png", "./splash-lamp1.png", "./splash-lamp2.png", "./splash-lamp3.png", "./splash-name.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request).then(m => m || caches.match("./index.html"))));
});
