'use strict';
/* Invest Gabon — cartes nettes (MapLibre). Satellite Esri + tracé vectoriel OpenStreetMap servi par OpenFreeMap. */
const Cartes = (() => {
  const COUL = { 1: '#E0483E', 2: '#F39A1F', 3: '#22B567' };
  /* Catégories d'adresses : couleur et dessin (24 × 24) */
  const CATS = {
    commerce: ['#C2410C', 'M5 9h14l-1 11H6zM9 9V7a3 3 0 0 1 6 0v2'], resto: ['#B4236A', 'M8 4v7m-2-7v4a2 2 0 0 0 4 0V4M8 11v9M16 4c-2 2-2 7 0 9v7'], ecole: ['#1D4ED8', 'M3 10l9-5 9 5-9 5zM7 12.500V17c3 2.500 7 2.500 10 0v-4.500'],
    sante: ['#C81E1E', 'M12 5v14M5 12h14'], banque: ['#0F766E', 'M4 10h16L12 4zM6 10v8m4-8v8m4-8v8m4-8v8M4 20h16'], hotel: ['#6D28D9', 'M4 6v13M4 16h16v3M20 16v-3a3 3 0 0 0-3-3h-6v6M7.500 12h.01'], auto: ['#374151', 'M4 16v-4l2-5h12l2 5v4zM4 12h16M7 16v2.500m10-2.500v2.500']
  };
  function icone([coul, d]) {
    const cv = document.createElement('canvas'); cv.width = cv.height = 72; const g = cv.getContext('2d');
    g.beginPath(); g.arc(36, 36, 32, 0, 7); g.fillStyle = coul; g.fill(); g.lineWidth = 6; g.strokeStyle = '#fff'; g.stroke();
    g.translate(15, 15); g.scale(1.75, 1.75); g.lineWidth = 2.1; g.lineCap = g.lineJoin = 'round'; g.stroke(new Path2D(d));
    return cv.getContext('2d').getImageData(0, 0, 72, 72);
  }
  const MOUV = matchMedia('(prefers-reduced-motion: reduce)');
  let pret = null;
  const webgl = () => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } };
  /* La bibliothèque (800 Ko) n'est chargée qu'à la première carte */
  function charger() {
    if (!webgl()) return Promise.reject(new Error('webgl'));
    return pret ||= new Promise((ok, ko) => {
      const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'vendor/maplibre-gl.css'; document.head.appendChild(l);
      const s = document.createElement('script'); s.src = 'vendor/maplibre-gl.js'; s.onload = () => { maplibregl.addProtocol('igsat', imageSat); ok(); }; s.onerror = () => { pret = null; s.remove(); ko(new Error('RESEAU')); }; document.head.appendChild(s);
    });
  }

  /* ---- Images satellite : les photos d'origine sont sombres et ternes au-dessus de la forêt.
     Chaque image est éclaircie, ravivée et rendue plus nette avant l'affichage. ---- */
  const SAT = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/';
  const TABLE = Uint8ClampedArray.from({ length: 256 }, (_, i) => 255 * Math.min(1, Math.max(0, (i - 26) / 200)) ** .74);
  const reseau = () => { const r = navigator.connection || {}; return !r.saveData && (!r.effectiveType || r.effectiveType === '4g'); };
  function eclaircir(img) {
    const d = img.data, W = img.width, H = img.height, o = new Uint8ClampedArray(d), v = new Uint8ClampedArray(3), L = W * 4;
    for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i += 4) {
      const bord = !x || !y || x === W - 1 || y === H - 1;
      for (let k = 0; k < 3; k++) { const j = i + k; v[k] = bord ? o[j] : o[j] + .22 * (4 * o[j] - o[j - 4] - o[j + 4] - o[j - L] - o[j + L]); }
      const r = TABLE[v[0]], g = TABLE[v[1]], b = TABLE[v[2]], l = .299 * r + .587 * g + .114 * b;
      d[i] = l + (r - l) * 1.35; d[i + 1] = l + (g - l) * 1.35; d[i + 2] = l + (b - l) * 1.35;
    }
    return img;
  }
  async function imageSat(p, arret) {
    const [z, x, y] = p.url.split('://')[1].split('/');
    // blankTile=false : sans photo à ce niveau, le serveur le dit, et la carte agrandit la photo précédente au lieu d'afficher un carré gris
    const r = await fetch(`${SAT}${z}/${y}/${x}?blankTile=false`, { signal: arret.signal });
    if (!r.ok) throw new Error('image ' + r.status);
    const brut = await r.arrayBuffer();
    try {
      const im = await createImageBitmap(new Blob([brut])), cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height;
      const g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0); im.close();
      return { data: await createImageBitmap(eclaircir(g.getImageData(0, 0, cv.width, cv.height))) };
    } catch { return { data: brut }; }
  }

  /* ---- Style : deux fonds (plan, satellite) qui partagent les mêmes données ---- */
  const taille = (...z) => ['interpolate', ['exponential', 1.5], ['zoom'], ...z];
  const NOM = ['coalesce', ['get', 'name:fr'], ['get', 'name:latin'], ['get', 'name']];
  function style(sat) {
    const L = [], v = f => ({ visibility: f === sat ? 'visible' : 'none' });
    const c = (id, type, sl, paint, o = {}) => L.push({ id, type, ...(sl ? { source: 'osm', 'source-layer': sl } : {}), ...o, layout: { ...(o.layout || {}) }, paint });
    const cl = (...x) => ['match', ['get', 'class'], x, true, false];
    // Plan
    const P = { layout: v(false) };
    c('p-fond', 'background', null, { 'background-color': '#F4F1E8' }, P);
    c('p-couvert', 'fill', 'landcover', { 'fill-color': ['match', ['get', 'class'], 'wood', '#CFE3C3', 'grass', '#E0EBCB', 'wetland', '#CFE5DB', 'sand', '#F2E6C4', '#E4EBD5'], 'fill-opacity': .8 }, P);
    c('p-parc', 'fill', 'park', { 'fill-color': '#B9D9AC', 'fill-opacity': .45 }, P);
    c('p-usage', 'fill', 'landuse', { 'fill-color': ['match', ['get', 'class'], 'residential', '#ECE6DA', ['industrial', 'quarry'], '#E2DCE4', ['commercial', 'retail'], '#F6DFD3', ['school', 'university', 'college'], '#F5EDC8', 'hospital', '#F8DDDD', '#ECE8DD'], 'fill-opacity': .85 }, P);
    c('p-eau', 'fill', 'water', { 'fill-color': '#9CCBE8' }, P);
    c('p-riviere', 'line', 'waterway', { 'line-color': '#86BCE0', 'line-width': taille(7, .6, 12, 1.6, 17, 6) }, P);
    c('p-piste-avion', 'line', 'aeroway', { 'line-color': '#C9C6D4', 'line-width': taille(10, 1, 14, 8, 17, 40) }, { ...P, filter: ['==', ['geometry-type'], 'LineString'] });
    c('p-bati', 'fill', 'building', { 'fill-color': '#D9D0C1', 'fill-outline-color': '#BFB4A2', 'fill-opacity': ['interpolate', ['linear'], ['zoom'], 13.5, 0, 14.5, 1] }, { ...P, minzoom: 13.5 });
    // Satellite
    c('s-fond', 'background', null, { 'background-color': '#C9CDB4' }, { layout: v(true) });
    // Une image d'ensemble, légère, s'affiche d'abord ; le détail vient par-dessus
    for (const [id, source] of [['s-loin', 'esri-loin'], ['s-image', 'esri']]) L.push({ id, type: 'raster', source, layout: v(true), paint: { 'raster-fade-duration': 150 } });
    // Routes, avec un contour pour rester lisibles sur les deux fonds
    for (const s of [false, true]) {
      const n = s ? 's' : 'p', o = f => ({ filter: f, layout: { ...v(s), 'line-cap': 'round', 'line-join': 'round' } }), op = s ? .85 : 1;
      const petites = cl('minor', 'service', 'track', 'path'), moy = cl('secondary', 'tertiary'), gr = cl('motorway', 'trunk', 'primary');
      c(n + '-r1c', 'line', 'transportation', { 'line-color': s ? '#0B1510' : '#CFC7B8', 'line-opacity': s ? .45 : 1, 'line-width': taille(12, 1, 15, 5, 18, 17) }, { ...o(petites), minzoom: 12 });
      c(n + '-r1', 'line', 'transportation', { 'line-color': '#FFFFFF', 'line-opacity': s ? .7 : 1, 'line-width': taille(12, .5, 15, 3.2, 18, s ? 8 : 14) }, { ...o(petites), minzoom: 12 });
      c(n + '-r2c', 'line', 'transportation', { 'line-color': s ? '#0B1510' : '#C6A968', 'line-opacity': s ? .5 : 1, 'line-width': taille(7, 1.4, 12, 4, 15, 9, 18, 24) }, { ...o(moy), minzoom: 7 });
      c(n + '-r2', 'line', 'transportation', { 'line-color': '#FFF1B8', 'line-opacity': op, 'line-width': taille(7, .7, 12, 2.4, 15, 6.5, 18, s ? 12 : 20) }, { ...o(moy), minzoom: 7 });
      c(n + '-r3c', 'line', 'transportation', { 'line-color': s ? '#0B1510' : '#B9812B', 'line-opacity': s ? .6 : 1, 'line-width': taille(5, 1.6, 9, 3.6, 13, 7, 18, 30) }, o(gr));
      c(n + '-r3', 'line', 'transportation', { 'line-color': '#FFC753', 'line-opacity': op, 'line-width': taille(5, .8, 9, 2.2, 13, 4.8, 18, s ? 15 : 25) }, o(gr));
      c(n + '-rail', 'line', 'transportation', { 'line-color': s ? '#FFFFFF' : '#6B6875', 'line-width': 1.6, 'line-dasharray': [3, 2] }, { filter: cl('rail'), layout: v(s), minzoom: 8 });
      c(n + '-front', 'line', 'boundary', { 'line-color': s ? '#FFFFFF' : '#5E5A6B', 'line-width': ['match', ['get', 'admin_level'], 2, 2, 1], 'line-dasharray': [4, 2], 'line-opacity': .8 }, { filter: ['all', ['<=', ['get', 'admin_level'], 4], ['!=', ['get', 'maritime'], 1]], layout: v(s) });
      // Noms
      const enc = s ? { 'text-color': '#FFFFFF', 'text-halo-color': 'rgba(4,14,9,.95)', 'text-halo-width': 2.2 } : { 'text-color': '#25302A', 'text-halo-color': 'rgba(255,255,255,.95)', 'text-halo-width': 1.8 };
      const tx = (size, font, plus) => ({ ...v(s), 'text-field': NOM, 'text-size': size, 'text-font': ['Noto Sans ' + font], 'text-max-width': 8, ...plus });
      c(n + '-nr', 'symbol', 'transportation_name', enc, { minzoom: 13, layout: tx(['interpolate', ['linear'], ['zoom'], 13, 13, 18, 16.5], 'Regular', { 'symbol-placement': 'line', 'text-max-angle': 35 }) });
      c(n + '-ne', 'symbol', 'water_name', s ? { ...enc, 'text-color': '#BFE4FF' } : { ...enc, 'text-color': '#2B6A97' }, { minzoom: 8, layout: tx(14, 'Italic') });
      c(n + '-np', 'symbol', 'poi', enc, { minzoom: 15, filter: ['<=', ['get', 'rank'], s ? 12 : 25], layout: tx(13.5, 'Regular', { 'text-padding': 8 }) });
      c(n + '-nq', 'symbol', 'place', enc, { minzoom: 11, filter: cl('suburb', 'quarter', 'neighbourhood', 'hamlet', 'isolated_dwelling'), layout: tx(['interpolate', ['linear'], ['zoom'], 11, 13.5, 16, 17.5], 'Bold', { 'text-padding': 6 }) });
      c(n + '-nv', 'symbol', 'place', enc, { minzoom: 7.5, filter: cl('city', 'town', 'village'), layout: tx(['interpolate', ['linear'], ['zoom'], 7, ['match', ['get', 'class'], 'city', 17, 'town', 15, 13.5], 14, ['match', ['get', 'class'], 'city', 22, 'town', 19, 16]], 'Bold', { 'symbol-sort-key': ['get', 'rank'], 'text-variable-anchor': ['top', 'bottom', 'left', 'right'], 'text-radial-offset': .7 }) });
    }
    return {
      version: 8, glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
      sources: {
        osm: { type: 'vector', url: 'https://tiles.openfreemap.org/planet', attribution: '© OpenStreetMap · OpenFreeMap' },
        // tuiles demandées au double de leur taille d'affichage : image nette sur les écrans de téléphone (taille normale si le réseau est lent)
        esri: { type: 'raster', tiles: ['igsat://{z}/{x}/{y}'], tileSize: reseau() ? 128 : 256, maxzoom: 18, attribution: '© Esri, Maxar' },
        'esri-loin': { type: 'raster', tiles: ['igsat://{z}/{x}/{y}'], tileSize: 512, maxzoom: 15 }
      }, layers: L
    };
  }
  function basculer(c, sat) { for (const l of c.getStyle().layers) if (/^[ps]-/.test(l.id)) c.setLayoutProperty(l.id, 'visibility', (l.id[0] === 's') === sat ? 'visible' : 'none'); }

  /* ---- Relief 3D : altitudes Terrain Tiles (AWS Open Data), ciel, bâtiments en volume ---- */
  const choix3D = { lire() { try { return localStorage.getItem('ig3-3d'); } catch { return null; } }, garder(v) { try { localStorage.setItem('ig3-3d', v ? '1' : '0'); } catch { /* stockage indisponible */ } } };
  // Téléphone modeste, réseau lent ou économie de données : on reste en 2D, le bouton 3D reste disponible
  const capable = () => { const r = navigator.connection || {}; return !(navigator.deviceMemory <= 2) && !(navigator.hardwareConcurrency <= 2) && !r.saveData && (!r.effectiveType || r.effectiveType === '4g'); };
  const auto3D = () => { const v = choix3D.lire(); return v === '1' || (v !== '0' && capable() && !MOUV.matches); };
  // De loin, le relief du Gabon serait invisible : il est amplifié, puis se rapproche du réel en zoomant
  const ampleur = z => Math.max(1.5, Math.min(14, 14 * 2 ** (-(z - 5) * .55)));
  function relief(c, oui) {
    if (oui === !!c.trois) return;
    c.trois = oui;
    if (oui) {
      const dem = { type: 'raster-dem', encoding: 'terrarium', tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'], tileSize: 256, maxzoom: 12, attribution: 'Relief : Mapzen, USGS, NOAA' };
      if (!c.getSource('dem')) { c.addSource('dem', dem); c.addSource('dem-ombre', dem); }
      const sat = c.getLayoutProperty('s-image', 'visibility') === 'visible', haut = ['max', ['coalesce', ['get', 'render_height'], 5], 3];
      for (const [f, coul, op] of [['p', '#D3C6B0', .92], ['s', '#E9E2D2', .8]]) c.addLayer({ id: f + '-volume', type: 'fill-extrusion', source: 'osm', 'source-layer': 'building', minzoom: 14, layout: { visibility: (f === 's') === sat ? 'visible' : 'none' }, paint: { 'fill-extrusion-color': coul, 'fill-extrusion-height': haut, 'fill-extrusion-opacity': op, 'fill-extrusion-vertical-gradient': true } }, f + '-nr');
      c.addLayer({ id: 'p-ombre', type: 'hillshade', source: 'dem-ombre', layout: { visibility: sat ? 'none' : 'visible' }, paint: { 'hillshade-exaggeration': .45, 'hillshade-shadow-color': '#3A5141', 'hillshade-highlight-color': '#FFFDF2' } }, 'p-eau');
      c.setTerrain({ source: 'dem', exaggeration: ampleur(c.getZoom()) });
      c.setSky({ 'sky-color': '#3F8FD2', 'horizon-color': '#F6E3B8', 'fog-color': '#DCE9E4', 'sky-horizon-blend': .6, 'horizon-fog-blend': .4, 'fog-ground-blend': .85, 'atmosphere-blend': 0 });
      c.dragRotate.enable(); c.touchZoomRotate.enableRotation();
    } else {
      c.setTerrain(null); for (const l of ['p-volume', 's-volume', 'p-ombre']) if (c.getLayer(l)) c.removeLayer(l);
      c.dragRotate.disable(); c.touchZoomRotate.disableRotation();
    }
    if (c.boutons3D) c.boutons3D.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', (b.dataset.d === '3') === oui));
  }
  const finMouvement = c => new Promise(ok => c.once('moveend', ok));
  /* Rotation lente autour du lieu : 24 s, arrêtée au premier toucher */
  function orbite(c) {
    if (MOUV.matches || c.libre || !c.trois) return;
    const t0 = performance.now(), b0 = c.getBearing(), p0 = c.getPitch();
    const pas = h => { if (c.libre || !c.trois || c.fini || document.hidden) return; const u = Math.min(1, (h - t0) / 24000); const s = (1 - Math.cos(Math.PI * u)) / 2; c.jumpTo({ bearing: b0 + 50 * s, pitch: p0 + (56 - p0) * Math.min(1, s * 2.5) }); if (u < 1) c.image3D = requestAnimationFrame(pas); };
    c.image3D = requestAnimationFrame(pas);
  }

  /* ---- La carte s'agrandit : elle grandit depuis sa place jusqu'à remplir l'écran, puis y revient ---- */
  const LENT = 'cubic-bezier(.62,0,.16,1)';
  const AGR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>', RED = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>';
  function agrandissable(c, boite, tx) {
    let place = null; const z = document.createElement('div'); z.className = 'maplibregl-ctrl maplibregl-ctrl-group agr'; z.innerHTML = `<button type="button">${AGR}</button>`; const b = z.firstChild;
    const nommer = () => { b.innerHTML = c.grande ? RED : AGR; b.title = c.grande ? tx.quitter : tx.plein; b.setAttribute('aria-label', b.title); }; nommer();
    const coins = q => `inset(${Math.max(0, q.top)}px ${Math.max(0, innerWidth - q.right)}px ${Math.max(0, innerHeight - q.bottom)}px ${Math.max(0, q.left)}px round 14px)`, tout = 'inset(0px 0px 0px 0px round 0px)';
    const mouvoir = (de, a, ms) => MOUV.matches ? Promise.resolve() : boite.animate([{ clipPath: de }, { clipPath: a }], { duration: ms, easing: LENT, fill: 'forwards' });
    const decaler = (x, y) => { try { c.panBy([x, y], { duration: 0 }); } catch { /* la carte n'est pas prête */ } };
    c.grande = false; c.fiche = html => { let i = boite.querySelector('.carte-info'); if (!html) { if (i) i.remove(); return; } if (!i) { i = document.createElement('div'); i.className = 'carte-info'; i.setAttribute('aria-live', 'polite'); boite.append(i); } i.innerHTML = html; if (!MOUV.matches) i.animate([{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 1100, delay: 500, easing: 'cubic-bezier(.16,.75,.24,1)', fill: 'backwards' }); };
    c.agrandir = () => {
      if (c.grande) return; c.grande = true; const q = boite.getBoundingClientRect(); c.avant = { center: c.getCenter(), zoom: c.getZoom(), pitch: c.getPitch(), bearing: c.getBearing() };
      place = document.createElement('div'); place.style.height = q.height + 'px'; place.className = 'carte-place'; boite.before(place);
      boite.classList.add('carte-grande'); document.documentElement.classList.add('carte-ouverte'); c.resize(); c.cooperativeGestures.disable();
      decaler(innerWidth / 2 - (q.left + q.right) / 2, innerHeight / 2 - (q.top + q.bottom) / 2); nommer();
      history.pushState({ carte: 1 }, ''); const a = mouvoir(coins(q), tout, 1100); if (a.finished) a.finished.then(() => a.cancel(), () => {});
    };
    c.reduire = async parRetour => {
      if (!c.grande) return; c.grande = false; if (!parRetour && history.state && history.state.carte) history.back();
      c.fiche(''); c.stop(); const q = place.getBoundingClientRect(), a = mouvoir(tout, coins(q), 850); if (a.finished) await a.finished.catch(() => {});
      ranger(); if (c.fini) return; c.resize(); decaler((q.left + q.right) / 2 - innerWidth / 2, (q.top + q.bottom) / 2 - innerHeight / 2); c.cooperativeGestures.enable(); nommer(); if (a.cancel) a.cancel(); if (c.apresReduire) c.apresReduire(); else if (c.vol) { c.vol = null; c.libre = true; c.easeTo({ ...c.avant, duration: MOUV.matches ? 0 : 2200, essential: true }); }
    };
    const ranger = () => { boite.classList.remove('carte-grande'); document.documentElement.classList.remove('carte-ouverte'); if (place) place.remove(); place = null; };
    b.onclick = () => c.grande ? c.reduire() : c.agrandir();
    const retour = () => c.reduire(true), touche = e => { if (e.key === 'Escape' && c.grande) c.reduire(); };
    addEventListener('popstate', retour); addEventListener('keydown', touche);
    c.once('remove', () => { removeEventListener('popstate', retour); removeEventListener('keydown', touche); c.grande = false; ranger(); });
    /** Agrandit la carte puis descend doucement sur un point. */
    c.voir = async (p, zoom) => {
      c.libre = true; cancelAnimationFrame(c.image3D); c.agrandir(); const trois = auto3D(); if (trois && !c.trois) { await c.stylePret; relief(c, true); }
      const but = { center: p, zoom, pitch: trois ? 56 : 40, bearing: trois ? 24 : 0 }, moi = c.vol = {};
      if (MOUV.matches) return c.jumpTo(but);
      c.flyTo({ ...but, duration: Math.min(5200, 2600 + Math.abs(zoom - c.getZoom()) * 320), curve: 1.3, essential: true }); await finMouvement(c);
      if (c.vol === moi && c.trois && !c.isMoving()) { c.libre = false; orbite(c); }
    };
    return { onAdd: () => z, onRemove: () => z.remove() };
  }
  /** Le point où se trouve la personne : le toucher agrandit la carte jusqu'à elle. */
  function pointMoi(c, moi, texte, suite) {
    const e = document.createElement('button'); e.type = 'button'; e.className = 'point-moi'; e.setAttribute('aria-label', texte); e.innerHTML = '<i aria-hidden="true"></i>';
    e.onclick = v => { v.stopPropagation(); c.voir([moi.lon, moi.lat], 16.4); if (suite) suite(); };
    return new maplibregl.Marker({ element: e }).setLngLat([moi.lon, moi.lat]).addTo(c);
  }

  function creer(boite, o, tx) {
    boite.innerHTML = '';
    const c = new maplibregl.Map({
      container: boite, style: style(o.sat), center: o.centre, zoom: o.zoom, minZoom: 4.2, maxZoom: 19, maxPitch: 80, attributionControl: false, cooperativeGestures: true, dragRotate: false, pitchWithRotate: false, fadeDuration: 150,
      locale: { 'CooperativeGesturesHandler.MobileHelpText': tx.deuxDoigts, 'CooperativeGesturesHandler.WindowsHelpText': tx.ctrl, 'CooperativeGesturesHandler.MacHelpText': tx.ctrl, 'NavigationControl.ZoomIn': tx.plus, 'NavigationControl.ZoomOut': tx.moins, 'Popup.Close': tx.fermer }
    });
    c.stylePret = new Promise(ok => c.once('style.load', ok));
    c.touchZoomRotate.disableRotation();
    c.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-left');
    // Les crédits restent accessibles par le bouton « i », repliés après quelques secondes
    setTimeout(() => { const a = boite.querySelector('.maplibregl-ctrl-attrib'); if (a) { a.classList.remove('maplibregl-compact-show'); a.removeAttribute('open'); } }, 7000);
    c.addControl(agrandissable(c, boite, tx), 'top-right');
    c.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
    c.on('zoom', () => { if (c.trois && c.terrain) c.terrain.exaggeration = ampleur(c.getZoom()); });
    for (const n of ['pointerdown', 'wheel', 'touchstart']) c.getCanvasContainer().addEventListener(n, () => { c.libre = true; }, { passive: true });
    c.once('remove', () => { c.fini = true; cancelAnimationFrame(c.image3D); });
    if (o.nu) return c;
    // Bouton Plan / Satellite
    const z = document.createElement('div'); z.className = 'maplibregl-ctrl fonds';
    z.innerHTML = [[0, tx.plan], [1, tx.sat]].map(([s, n]) => `<button type="button" data-s="${s}" aria-pressed="${!!s === o.sat}">${n}</button>`).join('');
    z.onclick = e => { const b = e.target.closest('button'); if (!b) return; basculer(c, b.dataset.s === '1'); z.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
    c.addControl({ onAdd: () => z, onRemove: () => z.remove() }, 'top-left');
    // Bouton 2D / 3D
    const q = c.boutons3D = document.createElement('div'); q.className = 'maplibregl-ctrl fonds'; q.setAttribute('role', 'group'); q.setAttribute('aria-label', tx.vue3d);
    q.innerHTML = '<button type="button" data-d="2" aria-pressed="true">2D</button><button type="button" data-d="3" aria-pressed="false">3D</button>';
    q.onclick = async e => {
      const b = e.target.closest('button'); if (!b) return; const oui = b.dataset.d === '3'; if (oui === !!c.trois) return;
      choix3D.garder(oui); await c.stylePret; c.libre = true; relief(c, oui); c.easeTo({ pitch: oui ? o.pente : 0, bearing: oui ? -18 : 0, duration: MOUV.matches ? 0 : 1100 });
    };
    c.addControl({ onAdd: () => q, onRemove: () => q.remove() }, o.bas ? 'bottom-right' : 'top-left');
    return c;
  }
  const repere = (cls, titre) => { const e = document.createElement('div'); e.className = cls; e.title = titre; e.setAttribute('aria-label', titre); return e; };
  const charge = c => c.stylePret;

  /* ---- Fiche : un lieu et l'itinéraire ---- */
  async function fiche(boite, f, moi, tx) {
    await charger(); if (!boite.isConnected) return null;
    const zoom = f.type === 'ville' ? 13 : 15, trois = auto3D(), but = { center: [f.lon, f.lat], zoom: zoom - .3, pitch: 52, bearing: -22 };
    const c = creer(boite, { sat: true, pente: 52, centre: [f.lon, f.lat], zoom: trois && !MOUV.matches ? 8.2 : zoom }, tx);
    if (trois) { await charge(c); if (!boite.isConnected) return { remove: () => c.remove(), ligne() {} }; relief(c, true); }
    // La carte s'ouvre en cercle depuis le lieu, une fois ses images arrivées (2,5 s au plus)
    boite.classList.add('attend');
    const visible = new Promise(ok => { c.once('load', ok); setTimeout(ok, 2500); }).then(() => boite.classList.replace('attend', 'prete'));
    let image = 0, voulus = null;
    // Survol : la caméra part de la région et se pose sur le lieu. Si le téléphone peine, retour en 2D.
    const vol = visible.then(async () => {
      if (!trois || !boite.isConnected || c.libre) return;
      if (MOUV.matches) { c.jumpTo(but); return; }
      let images = 0; const compter = () => { images++; }, t0 = performance.now(); c.on('render', compter);
      c.flyTo({ ...but, duration: 3600, curve: 1.3, essential: true }); await finMouvement(c); c.off('render', compter);
      if (choix3D.lire() !== '1' && !c.libre && !document.hidden && images / ((performance.now() - t0) / 1000) < 10) { relief(c, false); c.jumpTo({ center: but.center, zoom, pitch: 0, bearing: 0 }); }
    });
    const la = repere('point-lieu', f.nom); la.setAttribute('role', 'button'); la.tabIndex = 0; la.onclick = e => { e.stopPropagation(); c.voir([f.lon, f.lat], f.type === 'ville' ? 14.8 : 16); }; la.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); la.onclick(e); } };
    new maplibregl.Marker({ element: la }).setLngLat([f.lon, f.lat]).addTo(c);
    if (moi) pointMoi(c, moi, tx.moi);
    return {
      remove: () => { cancelAnimationFrame(image); c.remove(); },
      async points(liste, info) {
        await charge(c); if (!boite.isConnected) return;
        for (const k in CATS) c.addImage('cat-' + k, icone(CATS[k]), { pixelRatio: 2.6 });
        c.addSource('adresses', { type: 'geojson', data: { type: 'FeatureCollection', features: liste.map((p, i) => ({ type: 'Feature', properties: { i, c: p.c, d: p.d }, geometry: { type: 'Point', coordinates: [p.lo, p.la] } })) } });
        // Un point de couleur toujours visible, et l'icône dès qu'il y a la place
        c.addLayer({ id: 'adr-point', type: 'circle', source: 'adresses', paint: { 'circle-radius': 4.5, 'circle-color': ['match', ['get', 'c'], ...Object.entries(CATS).flatMap(([k, v]) => [k, v[0]]), '#374151'], 'circle-stroke-color': '#fff', 'circle-stroke-width': 1.5 } });
        c.addLayer({ id: 'adr-icone', type: 'symbol', source: 'adresses', minzoom: 11, layout: { 'icon-image': ['concat', 'cat-', ['get', 'c']], 'icon-padding': 1, 'symbol-sort-key': ['get', 'd'] } });
        c.on('click', e => {
          const r = 14, q = c.queryRenderedFeatures([[e.point.x - r, e.point.y - r], [e.point.x + r, e.point.y + r]], { layers: ['adr-icone', 'adr-point'] });
          if (!q.length) return;
          const ecart = f => { const p = c.project(f.geometry.coordinates); return Math.hypot(p.x - e.point.x, p.y - e.point.y); }, p = liste[q.sort((a, b) => ecart(a) - ecart(b))[0].properties.i];
          c.libre = true; new maplibregl.Popup({ offset: 14, maxWidth: '240px' }).setLngLat([p.lo, p.la]).setDOMContent(info(p)).addTo(c);
        });
        if (voulus) this.filtrer(voulus);
      },
      filtrer(ok) { voulus = ok; for (const id of ['adr-point', 'adr-icone']) if (c.getLayer(id)) c.setFilter(id, ['in', ['get', 'c'], ['literal', ok]]); },
      async ligne(pts, plein, cadrer) {
        await charge(c); if (!boite.isConnected) return;
        const tracé = p => ({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: p } });
        c.addSource('trajet', { type: 'geojson', data: tracé(cadrer && !MOUV.matches ? pts.slice(0, 2).map(() => pts[0]) : pts) });
        const j = { 'line-cap': 'round', 'line-join': 'round' };
        c.addLayer({ id: 'trajet-c', type: 'line', source: 'trajet', layout: j, paint: { 'line-color': '#FFFFFF', 'line-width': 9, 'line-opacity': .9 } }, c.getLayer('adr-point') ? 'adr-point' : undefined);
        c.addLayer({ id: 'trajet-l', type: 'line', source: 'trajet', layout: j, paint: { 'line-color': '#1F7BFF', 'line-width': 5.5, ...(plein ? {} : { 'line-dasharray': [1.2, 1.8] }) } }, c.getLayer('adr-point') ? 'adr-point' : undefined);
        const b = new maplibregl.LngLatBounds(); pts.forEach(p => b.extend(p));
        const cadre = { padding: { top: 84, bottom: 48, left: 48, right: 64 }, maxZoom: 16 };
        if (!c.trois) { if (cadrer) c.fitBounds(b, { ...cadre, duration: 0 }); if (!cadrer || MOUV.matches) return; }
        else {
          await vol; if (!boite.isConnected) return;
          if (!cadrer) return orbite(c);
          if (!c.libre) { const p = c.cameraForBounds(b, cadre), k = c.trois ? { zoom: p.zoom - .45, pitch: 48, bearing: -14 } : {}; if (MOUV.matches) c.jumpTo({ ...p, ...k }); else { c.easeTo({ ...p, ...k, duration: 1500 }); await finMouvement(c); } }
          if (MOUV.matches || !boite.isConnected) return;
        }
        // Un point parcourt la route pendant que la ligne se trace
        await visible; if (!boite.isConnected) return;
        const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
        const total = cum.at(-1), src = c.getSource('trajet'), mob = new maplibregl.Marker({ element: repere('point-mobile', '') }).setLngLat(pts[0]).addTo(c), debut = performance.now() + 450;
        const pas = h => {
          const u = Math.min(1, Math.max(0, (h - debut) / 1500)), v = total * (u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2);
          if (u >= 1 || !total) { src.setData(tracé(pts)); mob.remove(); orbite(c); return; }
          let i = 1; while (i < pts.length - 1 && cum[i] < v) i++;
          const k = (v - cum[i - 1]) / ((cum[i] - cum[i - 1]) || 1), p = [0, 1].map(a => pts[i - 1][a] + (pts[i][a] - pts[i - 1][a]) * k);
          src.setData(tracé([...pts.slice(0, i), p])); mob.setLngLat(p); image = requestAnimationFrame(pas);
        };
        image = requestAnimationFrame(pas);
      }
    };
  }

  /* ---- Hologramme : une flèche plantée dans la province la plus active. Au-dessus, un champ lumineux transparent
     dessine cette province en volume et tourne lentement ; on voit l'autre côté au travers. ---- */
  const dedans = (p, l) => l.reduce((o, a, i) => { const b = l[(i + 1) % l.length]; return (a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0] ? !o : o; }, false);
  /** Contour principal et villes d'une province, ramenés à un rayon de 1 autour de son centre. */
  function formeProvince(f, lieux) {
    const g = f.geometry, k = Math.cos(f.properties.y * Math.PI / 180), an = (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).map(p => p[0]).sort((a, b) => b.length - a.length)[0].map(p => [p[0] * k, p[1]]);
    const xs = an.map(p => p[0]), ys = an.map(p => p[1]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2, r = Math.max(...an.map(p => Math.hypot(p[0] - cx, p[1] - cy))) || 1;
    const cum = [0]; for (let i = 1; i < an.length; i++) cum.push(cum[i - 1] + Math.hypot(an[i][0] - an[i - 1][0], an[i][1] - an[i - 1][1]));
    const N = 96, contour = []; for (let i = 0, q = 1; i < N; i++) { const v = cum.at(-1) * i / N; while (q < an.length - 1 && cum[q] < v) q++; const u = (v - cum[q - 1]) / ((cum[q] - cum[q - 1]) || 1); contour.push([0, 1].map(a => (an[q - 1][a] + (an[q][a] - an[q - 1][a]) * u - (a ? cy : cx)) / r)); }
    return { contour, villes: lieux.map(l => [(l.lo * k - cx) / r, (l.la - cy) / r]).filter(p => dedans(p, contour)) };
  }
  function hologramme(toucher) {
    const LC = 156, HC = 122, X0 = LC / 2, Y0 = 80, R = 67, HT = 36, SI = .52, CI = .85, PR = Math.min(3, Math.max(2, devicePixelRatio || 1)), TOUR = 16000;
    const el = document.createElement('div'); el.className = 'holo';
    el.innerHTML = `<div class="holo-in"><svg class="holo-sol" viewBox="0 0 156 178" aria-hidden="true"><defs><linearGradient id="holo-f" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2F7DFF" stop-opacity=".6"/><stop offset="1" stop-color="#2F7DFF" stop-opacity=".06"/></linearGradient></defs>
      <ellipse class="holo-onde" cx="78" cy="170" rx="22" ry="7"/><ellipse class="holo-onde deux" cx="78" cy="170" rx="22" ry="7"/><path class="holo-rayon" d="M78 168L16 84H140Z" fill="url(#holo-f)"/>
      <g class="holo-fleche"><path d="M70 130h16v18h12L78 171 58 148h12z" fill="#F2B51D" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/><path d="M78 132h6.500v18h8L78 167z" fill="#C98A00" opacity=".55"/></g></svg>
      <canvas width="${LC * PR}" height="${HC * PR}" aria-hidden="true"></canvas><button type="button"><span></span></button></div>`;
    const g = el.querySelector('canvas').getContext('2d'), b = el.querySelector('button'), nom = b.firstChild;
    let cle = '', noms = [], forme = null, n = 0, t0 = performance.now(), im = 0, dernier = 0, vu = true, fini = false;
    b.onclick = e => { e.stopPropagation(); toucher(); };
    const ecrire = () => { nom.textContent = noms[n] || ''; };
    function dessiner(a, h) {
      g.setTransform(PR, 0, 0, PR, 0, 0); g.clearRect(0, 0, LC, HC); g.lineJoin = g.lineCap = 'round'; if (!forme) return;
      const ca = Math.cos(a), sa = Math.sin(a), pt = (p, z) => { const x = p[0] * ca - p[1] * sa, y = p[0] * sa + p[1] * ca; return [X0 + R * x, Y0 - R * y * SI - z * CI, -y]; };
      const bas = forme.contour.map(p => pt(p, 0)), haut = forme.contour.map(p => pt(p, HT)), M = bas.length;
      const tour = (l, plein) => { g.beginPath(); l.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); plein ? g.fill() : g.stroke(); };
      const neon = (l, coul, f) => { g.globalAlpha = .3 * f; g.lineWidth = 6; g.strokeStyle = coul; tour(l); g.globalAlpha = f; g.lineWidth = 2.2; tour(l); g.globalAlpha = .9 * f; g.lineWidth = .8; g.strokeStyle = '#fff'; tour(l); };
      g.globalAlpha = 1; let d = g.createRadialGradient(X0, Y0 - HT / 2, 6, X0, Y0 - HT / 2, 61); d.addColorStop(0, 'rgba(70,150,255,.34)'); d.addColorStop(1, 'rgba(70,150,255,0)'); g.fillStyle = d; g.fillRect(0, 0, LC, HC);
      g.fillStyle = 'rgba(47,125,255,.16)'; tour(bas, true); neon(bas, '#1F6BE8', .75);
      // Parois de lumière : presque transparentes, l'arrière reste visible à travers l'avant
      for (const devant of [false, true]) for (let i = 0; i < M; i++) {
        const q = (i + 1) % M, z = (bas[i][2] + bas[q][2]) / 2; if ((z > 0) !== devant) continue;
        g.globalAlpha = 1; d = g.createLinearGradient(0, haut[i][1], 0, bas[i][1]); d.addColorStop(0, devant ? 'rgba(80,165,255,.10)' : 'rgba(80,165,255,.06)'); d.addColorStop(1, devant ? 'rgba(20,95,230,.42)' : 'rgba(20,95,230,.26)');
        g.fillStyle = d; g.beginPath(); g.moveTo(bas[i][0], bas[i][1]); g.lineTo(bas[q][0], bas[q][1]); g.lineTo(haut[q][0], haut[q][1]); g.lineTo(haut[i][0], haut[i][1]); g.fill();
        if (i % 8 === 0) { g.globalAlpha = devant ? .75 : .4; g.strokeStyle = '#2F7DFF'; g.lineWidth = 1; g.beginPath(); g.moveTo(bas[i][0], bas[i][1]); g.lineTo(haut[i][0], haut[i][1]); g.stroke(); }
      }
      // Les villes de la province : de petits faisceaux dorés
      forme.villes.forEach((v, i) => { const p = pt(v, 0), q = pt(v, HT * (.45 + .18 * Math.sin(h / 900 + i * 1.7))); g.globalAlpha = .85; g.strokeStyle = '#F2B51D'; g.lineWidth = 2; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); g.globalAlpha = 1; g.fillStyle = '#fff'; g.strokeStyle = '#E09A00'; g.lineWidth = 1.2; g.beginPath(); g.arc(q[0], q[1], 2.4, 0, 7); g.fill(); g.stroke(); });
      // Une ligne de lumière monte et descend
      const zb = HT * (.5 - .5 * Math.cos(h / 1500)); g.globalAlpha = .7; g.strokeStyle = '#38BDF8'; g.lineWidth = 1.5; tour(forme.contour.map(p => pt(p, zb)));
      g.globalAlpha = 1; g.fillStyle = 'rgba(140,200,255,.12)'; tour(haut, true); neon(haut, '#1F6BE8', 1);
      g.globalAlpha = 1;
    }
    const angle = h => Math.PI * 2 * ((h - t0) / TOUR) + Math.PI;
    function pas(h) {
      im = 0; if (fini) return;
      if (h - dernier > 30) { if ((h - t0) / TOUR >= 1) { t0 = h; if (noms.length > 1) { n = (n + 1) % noms.length; ecrire(); } } dernier = h; dessiner(angle(h), h); }
      relancer();
    }
    const relancer = () => { if (!im && !fini && vu && !document.hidden && !MOUV.matches) im = requestAnimationFrame(pas); };
    const oeil = window.IntersectionObserver ? new IntersectionObserver(l => { vu = l[l.length - 1].isIntersecting; relancer(); }) : null; if (oeil) oeil.observe(el);
    document.addEventListener('visibilitychange', relancer);
    return {
      el,
      /** v : province et activités ; f : sa forme sur la carte ; lieux : ceux de l'application */
      maj(v, f, lieux) {
        const c = v.nom + v.noms.join(); if (cle !== c) { cle = c; noms = v.noms; forme = formeProvince(f, lieux.filter(l => l.t === 'ville')); n = 0; t0 = performance.now(); ecrire(); dessiner(Math.PI, t0); }
        b.setAttribute('aria-label', v.dit); relancer();
      },
      stop() { fini = true; cancelAnimationFrame(im); if (oeil) oeil.disconnect(); document.removeEventListener('visibilitychange', relancer); }
    };
  }

  /* ---- Carte nationale des opportunités ----
     d = { provinces: [{nom, v}], lieux: [{id, n, t, lo, la, v}], projets: [...], textes: {1,2,3} } ; v = niveau 1 à 3, 0 = non noté */
  async function nationale(boite, donner, choisir, tx) {
    const [geo] = await Promise.all([fetch('provinces.geojson').then(r => { if (!r.ok) throw new Error('RESEAU'); return r.json(); }), charger()]);
    if (!boite.isConnected) return null;
    const c = creer(boite, { sat: false, bas: true, pente: 36, centre: [11.6, -.8], zoom: 5.4 }, tx), noms = {}, projets = [];
    const cadre = [[8.6, -4.05], [14.6, 2.4]], marge = () => ({ top: Math.min(130, Math.round(boite.clientHeight * .22)), bottom: 14, left: 14, right: 14 }); c.fitBounds(cadre, { padding: marge(), duration: 0 });
    const rangs = {}; [...geo.features].sort((a, b) => b.properties.y - a.properties.y).forEach((f, i) => { rangs[f.properties.nom] = i; });
    const zones = d => ({ ...geo, features: geo.features.map(f => ({ ...f, properties: { nom: f.properties.nom, i: rangs[f.properties.nom], v: (d.provinces.find(p => p.nom === f.properties.nom) || {}).v || 0 } })) });
    const points = d => ({ type: 'FeatureCollection', features: d.lieux.map(l => ({ type: 'Feature', properties: { id: l.id, t: l.t, v: l.v }, geometry: { type: 'Point', coordinates: [l.lo, l.la] } })) });
    const teinte = ['match', ['get', 'v'], 1, COUL[1], 2, COUL[2], 3, COUL[3], '#8A9690'];
    let minuteur = 0, d = donner();
    await charge(c); if (!boite.isConnected) { c.remove(); return null; }
    c.addSource('zones', { type: 'geojson', data: zones(d) }); c.addSource('points', { type: 'geojson', data: points(d) });
    const avant = 'p-r1c', tr = { duration: 950, delay: 0 };
    c.addLayer({ id: 'z-fond', type: 'fill', source: 'zones', maxzoom: 9, paint: { 'fill-color': teinte, 'fill-opacity': MOUV.matches ? .5 : 0, 'fill-opacity-transition': tr } }, avant);
    c.addLayer({ id: 'z-bord', type: 'line', source: 'zones', paint: { 'line-color': '#FFFFFF', 'line-width': 2.2 } }, avant);
    for (const [t, min] of [['ville', 6.7], ['quartier', 10.3]]) {
      const o = { type: 'circle', source: 'points', minzoom: min, filter: ['==', ['get', 't'], t] };
      c.addLayer({ ...o, id: 'h-' + t, paint: { 'circle-color': teinte, 'circle-radius': 17, 'circle-opacity': .4, 'circle-radius-transition': tr, 'circle-opacity-transition': tr } });
      c.addLayer({ ...o, id: 'l-' + t, paint: { 'circle-color': teinte, 'circle-radius': t === 'ville' ? 8 : 7, 'circle-stroke-color': '#FFFFFF', 'circle-stroke-width': 2.5 } });
    }
    for (const f of geo.features) {
      const e = document.createElement('button'); e.type = 'button'; e.onclick = ev => { ev.stopPropagation(); choisir('province', f.properties.nom); };
      const w = document.createElement('div'); w.appendChild(e);
      e.dataset.p = f.properties.nom; e.style.setProperty('--i', rangs[f.properties.nom]); noms[f.properties.nom] = e; new maplibregl.Marker({ element: w }).setLngLat([f.properties.x, f.properties.y]).addTo(c);
    }
    for (const p of d.projets) {
      const e = document.createElement('button'); e.type = 'button'; e.className = 'projet'; e.dataset.s = p.s; e.innerHTML = `<i></i><span></span>`; e.querySelector('span').textContent = p.n; e.setAttribute('aria-label', p.n);
      e.onclick = ev => { ev.stopPropagation(); choisir('projet', p.n); };
      projets.push(e); new maplibregl.Marker({ element: e, anchor: 'left', offset: [-9, 0] }).setLngLat([p.lo, p.la]).addTo(c);
    }
    const holo = hologramme(() => d.vogue && choisir('province', d.vogue.nom)), borne = new maplibregl.Marker({ element: holo.el, anchor: 'bottom', offset: [0, -13] });
    const viser = () => { const f = d.vogue && geo.features.find(x => x.properties.nom === d.vogue.nom); if (!f) { borne.remove(); return; } holo.maj(d.vogue, f, d.lieux); borne.setLngLat([f.properties.x, f.properties.y]).addTo(c); };
    holo.el.classList.toggle('petit', boite.clientHeight < 500); viser(); c.once('remove', () => holo.stop());
    const habiller = () => { for (const p of d.provinces) if (noms[p.nom]) { noms[p.nom].className = 'nom-prov n' + p.v; noms[p.nom].innerHTML = '<b></b><small></small>'; noms[p.nom].firstChild.textContent = p.nom; noms[p.nom].lastChild.textContent = d.textes[p.v] || ''; noms[p.nom].setAttribute('aria-label', p.nom + ', ' + (d.textes[p.v] || '')); } };
    boite.classList.toggle('etroit', boite.clientWidth < 520);
    habiller();
    const echelle = () => { const z = c.getZoom(); boite.classList.toggle('pres', z > 6.7); boite.classList.toggle('tres-pres', z > 9); }; c.on('zoom', echelle); echelle();
    c.on('click', e => {
      const r = 12, q = c.queryRenderedFeatures([[e.point.x - r, e.point.y - r], [e.point.x + r, e.point.y + r]], { layers: ['l-quartier', 'l-ville'] })[0];
      if (q) return choisir('lieu', q.properties.id);
      const z = c.queryRenderedFeatures(e.point, { layers: ['z-fond'] })[0]; if (z) choisir('province', z.properties.nom);
    });
    /* Clignotement doux : un cycle toutes les 2 secondes, à l'arrêt si le téléphone demande moins d'animations ou si la page est cachée */
    let haut = false;
    const battre = () => { if (document.hidden) return; haut = !haut; const loin = c.getZoom() < 7; c.setPaintProperty('z-fond', 'fill-opacity', haut ? (loin ? .85 : .45) : (loin ? .55 : .2)); for (const t of ['ville', 'quartier']) { c.setPaintProperty('h-' + t, 'circle-radius', haut ? 20 : 9); c.setPaintProperty('h-' + t, 'circle-opacity', haut ? .12 : .6); } };
    // D'abord, les provinces apparaissent du nord au sud ; ensuite seulement, le clignotement
    let n = 0;
    const lever = () => { if (n > 9) { clearInterval(minuteur); battre(); minuteur = setInterval(battre, 1000); return; } c.setPaintProperty('z-fond', 'fill-opacity', ['case', ['<', ['get', 'i'], n], .8, 0]); n++; };
    if (!MOUV.matches) minuteur = setInterval(lever, 110); else c.setPaintProperty('z-fond', 'fill-opacity', .62);
    return {
      remove: () => { clearInterval(minuteur); c.remove(); },
      actualiser() { d = donner(); c.getSource('zones').setData(zones(d)); c.getSource('points').setData(points(d)); habiller(); viser(); },
      aller: (lo, la, z) => c.flyTo({ center: [lo, la], zoom: z, duration: MOUV.matches ? 0 : 1200 }),
      pays: () => c.fitBounds(cadre, { padding: marge(), pitch: c.trois ? 36 : 0, bearing: c.trois ? -12 : 0, duration: MOUV.matches ? 0 : 900 })
    };
  }
  /* ---- Le Gabon vivant : photo satellite, provinces éclairées, colonnes de lumière à la hauteur des notes ----
     o = { seuil, moi, textes, etape(phase), toucher(province), lieux: [{id, n, t, lo, la}], niveau(id), info(id) : html, infoMoi() : html }
     Renvoie { montrer(notes), rejouer(), choisir(province), arreter() }, comme relief.js. */
  function contour(geo) {
    const n = new Map(), cle = p => p[0] + ' ' + p[1], voisins = new Map();
    for (const f of geo.features) { const l = f.geometry.coordinates[0]; for (let i = 1; i < l.length; i++) { const a = cle(l[i - 1]), b = cle(l[i]), k = a < b ? a + '|' + b : b + '|' + a; n.set(k, (n.get(k) || 0) + 1); } }
    for (const [k, v] of n) if (v === 1) { const [a, b] = k.split('|'); for (const [x, y] of [[a, b], [b, a]]) voisins.has(x) ? voisins.get(x).push(y) : voisins.set(x, [y]); }
    // On suit les arêtes ; dès qu'un point revient, on détache la boucle fermée. La plus longue est le tour du pays.
    let long = [];
    for (const d of voisins.keys()) while (voisins.get(d).length) {
      const l = [d], ou = new Map([[d, 0]]);
      for (let q = d; voisins.get(q).length;) {
        const s = voisins.get(q).pop(), v = voisins.get(s); v.splice(v.indexOf(q), 1);
        if (ou.has(s)) { const b = l.splice(ou.get(s) + 1); b.unshift(s); if (b.length > long.length) long = b; for (const x of b) if (x !== s) ou.delete(x); } else { ou.set(s, l.length); l.push(s); }
        q = s;
      }
    }
    const r = long.map(p => p.split(' ').map(Number)); r.push(r[0]); return r;
  }
  const borne = x => Math.min(1, Math.max(0, x)), doux = x => { x = borne(x); return x * x * (3 - 2 * x); }, freine = x => 1 - (1 - borne(x)) ** 3;
  async function vivante(boite, o) {
    const [geo] = await Promise.all([fetch('provinces.geojson').then(r => { if (!r.ok) throw new Error('RESEAU'); return r.json(); }), charger()]);
    if (!boite.isConnected) return null; const S = o.seuil, anime = !MOUV.matches, H = 620; // 620 m par point de note, vus de très haut
    const cadre = [[8.75, -3.95], [14.45, 2.35]], tx = o.textes, c = creer(boite, { sat: true, nu: true, centre: [11.6, -.9], zoom: 4.3 }, tx);
    boite.classList.add('vivante'); await charge(c); if (!boite.isConnected) { c.remove(); return null; }
    const trois = auto3D(), pente = 34, marge = () => ({ top: Math.round(boite.clientHeight * .17), bottom: 22, left: 26, right: 26 });
    const pays = () => { const p = c.cameraForBounds(cadre, { padding: marge() }); return { center: [p.center.lng, p.center.lat], zoom: p.zoom, pitch: pente, bearing: -8 }; };
    if (trois) relief(c, true);
    for (const l of ['s-nv', 's-front']) c.setLayoutProperty(l, 'visibility', 'none');
    const feats = geo.features.map((f, i) => ({ ...f, id: i + 1, properties: { nom: f.properties.nom, x: f.properties.x, y: f.properties.y } })), rang = [...feats].sort((a, b) => b.properties.y - a.properties.y).map(f => f.id);
    const hexa = f => { const { x, y } = f.properties, l = []; for (let i = 0; i <= 24; i++) l.push([x + .135 * Math.cos(i * Math.PI / 12), y + .135 * Math.sin(i * Math.PI / 12)]); return { ...f, geometry: { type: 'Polygon', coordinates: [l] } }; };
    const pts = q => ({ type: 'FeatureCollection', features: q.map(l => ({ type: 'Feature', properties: { id: l.id, n: l.n, t: l.t, v: o.niveau(l.id) }, geometry: { type: 'Point', coordinates: [+l.lo, +l.la] } })) });
    const gj = d => ({ type: 'geojson', data: d }), tour = contour(geo), E = (k, d) => ['coalesce', ['feature-state', k], d];
    c.addSource('v-dehors', gj({ type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [[[-40, -45], [70, -45], [70, 45], [-40, 45], [-40, -45]], tour] } }));
    c.addSource('v-tour', gj({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: tour } }));
    c.addSource('v-prov', gj({ type: 'FeatureCollection', features: feats })); c.addSource('v-col', gj({ type: 'FeatureCollection', features: feats.map(hexa) }));
    c.addSource('v-pied', gj({ type: 'FeatureCollection', features: feats.map(f => ({ ...f, geometry: { type: 'Point', coordinates: [f.properties.x, f.properties.y] } })) })); c.addSource('v-lieux', gj(pts(o.lieux))); c.addSource('v-mots', gj(pts(o.lieux)));
    const z = (...x) => ['interpolate', ['linear'], ['zoom'], ...x], coul = ['case', ['>', E('ok', 0), .5], '#35D994', '#5B9BFF'], tr = ms => ({ duration: anime ? ms : 0, delay: 0 });
    c.addLayer({ id: 'v-ombre', type: 'fill', source: 'v-dehors', paint: { 'fill-color': '#04140E', 'fill-opacity': z(5, .74, 8, .5, 11, 0) } });
    c.addLayer({ id: 'v-teinte', type: 'fill', source: 'v-prov', maxzoom: 10, paint: { 'fill-color': coul, 'fill-opacity': z(6.4, ['*', .3, E('vu', 0)], 8.5, 0) } });
    c.addLayer({ id: 'v-choix', type: 'line', source: 'v-prov', maxzoom: 11, paint: { 'line-color': '#FFE08A', 'line-width': 4, 'line-opacity': E('choisie', 0) } });
    c.addLayer({ id: 'v-lim', type: 'line', source: 'v-prov', paint: { 'line-color': '#FFFFFF', 'line-width': 1.1, 'line-opacity': ['*', .75, E('vu', 0)] } }, 'v-choix');
    c.addLayer({ id: 'v-lueur', type: 'line', source: 'v-tour', paint: { 'line-color': '#7CF0C2', 'line-width': 16, 'line-blur': 14, 'line-opacity': anime ? 0 : .5, 'line-opacity-transition': tr(1900) } });
    c.addLayer({ id: 'v-bord', type: 'line', source: 'v-tour', paint: { 'line-color': '#EFFFF8', 'line-width': 2.2, 'line-opacity': .95 } });
    c.addLayer({ id: 'v-halo', type: 'circle', source: 'v-pied', maxzoom: 8, paint: { 'circle-color': coul, 'circle-blur': .7, 'circle-radius': 14, 'circle-opacity': 0, 'circle-pitch-alignment': 'map', 'circle-radius-transition': tr(1900), 'circle-opacity-transition': tr(1900) } });
    const op = z(6.3, .92, 7.2, 0);
    c.addLayer({ id: 'v-note', type: 'fill-extrusion', source: 'v-col', maxzoom: 7.3, paint: { 'fill-extrusion-color': coul, 'fill-extrusion-height': ['*', H, E('n', 0)], 'fill-extrusion-opacity': op, 'fill-extrusion-vertical-gradient': true } });
    c.addLayer({ id: 'v-manque', type: 'fill-extrusion', source: 'v-col', maxzoom: 7.3, paint: { 'fill-extrusion-color': ['case', ['>', E('m', 0), .5], '#F2B51D', coul], 'fill-extrusion-base': ['*', H, E('n', 0)], 'fill-extrusion-height': ['*', H, ['+', E('n', 0), E('m', 0)]], 'fill-extrusion-opacity': op, 'fill-extrusion-vertical-gradient': true } });
    const niv = ['match', ['get', 'v'], 1, COUL[1], 2, COUL[2], 3, COUL[3], '#8A9690'];
    for (const [t, min] of [['ville', 6.5], ['quartier', 10.6]]) {
      const l = { source: 'v-lieux', minzoom: min, filter: ['==', ['get', 't'], t] };
      c.addLayer({ ...l, id: 'v-h' + t, type: 'circle', paint: { 'circle-color': niv, 'circle-radius': 17, 'circle-opacity': z(min, 0, min + .5, .35) } });
      c.addLayer({ ...l, id: 'v-p' + t, type: 'circle', paint: { 'circle-color': niv, 'circle-radius': 7.5, 'circle-stroke-color': '#fff', 'circle-stroke-width': 2.5, 'circle-opacity': z(min, 0, min + .4, 1), 'circle-stroke-opacity': z(min, 0, min + .4, 1) } });
      c.addLayer({ ...l, source: 'v-mots', id: 'v-n' + t, type: 'symbol', layout: { 'text-field': ['get', 'n'], 'text-font': ['Noto Sans Bold'], 'text-size': t === 'ville' ? 15 : 13.5, 'text-variable-anchor': ['top', 'bottom', 'left', 'right'], 'text-radial-offset': .9, 'text-max-width': 8 }, paint: { 'text-color': '#fff', 'text-halo-color': 'rgba(4,14,9,.95)', 'text-halo-width': 2 } });
    }
    const st = (i, e) => c.setFeatureState({ source: 'v-prov', id: i }, e), sc = (i, e) => { c.setFeatureState({ source: 'v-col', id: i }, e); c.setFeatureState({ source: 'v-pied', id: i }, { ok: e.ok || 0 }); };
    // Étiquettes : le nom et la note, posés en haut de la colonne
    const noms = feats.map(f => { const w = document.createElement('div'), e = document.createElement('button'); w.className = 'v-etiq'; e.type = 'button'; e.innerHTML = '<small></small><b>0</b>'; e.firstChild.textContent = f.properties.nom.replace('Ogooué-', 'Og.-').replace('-Ogooué', '-Og.'); e.onclick = v => { v.stopPropagation(); o.toucher(f.properties.nom); }; w.append(e); return { n: f.properties.nom, id: f.id, k: rang.indexOf(f.id), e, x: f.properties.x, y: f.properties.y, h: 0, m: new maplibregl.Marker({ element: w, anchor: 'bottom' }).setLngLat([f.properties.x, f.properties.y]).addTo(c) }; });
    let choisie = '', de = {}, vers = {}, premier = true, t0 = Infinity, naissance = performance.now(), fini = false, image = 0, phase = '', vu = true, minuteur = 0, haut = false;
    const attendre = () => premier ? 7 : 2.8, etat = (l, s) => {
      const v = doux((s - .2 - l.k * .14) / 2), a = de[l.n] || 0, n = a + ((vers[l.n] || 0) - a) * v, j = freine((s - attendre() - l.k * .12) / 1.7);
      return { n, m: n < S ? (S - n) * j : 0, ok: (premier ? s > 4.4 + l.k * .12 : v > .85) && (vers[l.n] || 0) >= S ? 1 : 0 };
    };
    const lever = () => { const mpp = 40075016.7 / 512 / 2 ** c.getZoom(), k = Math.sin(c.getPitch() * Math.PI / 180); for (const l of noms) l.m.setOffset([0, -Math.min(120, l.h * H / mpp * k) - 5]); boite.classList.toggle('pres', c.getZoom() > 6.6); }; c.on('move', lever);
    // Les étiquettes ne se recouvrent jamais : celle qui gêne ne garde que sa note
    let tri = 0; const ranger = () => {
      if (performance.now() < tri || c.getZoom() > 6.6) return; tri = performance.now() + 260;
      const L = c.getContainer().clientWidth, pris = [], libre = r => r[0] > 3 && r[2] < L - 3 && !pris.some(p => r[0] < p[2] + 3 && r[2] > p[0] - 3 && r[1] < p[3] + 2 && r[3] > p[1] - 2);
      const q = noms.map(l => { const p = c.project([l.x, l.y]), y = p.y + l.m.getOffset().y; if (!l.w) { l.e.classList.remove('court'); l.w = l.e.offsetWidth || 110; } return { l, x: p.x, y }; });
      const boite = (o, w) => [o.x - w / 2, o.y - 28, o.x + w / 2, o.y];
      // d'abord la place des notes seules, puis les noms là où il reste de l'air
      for (const o of q) pris.push(boite(o, 54));
      q.forEach((o, i) => { const seul = pris[i]; pris[i] = [-9e3, -9e3, -9e3, -9e3]; const r = boite(o, o.l.w + 8), bon = libre(r); pris[i] = bon ? r : seul; o.l.e.classList.toggle('court', !bon); });
    }; c.on('move', ranger);
    const annoncer = s => { const p = s < 0 ? 'debut' : s >= attendre() + 4 ? 'fin' : s >= attendre() ? 'bilan' : premier && s >= 4.2 ? 'seuil' : 'notes'; if (p !== phase) { phase = p; o.etape(p); } };
    function tracer(h) {
      const s = (h - t0) / 1000, a = (h - naissance) / 1000;
      for (const l of noms) { const e = etat(l, s), ap = anime ? doux((a - 1.2 - l.k * .22) / 1.1) : 1; l.h = e.n + e.m; st(l.id, { vu: ap, ok: e.ok }); sc(l.id, { n: s > 0 ? e.n : 0, m: s > 0 ? e.m : 0, ok: e.ok }); const n = String(Math.round(s > 0 ? e.n : 0)); if (l.t !== n) l.e.lastChild.textContent = l.t = n; l.e.dataset.e = e.ok ? 'ok' : e.m > .5 ? 'non' : ''; l.e.classList.toggle('la', s > .2); }
      lever(); ranger(); annoncer(s); return s;
    }
    function pas(h) { image = 0; if (fini) return; const s = tracer(h); if (!(s > attendre() + 4.5)) relancer(); }
    const relancer = () => { if (!image && !fini && vu && !document.hidden && anime) image = requestAnimationFrame(pas); };
    const battre = () => { if (document.hidden || !vu) return; haut = !haut; c.setPaintProperty('v-lueur', 'line-opacity', haut ? .75 : .3); c.setPaintProperty('v-halo', 'circle-radius', haut ? 40 : 16); c.setPaintProperty('v-halo', 'circle-opacity', haut ? .1 : .7); };
    if (anime) { minuteur = setInterval(battre, 2000); setTimeout(() => { if (!fini) battre(); }, 900); }
    // Arrivée : la caméra descend de très haut et se pose devant le pays
    const arriver = ms => { const p = pays(); if (!anime) return c.jumpTo(p); c.jumpTo({ center: [11.6, 1.5], zoom: Math.max(4.2, p.zoom - 1.3), pitch: 0, bearing: 14 }); return c.easeTo({ ...p, duration: ms, easing: x => 1 - (1 - x) ** 3, essential: true }); };
    arriver(4600);
    const revenir = () => { c.libre = true; c.vol = null; c.fiche(''); c.easeTo({ ...pays(), duration: anime ? 2600 : 0, essential: true }); }; c.apresReduire = () => { choisie ? viser(choisie) : revenir(); };
    function viser(n) { const f = feats.find(x => x.properties.nom === n); if (!f) return revenir(); const b = new maplibregl.LngLatBounds(); f.geometry.coordinates[0].forEach(p => b.extend(p)); c.libre = true; c.vol = null; const p = c.cameraForBounds(b, { padding: { top: 60, bottom: 30, left: 30, right: 30 } }); c.flyTo({ center: p.center, zoom: Math.max(6.7, p.zoom), pitch: 48, bearing: 6, duration: anime ? 2800 : 0, curve: 1.2, essential: true }); }
    if (o.moi) { const m = pointMoi(c, o.moi, tx.moi, () => c.fiche(o.infoMoi())).getElement(), b = document.createElement('span'); b.className = 'v-moi'; b.textContent = tx.moi; m.append(b); }
    // Deux raccourcis, toujours au même endroit
    const rac = document.createElement('div'); rac.className = 'maplibregl-ctrl v-rac'; rac.innerHTML = (o.moi ? `<button type="button" data-v="moi"><i></i>${tx.ouSuis}</button>` : '') + `<button type="button" data-v="pays">${tx.toutPays}</button>`;
    rac.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.v === 'moi') { c.voir([o.moi.lon, o.moi.lat], 16.4); c.fiche(o.infoMoi()); } else { if (choisie) o.toucher(choisie); revenir(); } }; c.addControl({ onAdd: () => rac, onRemove: () => rac.remove() }, 'top-left');
    c.on('click', e => {
      const k = 14, q = c.queryRenderedFeatures([[e.point.x - k, e.point.y - k], [e.point.x + k, e.point.y + k]], { layers: ['v-pquartier', 'v-pville'] })[0];
      if (q) { const l = o.lieux.find(x => x.id === q.properties.id); c.voir([+l.lo, +l.la], l.t === 'ville' ? 14.6 : 15.9); c.fiche(o.info(l.id)); return; }
      const col = c.queryRenderedFeatures(e.point, { layers: ['v-note', 'v-manque'].filter(x => c.getLayer(x)) })[0], p = col || (c.getZoom() < 9 && c.queryRenderedFeatures(e.point, { layers: ['v-prov-touche'] })[0]); if (p) o.toucher(p.properties.nom);
    });
    c.addLayer({ id: 'v-prov-touche', type: 'fill', source: 'v-prov', paint: { 'fill-color': '#000', 'fill-opacity': .001 } }, 'v-teinte');
    const oeil = new IntersectionObserver(l => { vu = l.at(-1).isIntersecting; relancer(); }); oeil.observe(boite); document.addEventListener('visibilitychange', relancer);
    const finir = () => { if (fini) return; fini = true; cancelAnimationFrame(image); clearInterval(minuteur); oeil.disconnect(); document.removeEventListener('visibilitychange', relancer); c.remove(); };
    return {
      montrer(notes) {
        const h = performance.now(); if (t0 !== Infinity) { const s = (h - t0) / 1000; de = Object.fromEntries(noms.map(l => [l.n, etat(l, s).n])); premier = false; t0 = h; } else t0 = Math.max(h, naissance + 4300);
        vers = { ...notes }; phase = ''; for (const k of ['v-lieux', 'v-mots']) c.getSource(k).setData(pts(o.lieux)); if (!anime) { t0 = h - 6e4; tracer(h); } else relancer();
      },
      rejouer() { de = {}; vers = {}; premier = true; t0 = Infinity; naissance = performance.now(); if (choisie) o.toucher(choisie); arriver(4600); relancer(); },
      choisir(p) { for (const f of feats) st(f.id, { choisie: f.properties.nom === p ? 1 : 0 }); const avant = choisie; choisie = p || ''; for (const l of noms) l.e.classList.toggle('choisie', l.n === p); if (p) viser(p); else if (avant) revenir(); },
      carte: c, arreter: finir
    };
  }
  return { fiche, nationale, vivante, hologramme, COUL, CATS, eclaircir };
})();
