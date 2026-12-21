const CACHE_NAME = 'tinyco-pwa-v32';

const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './admin/index.html',
  './article/index.html',
  './product/index.html',
  './shop/index.html',
  './cart/index.html',
  './contact/index.html',
  './sample-page/index.html',
  './best-seller/index.html',
  './keychains/index.html',
  './assets/images/custom-order.jpg',
  './assets/images/diy-showcase.jpg',
  './assets/images/bouquet-warna.jpg',
  './assets/images/charm-inisial.jpg',
  './assets/images/foto-xmas-wreath-bros.jpg',
  './assets/images/foto-xmas-snowflake-keychain.jpg',
  './assets/js/store-db.js',
  './assets/js/admin.js',
  './assets/images/cat-keychain.jpg',
  './assets/images/keychains/01-teddy-bear.webp',
  './assets/images/keychains/02-bunny.webp',
  './assets/images/keychains/03-cat.webp',
  './assets/images/keychains/04-butterfly.webp',
  './assets/images/keychains/05-octopus.webp',
  './assets/images/keychains/06-burgundy-daisy.webp',
  './assets/images/keychains/07-pink-tulip.webp',
  './assets/images/keychains/08-lavender.webp',
  './assets/images/keychains/09-sunflower.webp',
  './assets/images/keychains/10-cherry-blossom.webp',
  './mirror/index.html',
  './bros/index.html',
  './clawclip/index.html',
  './hairclip/index.html',
  './hairband/index.html',
  './bouquet/index.html',
  './assets/css/style.css',
  './assets/js/data.js',
  './assets/js/app.js',
  './assets/images/tinyco-logo.png',
  './assets/images/hero-bg.jpg',
  './assets/images/icon-192.png',
  './assets/images/icon-512.png',
  './assets/images/hero-craft.svg',
  './assets/images/cat-keychain.svg',
  './assets/images/foto-mirror.jpg',
  './assets/images/foto-bros.jpg',
  './assets/images/foto-clawclip.jpg',
  './assets/images/foto-hairclip.jpg',
  './assets/images/foto-hairband.jpg',
  './assets/images/foto-bouquet.jpg',
  './assets/images/foto-xmas-tree.jpg',
  './assets/images/foto-xmas-hairband.jpg',
  './assets/images/foto-xmas-hairclip.jpg',
  './assets/images/custom-sample.svg',
  './assets/images/products/blue-butterfly-claw-clip.jpg',
  './assets/images/products/pink-butterfly-claw-clip.jpg',
  './assets/images/products/sunflower-claw-clip.jpg',
  './assets/images/products/ribbon-bow-claw-clip.jpg',
  './assets/images/products/blue-hydrangea-claw-clip.jpg',
  './assets/images/products/white-lily-claw-clip.jpg',
  './assets/images/products/cherry-blossom-claw-clip.jpg',
  './assets/images/products/burgundy-tulip-claw-clip.jpg',
  './assets/images/products/mint-daisy-claw-clip.jpg',
  './assets/images/products/peach-butterfly-and-flowers-claw-clip.jpg',
  './assets/images/products/daisy-flower-hair-clip.jpg',
  './assets/images/products/blue-butterfly-hair-clip.jpg',
  './assets/images/products/pink-ribbon-bow-hair-clip.jpg',
  './assets/images/products/pink-rose-hair-clip.jpg',
  './assets/images/products/sunflower-hair-clip.jpg',
  './assets/images/products/cherry-blossom-hair-clip.jpg',
  './assets/images/products/lavender-hair-clip.jpg',
  './assets/images/products/heart-hair-clip.jpg',
  './assets/images/products/little-bee-hair-clip.jpg',
  './assets/images/products/pink-tulip-hair-clip.jpg',
  './assets/images/products/bunny-ears-headband.jpg',
  './assets/images/products/daisy-garden-headband.jpg',
  './assets/images/products/butterfly-dream-headband.jpg',
  './assets/images/products/princess-bow-headband.jpg',
  './assets/images/products/sunflower-headband.jpg',
  './assets/images/products/cherry-blossom-headband.jpg',
  './assets/images/products/lavender-dream-headband.jpg',
  './assets/images/products/sweetheart-headband.jpg',
  './assets/images/products/rose-garden-headband.jpg',
  './assets/images/products/blue-hydrangea-headband.jpg',
  './assets/images/products/pink-daisy-mirror.jpg',
  './assets/images/products/blue-butterfly-mirror.jpg',
  './assets/images/products/princess-bow-mirror.jpg',
  './assets/images/products/pink-rose-mirror.jpg',
  './assets/images/products/sunflower-mirror.jpg',
  './assets/images/products/cherry-blossom-mirror.jpg',
  './assets/images/products/lavender-mirror.jpg',
  './assets/images/products/sweetheart-mirror.jpg',
  './assets/images/products/pink-tulip-mirror.jpg',
  './assets/images/products/blue-hydrangea-mirror.jpg',
  './assets/images/products/pink-tulip-bouquet.jpg',
  './assets/images/products/red-rose-bouquet.jpg',
  './assets/images/products/pastel-daisy-bouquet.jpg',
  './assets/images/products/purple-lavender-bouquet.jpg',
  './assets/images/products/pink-cherry-blossom-bouquet.jpg',
  './assets/images/products/sunflower-bouquet.jpg',
  './assets/images/products/white-lily-bouquet.jpg',
  './assets/images/products/blue-hydrangea-bouquet.jpg',
  './assets/images/products/peach-and-cream-rose-bouquet.jpg',
  './assets/images/products/daisy-flower-hijab-bros.jpg',
  './assets/images/products/burgundy-rose-hijab-bros.jpg',
  './assets/images/products/pink-tulip-hijab-bros.jpg',
  './assets/images/products/sunflower-hijab-bros.jpg',
  './assets/images/products/pink-bow-hijab-bros.jpg',
  './assets/images/products/little-bee-hijab-bros.jpg',
  './assets/images/products/blue-dragonfly-hijab-bros.jpg',
  './assets/images/products/sweetheart-hijab-bros.jpg',
  './assets/images/products/cherry-blossom-hijab-bros.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_URLS).catch(() => Promise.resolve());
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) {
        // Stale-while-revalidate for local assets
        fetch(event.request)
          .then((fresh) => {
            if (fresh && fresh.status === 200) {
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, fresh.clone()));
            }
          })
          .catch(() => {});
        return cached;
      }

      return fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => {
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return new Response('Offline', { status: 503, statusText: 'Offline' });
        });
    })
  );
});
