const CACHE_NAME = 'editnook-teacher-os-v2.1';
const ASSETS_TO_CACHE = [
  './assets/demo.css?v=2.0',
  './assets/demo-bundle.js?v=2.0',
  './assets/hero-banner.jpg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE).catch(() => {});
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  // Demo HTML requires internet (Offline access is exclusive to Full Etsy Version)
  if (event.request.mode === 'navigate' || reqUrl.pathname.endsWith('/') || reqUrl.pathname.endsWith('index.html')) {
    event.respondWith(
      fetch(event.request).catch(() => new Response(
        '<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline - EditNook Demo</title></head><body style="font-family:sans-serif;background:#090e1a;color:#fff;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:24px;text-align:center;"><div style="max-width:420px;background:#111827;border:1px solid #14b8a6;border-radius:16px;padding:28px;"><h2 style="margin:0 0 10px;color:#5eead4;">Online Demo Preview</h2><p style="color:#cbd5e1;font-size:15px;line-height:1.5;">You are currently offline. Live Demo requires internet and resets automatically on close.<br><br>Want 100% Offline Access forever without Wi-Fi?</p><a href="https://www.etsy.com/listing/4614942647/digital-teacher-planner-app-ultimate" style="display:inline-block;margin-top:12px;background:#10b981;color:#fff;text-decoration:none;font-weight:700;padding:12px 20px;border-radius:999px;">Get Full Offline OS on Etsy &rarr;</a></div></body></html>',
        { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
      ))
    );
    return;
  }

  // Stale-While-Revalidate for fast CSS/JS/images when online
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const fetchPromise = fetch(event.request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return networkResponse;
      }).catch(() => cachedResponse);
      return cachedResponse || fetchPromise;
    })
  );
});
