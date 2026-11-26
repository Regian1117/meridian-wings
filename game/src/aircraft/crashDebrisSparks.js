import * as THREE from '../../vendor/three.module.min.js';

export function createCrashDebrisSparks(scene) {
  const N = 24, geo = new THREE.BoxGeometry(.08, .08, 1.35), sp = [];
  for (let i = 0; i < N; i++) {
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: .92 }));
    m.visible = false; scene.add(m);
    sp.push({ m, life: 0, vx: 0, vy: 0, vz: 0 });
  }
  let cur = 0;
  function emitSparks(x, y, z, n = 10) {
    for (let i = 0; i < n; i++) {
      const s = sp[cur++ % N];
      s.life = .75 + Math.random() * .55;
      s.vx = 4 + Math.random() * 14;
      s.vy = 1.8 + Math.random() * 5.2;
      s.vz = (Math.random() - .5) * 6.5;
      s.m.position.set(x, y, z);
      s.m.rotation.set(-.2, Math.atan2(s.vx, s.vz), 0);
      s.m.visible = true;
      s.m.material.color.setHex(i % 2 ? 0xfef08a : 0xfb923c);
    }
  }
  function update(dt) {
    for (const s of sp) {
      if (s.life <= 0) continue;
      s.life -= dt;
      if (s.life <= 0) { s.m.visible = false; continue; }
      s.vy -= 14 * dt;
      s.m.position.x += s.vx * dt;
      s.m.position.y = Math.max(14.1, s.m.position.y + s.vy * dt);
      s.m.position.z += s.vz * dt;
    }
  }
  return { emitSparks, update };
}
