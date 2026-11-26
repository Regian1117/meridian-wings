import * as THREE from '../../vendor/three.module.min.js';

export function createContrailsAndSmokeVfx(scene) {
  const poolSize = 28;
  const smokeGeo = new THREE.IcosahedronGeometry(1.1, 1);
  const smokeMat = new THREE.MeshBasicMaterial({ color: 0xf1f5f9, transparent: true, opacity: 0.58, depthWrite: false });
  const puffs = [];
  for (let i = 0; i < poolSize; i++) {
    const m = new THREE.Mesh(smokeGeo, smokeMat.clone());
    m.visible = false;
    scene.add(m);
    puffs.push({ mesh: m, life: 0, maxLife: 1.8, vx: 0, vy: 0, vz: 0 });
  }
  let cursor = 0;

  function spawnTireSmoke(x, y, z, count = 4) {
    for (let i = 0; i < count; i++) {
      const slot = puffs[cursor % poolSize];
      cursor++;
      slot.life = 1.6;
      slot.maxLife = 1.6;
      slot.vx = (Math.random() - 0.5) * 4;
      slot.vy = 1.2 + Math.random() * 1.6;
      slot.vz = (Math.random() - 0.5) * 4;
      slot.mesh.position.set(x + (Math.random() - 0.5) * 2.4, y + 0.5, z + (Math.random() - 0.5) * 2.2);
      slot.mesh.visible = true;
      slot.mesh.scale.setScalar(0.8);
    }
  }

  function update(ac, dt) {
    if (ac.onRunway && ac.airspeed > 22 && Math.random() < 0.35) {
      spawnTireSmoke(ac.x, 14.3, ac.z, 1);
    }
    for (const p of puffs) {
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.mesh.visible = false;
        continue;
      }
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      const t = 1 - p.life / p.maxLife;
      p.mesh.scale.setScalar(0.8 + t * 2.6);
      p.mesh.material.opacity = (1 - t) * 0.55;
    }
  }

  return { spawnTireSmoke, update };
}
