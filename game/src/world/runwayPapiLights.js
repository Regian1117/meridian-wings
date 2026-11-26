import * as THREE from '../../vendor/three.module.min.js';

export function createRunwayPapiLights(scene, tex) {
  const pMs = [], eMs = [], lG = new THREE.BoxGeometry(2, 1.2, 2);
  const halo = (c, sc) => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({
      map: tex?.halo || null, color: c, transparent: true, opacity: .72, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    sp.scale.set(sc, sc, 1); return sp;
  };
  for (let i = 0; i < 4; i++) {
    const c = i < 2 ? 0xf8fafc : 0xff3b30, l = new THREE.Mesh(lG, new THREE.MeshBasicMaterial({ color: c })), h = halo(c, 6.2);
    l.position.set(240, 14.9, 25 + i * 3.8); l.add(h); scene.add(l); pMs.push({ l, h });
  }
  const eG = new THREE.SphereGeometry(.6, 6, 6);
  for (let x = -360; x <= 310; x += 50) for (const z of [-19.5, 19.5]) {
    const c = x > 285 ? 0x34d399 : 0xfbbf24, m = new THREE.Mesh(eG, new THREE.MeshBasicMaterial({ color: c }));
    m.position.set(x, 14.6, z); m.add(halo(c, 4.8)); scene.add(m); eMs.push(m);
  }
  return {
    update(lamps, mode) {
      for (let i = 0; i < 4; i++) {
        const hx = (lamps[i] || 'W') === 'W' ? 0xf8fafc : 0xff3b30;
        pMs[i].l.material.color.setHex(hx); pMs[i].h.material.color.setHex(hx);
      }
      const s = mode === 'golden' ? .95 : 1.35;
      for (const m of eMs) m.scale.setScalar(s);
    },
  };
}
