import * as THREE from '../../vendor/three.module.min.js';

export function createCrashDebrisSparks(scene) {
  const poolSize = 24;
  const sparkGeo = new THREE.BoxGeometry(0.28, 0.28, 0.8);
  const sparks = [];
  for (let i = 0; i < poolSize; i++) {
    const m = new THREE.Mesh(sparkGeo, new THREE.MeshBasicMaterial({ color: 0xfbbf24 }));
    m.visible = false;
    scene.add(m);
    sparks.push({ mesh: m, life: 0, vx: 0, vy: 0, vz: 0 });
  }
  let cursor = 0;

  function emitSparks(x, y, z, count = 10) {
    for (let i = 0; i < count; i++) {
      const s = sparks[cursor % poolSize];
      cursor++;
      s.life = 0.8 + Math.random() * 0.6;
      s.vx = (Math.random() - 0.3) * 14;
      s.vy = 2.5 + Math.random() * 7;
      s.vz = (Math.random() - 0.5) * 10;
      s.mesh.position.set(x, y, z);
      s.mesh.visible = true;
      s.mesh.material.color.setHex(i % 2 ? 0xfbbf24 : 0xf97316);
    }
  }

  function update(dt) {
    for (const s of sparks) {
      if (s.life <= 0) continue;
      s.life -= dt;
      if (s.life <= 0) {
        s.mesh.visible = false;
        continue;
      }
      s.vy -= 14 * dt;
      s.mesh.position.x += s.vx * dt;
      s.mesh.position.y = Math.max(14.1, s.mesh.position.y + s.vy * dt);
      s.mesh.position.z += s.vz * dt;
    }
  }

  return { emitSparks, update };
}
