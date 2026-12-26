/* Invest Gabon — service worker : ouverture sans réseau.
   Réseau d'abord (4 s max), sinon la copie enregistrée. Supabase n'est jamais mis en cache ici.
   Nouvelle version : changer VERSION ici, dans version.json et dans appli.js (APP_VERSION). */
'use strict';
const VERSION = '4.2.1';
const PREFIXE = 'invest-gabon-';
const CACHE = PREFIXE + VERSION;
const FICHIERS = ['./', './manifest.json', './appli.js', './ouverture.js', './carte.js', './relief.js', './provinces.geojson', './routes.json', './vendor/maplibre-gl.js', './vendor/maplibre-gl.css', './appli.css', './vendor/supabase.js', './vendor/leaflet.js', './vendor/leaflet.css', './icones/icone-192.png', './icones/icone-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => Promise.allSettled(FICHIERS.map((f) =>
      fetch(new Request(f, { cache: 'reload' })).then((r) => { if (r.ok) return c.put(f, r); }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((k) => Promise.all(k.filter((c) => c.startsWith(PREFIXE) && c !== CACHE).map((c) => caches.delete(c))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/version.json')) return;
  e.respondWith(repondre(e, req));
});

async function repondre(e, req) {
  const cache = await caches.open(CACHE);
  const cle = req.mode === 'navigate' ? './' : req;
  const reseau = fetch(req.mode === 'navigate' ? new Request(req.url, { cache: 'no-cache' }) : req).then(async (r) => {
    if (r.ok) await cache.put(cle, r.clone());
    return r;
  });
  e.waitUntil(reseau.catch(() => {}));
  const delai = new Promise((ok) => setTimeout(ok, 4000, null));
  try {
    const r = await Promise.race([reseau, delai]);
    if (r) return r;
  } catch { /* hors ligne */ }
  return (await cache.match(cle, { ignoreSearch: true })) || reseau.catch(() => Response.error());
}
