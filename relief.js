/* Invest Gabon — « Le Gabon en relief » : la carte animée de la vidéo, avec les notes en direct de l'application.
   Chaque province monte à la hauteur de sa note ; un cadre doré marque le seuil ; en jaune, ce qui manque pour l'atteindre.
   Chargé seulement quand la personne arrive sur la carte. Moteur 3D : three.js (licence MIT), dans vendor/. */
import * as T from './vendor/three-relief.js';

const PAS = .2, HAUT = .0185, SOCLE = .12, LON = 11.6, LAT = -.8;
const borne = x => Math.min(1, Math.max(0, x)), doux = x => { x = borne(x); return x * x * (3 - 2 * x); }, freine = x => 1 - (1 - borne(x)) ** 3, entre = (a, b, k) => a + (b - a) * k;
const dedans = (p, l) => l.reduce((o, a, i) => { const b = l[(i + 1) % l.length]; return (a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0] ? !o : o; }, false);

/** o = { seuil, moi: {lat, lon} | null, texteMoi, anime, toucher(province) } ; renvoie { montrer(notes), rejouer(), choisir(province), arreter() } */
export async function creer(boite, o) {
  const rep = await fetch('provinces.geojson'); if (!rep.ok) throw new Error('RESEAU');
  const geo = await rep.json(), S = o.seuil;
  const R = new T.WebGLRenderer({ antialias: true, powerPreference: 'low-power' }); // lève une erreur si le téléphone n'a pas la 3D
  let finesse = Math.min(2, devicePixelRatio || 1); R.setPixelRatio(finesse); R.setClearColor('#0A2419'); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false;
  const toile = R.domElement; toile.setAttribute('aria-hidden', 'true'); boite.replaceChildren(toile);

  /* ---- Décor ---- */
  let graine = 7; const hasard = () => (graine = graine * 16807 % 2147483647) / 2147483647;
  const provinceDe = (lo, la) => { const f = geo.features.find(x => dedans([lo, la], x.geometry.coordinates[0])); return f && f.properties.nom; };
  const cases = []; for (let lo = 8.6; lo < 14.7; lo += PAS) for (let la = -4; la < 2.45; la += PAS) { const p = provinceDe(lo, la); if (p) cases.push({ x: lo - LON, z: -(la - LAT), p, r: hasard(), y: 0 }); }
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, .1, 100);
  scene.add(new T.HemisphereLight('#ffffff', '#1b4a38', 1.9));
  const soleil = new T.DirectionalLight('#ffffff', 2.6); soleil.position.set(-5, 9, 4); soleil.castShadow = true; soleil.shadow.mapSize.set(1024, 1024); Object.assign(soleil.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 }); soleil.shadow.bias = -.0008; soleil.shadow.normalBias = .02; scene.add(soleil);
  const sol = new T.Mesh(new T.PlaneGeometry(60, 60), new T.ShadowMaterial({ opacity: .35 })); sol.rotation.x = -Math.PI / 2; sol.receiveShadow = true; scene.add(sol);
  const serie = (g, n) => { const m = new T.InstancedMesh(g, new T.MeshStandardMaterial({ roughness: .7 }), n); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return m; };
  const bloc = new T.BoxGeometry(PAS * .94, 1, PAS * .94); bloc.translate(0, .5, 0);
  const blocs = serie(bloc, cases.length), manques = serie(bloc, cases.length);
  const corpsG = new T.CylinderGeometry(.05, .062, .17, 12); corpsG.translate(0, .085, 0); const teteG = new T.SphereGeometry(.052, 14, 10); teteG.translate(0, .235, 0);
  const gens = cases.filter(() => hasard() < .24), corps = serie(corpsG, gens.length), tetes = serie(teteG, gens.length), TEINTES = ['#FFFFFF', '#FFD978', '#A9C9FF', '#9BE8C6'].map(c => new T.Color(c));
  gens.forEach((g, i) => { corps.setColorAt(i, TEINTES[i % 4]); tetes.setColorAt(i, TEINTES[i % 4]); });
  const cadre = new T.Group(), voile = new T.Mesh(new T.PlaneGeometry(6.5, 6.9), new T.MeshBasicMaterial({ color: '#FFE9A8', transparent: true, opacity: .2, depthWrite: false, side: T.DoubleSide })), or = new T.MeshBasicMaterial({ color: '#F2B51D', transparent: true });
  voile.rotation.x = -Math.PI / 2; cadre.add(voile);
  for (const [w, h, x, z] of [[6.5, .035, 0, 3.45], [6.5, .035, 0, -3.45], [.035, 6.9, 3.25, 0], [.035, 6.9, -3.25, 0]]) { const m = new T.Mesh(new T.BoxGeometry(w, .02, h), or); m.position.set(x, 0, z); cadre.add(m); }
  scene.add(cadre);
  // La personne qui regarde : un grand pion doré, à sa vraie place, si elle est au Gabon
  let moi = null;
  if (o.moi && provinceDe(o.moi.lon, o.moi.lat)) {
    const x = o.moi.lon - LON, z = -(o.moi.lat - LAT), c = cases.reduce((a, b) => Math.hypot(b.x - x, b.z - z) < Math.hypot(a.x - x, a.z - z) ? b : a), g = new T.Group(), m = new T.MeshStandardMaterial({ color: '#F2B51D', roughness: .45, emissive: '#5a3d00' });
    for (const q of [corpsG, teteG]) { const e = new T.Mesh(q, m); e.castShadow = true; g.add(e); } g.scale.setScalar(2.1); g.position.set(c.x, 0, c.z); scene.add(g); moi = { c, g };
  }
  const calque = document.createElement('div'); calque.className = 'rel-noms'; boite.append(calque);
  const noms = geo.features.map(f => { const e = document.createElement('button'); e.type = 'button'; e.innerHTML = '<small></small><b></b>'; e.firstChild.textContent = f.properties.nom.replace('Ogooué-', 'Og.-').replace('-Ogooué', '-Og.'); e.onclick = () => o.toucher(f.properties.nom); calque.append(e); return { n: f.properties.nom, e, x: f.properties.x - LON, z: -(f.properties.y - LAT) }; });
  const bulle = moi && document.createElement('span'); if (bulle) { bulle.className = 'rel-moi'; bulle.textContent = o.texteMoi; calque.append(bulle); }

  /* ---- État : on passe des notes « de » aux notes « vers » à partir de t0 ---- */
  const vides = () => Object.fromEntries(geo.features.map(f => [f.properties.nom, 0]));
  let de = vides(), vers = vides(), avait = false, premier = true, seuilVu = 0, t0 = Infinity, debut = 0, fini = false, vu = true, phase = '', image = 0, horloge = 0, dernier = 0, angle = 0, choisie = '', lents = 0, change = true, L = 0, H = 0;
  const attenteSeuil = () => premier ? 3.6 : 0, attenteJaune = () => premier ? 6.4 : 1.9;
  const etat = (p, r) => {
    const s = horloge - t0, v = s > 0 ? doux((s - .25 - r * .7) / 1.5) : 0, n = entre(de[p], vers[p], v), jaune = Math.max(avait ? 1 - doux(s / .35) : 0, s > 0 ? freine((s - attenteJaune() - r * .8) / 1.3) : 0);
    const a1 = premier ? 0 : de[p] >= S ? 1 : 0, a2 = vers[p] >= S ? 1 : 0;
    return { n, m: n < S ? (S - n) * jaune : 0, a: premier ? a2 * doux((s - 5.2 - r * .5) / .6) : entre(a1, a2, v), b: premier ? borne(v * 1.6) : 1 };
  };
  const M = new T.Matrix4(), Q = new T.Quaternion(), V = new T.Vector3(), W = new T.Vector3(), C = new T.Color(), VERT = new T.Color('#25A46F'), BLEU = new T.Color('#3F76E0'), TERRE = new T.Color('#1F6B4D'), JAUNE = new T.Color('#F2B51D');
  for (let i = 0; i < cases.length; i++) manques.setColorAt(i, JAUNE);
  function placer() {
    const t = horloge - debut;
    cases.forEach((c, i) => {
      const e = etat(c.p, c.r), a = freine((t - .1 - (c.z + 3.3) * .12 - c.r * .4) / .9), h = SOCLE + e.n * HAUT, g = e.m * HAUT;
      V.set(c.x, -(1 - a) * 1.2, c.z); W.set(1, Math.max(.001, h * a), 1); blocs.setMatrixAt(i, M.compose(V, Q, W)); blocs.setColorAt(i, C.copy(TERRE).lerp(BLEU, e.b).lerp(VERT, e.a));
      V.set(c.x, h, c.z); g > .004 ? W.set(1, g, 1) : W.set(0, 0, 0); manques.setMatrixAt(i, M.compose(V, Q, W)); c.y = h * a + (g > .004 ? g : 0);
    });
    gens.forEach((c, i) => { const a = borne((t - 1.3 - c.r * 1.1) / .55), k = a > 0 ? 1.15 : 0; V.set(c.x, c.y + (1 - a * a) * 3, c.z); W.set(k, k, k); M.compose(V, Q, W); corps.setMatrixAt(i, M); tetes.setMatrixAt(i, M); });
    for (const m of [blocs, manques, corps, tetes]) { m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; }
    if (moi) { const a = borne((t - 2.6) / .6); moi.g.visible = a > 0; moi.g.position.y = moi.c.y + (1 - a * a) * 3.5; }
    const k = Math.max(seuilVu, doux((horloge - t0 - attenteSeuil()) / 1.2)); cadre.visible = k > 0; cadre.position.y = SOCLE + S * HAUT + (1 - k) * 2.2; voile.material.opacity = .2 * k; or.opacity = k;
    R.shadowMap.needsUpdate = R.shadowMap.enabled;
  }
  function viser() {
    const a = -.12 + angle + .36 * Math.sin(horloge * .13 - 1), t = Math.tan(Math.PI / 12), d = Math.max(3.75 / (t * L / H), 3.5 / t) * (1 + .06 * (1 - doux((horloge - debut) / 4)));
    cam.position.set(Math.sin(a) * d * .64, d * .8, Math.cos(a) * d * .64); cam.lookAt(0, .5, .15); cam.updateMatrixWorld();
  }
  const ecran = (x, y, z) => { V.set(x, y, z).project(cam); return [(V.x + 1) * L / 2, (1 - V.y) * H / 2]; };
  function etiqueter() {
    const k = doux((horloge - t0 - .5) / .6);
    for (const l of noms) {
      const e = etat(l.n, .5), [x, y] = ecran(l.x, SOCLE + (e.n + e.m) * HAUT + .2, l.z), txt = String(Math.round(e.n));
      if (!l.w) { l.w = l.e.offsetWidth; l.h = l.e.offsetHeight; }
      l.px = x; l.py = y - l.h / 2; if (l.txt !== txt) l.e.lastChild.textContent = l.txt = txt;
      l.e.dataset.e = e.a > .5 ? 'ok' : e.m > 0 ? 'non' : ''; l.e.classList.toggle('choisie', l.n === choisie); l.e.style.opacity = k; l.e.style.visibility = k ? 'visible' : 'hidden';
    }
    const tous = [...noms];
    if (bulle) {
      const v = doux((horloge - debut - 2.9) / .4) * (1 - doux((horloge - t0 - .1) / .4)) || (choisie === moi.c.p ? 1 : 0), [x, y] = ecran(moi.c.x, moi.g.position.y + .66, moi.c.z); bulle.style.opacity = v;
      if (v) { if (!moi.w) { moi.w = bulle.offsetWidth; moi.h = bulle.offsetHeight; } moi.e = bulle; moi.px = x; moi.py = y - moi.h / 2; if (k) tous.push(moi); else { moi.sx = moi.px; moi.sy = moi.py; bulle.style.transform = `translate(${(x - moi.w / 2).toFixed(1)}px,${(y - moi.h).toFixed(1)}px)`; } } else moi.sx = null;
    }
    // Les étiquettes s'écartent doucement au lieu de se recouvrir
    for (let q = 0; q < 14; q++) {
      for (let i = 0; i < tous.length; i++) for (let j = i + 1; j < tous.length; j++) {
        const a = tous[i], b = tous[j], dx = b.px - a.px, dy = b.py - a.py, ex = (a.w + b.w) / 2 + 3 - Math.abs(dx), ey = (a.h + b.h) / 2 + 2 - Math.abs(dy); if (ex <= 0 || ey <= 0) continue;
        if (ex < ey) { const m = (dx < 0 ? -1 : 1) * ex / 2; a.px -= m; b.px += m; } else { const m = (dy < 0 ? -1 : 1) * ey / 2; a.py -= m; b.py += m; }
      }
      for (const l of tous) { l.px = Math.min(L - l.w / 2 - 2, Math.max(l.w / 2 + 2, l.px)); l.py = Math.min(H - l.h / 2 - 2, Math.max(l.h / 2 + 2, l.py)); }
    }
    for (const l of tous) { // un léger retard gomme les petits sauts
      if (l.sx == null || !o.anime) { l.sx = l.px; l.sy = l.py; } else { l.sx += (l.px - l.sx) * .3; l.sy += (l.py - l.sy) * .3; }
      l.e.style.transform = `translate(${(l.sx - l.w / 2).toFixed(1)}px,${(l.sy - l.h / 2).toFixed(1)}px)`;
    }
  }
  const enMouvement = () => horloge - debut < 4 || (horloge > t0 && horloge - t0 < attenteJaune() + 2.4);
  /** Où en est l'explication : début, notes, seuil (la première fois), bilan, fin. L'application écrit le texte qui va avec. */
  function annoncer() { const s = horloge - t0, p = s < 0 ? 'debut' : s >= attenteJaune() + 3.6 ? 'fin' : s >= attenteJaune() ? 'bilan' : premier && s >= attenteSeuil() ? 'seuil' : 'notes'; if (p !== phase) { phase = p; o.etape(p); } }
  function dessiner() { if (enMouvement() || change) { placer(); change = enMouvement(); } viser(); R.render(scene, cam); etiqueter(); annoncer(); }
  function pas(h) {
    image = 0; if (fini) return; if (!boite.isConnected) return arreter();
    const dt = (h - dernier) / 1000;
    if (dt > .03) {
      dernier = h; horloge += Math.min(dt, .25);
      // Téléphone lent : on allège l'image plutôt que de saccader
      if (dt > .075 && dt < 3) { if (++lents === 12) { R.shadowMap.enabled = false; soleil.castShadow = false; for (const m of [blocs, manques, corps, tetes, sol]) m.material.needsUpdate = true; finesse = Math.min(finesse, 1.25); R.setPixelRatio(finesse); taille(); } } else if (lents < 12) lents = Math.max(0, lents - 1);
      dessiner();
    }
    relancer();
  }
  function relancer() { if (!image && !fini && vu && !document.hidden && o.anime) image = requestAnimationFrame(h => { if (h - dernier > 3000) dernier = h - 33; pas(h); }); }
  function taille() { L = boite.clientWidth; H = boite.clientHeight; if (!L || !H) return; R.setSize(L, H, false); cam.aspect = L / H; cam.updateProjectionMatrix(); noms.forEach(l => { l.w = 0; }); change = true; dessiner(); }
  const mesure = new ResizeObserver(taille); mesure.observe(boite);
  const oeil = new IntersectionObserver(l => { vu = l.at(-1).isIntersecting; relancer(); }); oeil.observe(boite); document.addEventListener('visibilitychange', relancer);

  /* ---- Le doigt fait tourner la carte ; un toucher choisit la province ---- */
  let doigt = null; const rayon = new T.Raycaster(), point = new T.Vector2();
  toile.addEventListener('pointerdown', e => { doigt = { x: e.clientX, y: e.clientY, a: angle, g: false }; });
  const glisser = e => { if (!doigt) return; const dx = e.clientX - doigt.x; if (Math.abs(dx) > 6) doigt.g = true; if (doigt.g) { angle = doigt.a - dx * .009; if (!o.anime) dessiner(); } };
  const lacher = e => { if (doigt && !doigt.g && e.type === 'pointerup' && e.target === toile && Math.hypot(e.clientX - doigt.x, e.clientY - doigt.y) < 8) { const b = toile.getBoundingClientRect(); point.set((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2); rayon.setFromCamera(point, cam); blocs.boundingSphere = manques.boundingSphere = null; const t = rayon.intersectObjects([blocs, manques])[0]; if (t) o.toucher(cases[t.instanceId].p); } doigt = null; };
  addEventListener('pointermove', glisser); addEventListener('pointerup', lacher); addEventListener('pointercancel', lacher);
  toile.addEventListener('webglcontextlost', e => { e.preventDefault(); if (!fini) { arreter(); if (o.perdu) o.perdu(); } });

  function arreter() {
    if (fini) return; fini = true; cancelAnimationFrame(image); mesure.disconnect(); oeil.disconnect(); document.removeEventListener('visibilitychange', relancer);
    removeEventListener('pointermove', glisser); removeEventListener('pointerup', lacher); removeEventListener('pointercancel', lacher);
    scene.traverse(x => { if (x.geometry) x.geometry.dispose(); if (x.material) x.material.dispose(); }); R.dispose(); R.forceContextLoss();
  }
  taille(); relancer();
  return {
    /** notes = { province: note sur 100 }. La première fois, la carte se construit puis tout s'explique pas à pas. */
    montrer(notes) {
      if (t0 !== Infinity) { const h = Object.fromEntries(noms.map(l => [l.n, etat(l.n, .5).n])); avait = horloge - t0 > attenteJaune(); seuilVu = 1; premier = false; de = h; t0 = horloge; } else t0 = Math.max(horloge, debut + 3.3);
      vers = { ...vides(), ...notes }; change = true; phase = '';
      if (!o.anime) { horloge = t0 + 30; dessiner(); } else relancer();
    },
    rejouer() { de = vides(); vers = vides(); avait = false; premier = true; seuilVu = 0; t0 = Infinity; debut = horloge; angle = 0; change = true; relancer(); },
    choisir(p) { choisie = p || ''; if (!o.anime) dessiner(); },
    arreter
  };
}
