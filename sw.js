/* NHIF Self Service service worker.
   Precache: every page, stylesheet, script, icon and image in the site.
   Navigations: cache first, network fallback, home page as last resort.
   Google Fonts: cached at runtime so text keeps its typeface offline. */
var VERSION = 'v1';
var PRECACHE = 'nhif-selfservice-precache-' + VERSION;
var RUNTIME = 'nhif-selfservice-runtime-' + VERSION;
var FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

var PRECACHE_URLS = [
  './assets/css/fonts.css',
  './assets/css/products-ant.css',
  './assets/css/styles.css',
  './assets/fonts/exo2-cyrillic-ext.woff2',
  './assets/fonts/exo2-cyrillic.woff2',
  './assets/fonts/exo2-latin-ext.woff2',
  './assets/fonts/exo2-latin.woff2',
  './assets/fonts/exo2-vietnamese.woff2',
  './assets/fonts/jakarta-cyrillic-ext.woff2',
  './assets/fonts/jakarta-latin-ext.woff2',
  './assets/fonts/jakarta-latin.woff2',
  './assets/fonts/jakarta-vietnamese.woff2',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-512.png',
  './assets/images/Curve1.png',
  './assets/images/Curve2.png',
  './assets/images/bg_nhif_logo_black.png',
  './assets/images/doctor.png',
  './assets/images/facebook.png',
  './assets/images/favicon.ico',
  './assets/images/hero-bg-2.png',
  './assets/images/instagram.png',
  './assets/images/mobile_login.png',
  './assets/images/woman_doctor.png',
  './assets/images/xLogo.png',
  './assets/images/youtube.png',
  './assets/js/pwa.js',
  './assets/loginasset/css/login-tailwind.css',
  './assets/loginasset/css/style.css',
  './assets/loginasset/images/Artboard.png',
  './assets/loginasset/images/Ellipse.png',
  './assets/loginasset/images/Rectangle.png',
  './assets/loginasset/images/TextLogin.png',
  './assets/loginasset/images/lock-icon.png',
  './assets/loginasset/images/user-icon.png',
  './assets/loginasset/js/jquery-3.7.1.js',
  './assets/loginasset/js/main.js',
  './assets/templates/KITITA_CHA_FARAJA_AFYA.pdf',
  './facilities.html',
  './feedback.html',
  './index.html',
  './informations.html',
  './login.html',
  './manifest.webmanifest',
  './mobile-app.html',
  './products.html',
  './register.html',
  './services.html',
  './terms.html',
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(PRECACHE).then(function (cache) {
      return cache.addAll(PRECACHE_URLS);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) {
        return k !== PRECACHE && k !== RUNTIME;
      }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);

  // page navigations
  if (req.mode === 'navigate') {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then(function (cached) {
        if (cached) return cached;
        return fetch(req).catch(function () { return caches.match('./index.html'); });
      })
    );
    return;
  }

  // same-origin assets: cache first, then network (and remember what we fetch)
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then(function (cached) {
        if (cached) return cached;
        return fetch(req).then(function (res) {
          if (res && res.ok) {
            var copy = res.clone();
            caches.open(RUNTIME).then(function (c) { c.put(req, copy); });
          }
          return res;
        });
      })
    );
    return;
  }

  // google fonts only: stale-while-revalidate; everything else goes straight to the network
  if (FONT_HOSTS.indexOf(url.hostname) !== -1) {
    event.respondWith(
      caches.match(req).then(function (cached) {
        var network = fetch(req).then(function (res) {
          if (res && (res.ok || res.type === 'opaque')) {
            var copy = res.clone();
            caches.open(RUNTIME).then(function (c) { c.put(req, copy); });
          }
          return res;
        });
        if (cached) { network.catch(function () {}); return cached; }
        return network;
      })
    );
  }
});
