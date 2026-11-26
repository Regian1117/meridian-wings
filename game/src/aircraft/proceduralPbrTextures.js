import * as THREE from '../../vendor/three.module.min.js';

export function createProceduralPbrTextures() {
  const mk = (w, h, fn, rep = 0) => {
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; fn(cv.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
    if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; if (rep > 1) t.repeat.set(rep, rep); }
    return t;
  };
  const rad = (st) => mk(128, 128, (c, w) => {
    const g = c.createRadialGradient(w / 2, w / 2, 2, w / 2, w / 2, w / 2);
    st.forEach(([o, cl]) => g.addColorStop(o, cl)); c.fillStyle = g; c.fillRect(0, 0, w, w);
  });
  const fac = (bg, sp, a, b, mod, thr) => mk(256, 256, (c, w, h) => {
    c.fillStyle = bg; c.fillRect(0, 0, w, h);
    for (let y = 10; y < h; y += 16) {
      c.fillStyle = sp; c.fillRect(0, y - 3, w, 3);
      for (let x = 8; x < w; x += 18) if (((x * 13 + y * 29) % mod) < thr) {
        c.fillStyle = (x + y) % 5 === 0 ? a : b; c.fillRect(x, y, 12, 6);
      }
    }
  }, 1);
  return {
    runway: mk(1024, 256, (c, w, h) => {
      c.fillStyle = '#252c38'; c.fillRect(0, 0, w, h); c.fillStyle = '#f8fafc';
      c.fillRect(0, 10, w, 5); c.fillRect(0, h - 15, w, 5);
      for (let x = 70; x < w - 165; x += 56) c.fillRect(x, h / 2 - 3, 32, 6);
      for (let y = 26; y < h - 26; y += 26) c.fillRect(w - 58, y, 42, 14);
      c.save(); c.translate(w - 92, h / 2); c.rotate(-Math.PI / 2); c.font = 'bold 46px Consolas,monospace';
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('27', 0, 0); c.restore();
      c.fillStyle = 'rgba(12,16,22,.58)'; c.fillRect(w - 270, h / 2 - 22, 140, 12); c.fillRect(w - 270, h / 2 + 10, 140, 12);
    }),
    skylineNight: fac('#10192b', '#1b2a41', '#fde68a', '#f5e6c8', 19, 4),
    skylineCool: fac('#0c1b30', '#172c47', '#bae6fd', '#f8fafc', 17, 4),
    skylineDay: fac('#526378', '#3d4c5e', '#f5e6c8', '#2b3a4f', 11, 2),
    terrain: mk(256, 256, (c, w, h) => {
      c.fillStyle = '#e5e7eb'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 1400; i++) { c.fillStyle = i % 2 ? 'rgba(255,255,255,.025)' : 'rgba(15,23,42,.025)'; c.fillRect((i * 1973 + 17) % w, (i * 3571 + 43) % h, 3, 2); }
    }, 10),
    propDisc: rad([[0, 'rgba(248,250,252,.45)'], [.75, 'rgba(203,213,225,.22)'], [.93, 'rgba(240,78,35,.52)'], [1, 'rgba(240,78,35,0)']]),
    smoke: rad([[0, 'rgba(248,250,252,.85)'], [.45, 'rgba(226,232,240,.45)'], [1, 'rgba(226,232,240,0)']]),
    halo: rad([[0, 'rgba(255,255,255,.95)'], [.35, 'rgba(255,255,255,.45)'], [1, 'rgba(255,255,255,0)']]),
    decalMW04: mk(256, 64, (c, w, h) => {
      c.fillStyle = '#f4f6f8'; c.fillRect(0, 0, w, h); c.fillStyle = '#f04e23'; c.fillRect(0, h - 14, w, 14);
      c.fillStyle = '#1b2b48'; c.font = 'bold 38px Consolas,monospace'; c.textAlign = 'center'; c.fillText('MW-04', w / 2, 38);
    }),
  };
}
