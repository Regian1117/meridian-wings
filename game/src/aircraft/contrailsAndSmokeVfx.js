import * as THREE from '../../vendor/three.module.min.js';

export function createContrailsAndSmokeVfx(scene, tex) {
  const { Sprite, SpriteMaterial, BufferGeometry, BufferAttribute, Line, LineBasicMaterial, Vector3 } = THREE;
  const puffs = [], N = 12, pL = Array.from({ length: N }, () => new Vector3()), pR = Array.from({ length: N }, () => new Vector3());
  for (let i = 0; i < 24; i++) {
    const sp = new Sprite(new SpriteMaterial({ map: tex?.smoke || null, color: 0xf1f5f9, transparent: true, opacity: .65, depthWrite: false }));
    sp.visible = false; scene.add(sp); puffs.push({ sp, life: 0, max: 1.6, vx: 0, vy: 0, vz: 0 });
  }
  let cur = 0;
  const mk = () => {
    const l = new Line(new BufferGeometry().setAttribute('position', new BufferAttribute(new Float32Array(N * 3), 3)),
      new LineBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: .45 }));
    l.frustumCulled = false; scene.add(l); return l;
  };
  const lL = mk(), lR = mk();
  const tips = (ac) => {
    const c = Math.cos(ac.roll), rx = Math.cos(ac.yaw) * c * 6.2, ry = -Math.sin(ac.roll) * 6.2, rz = -Math.sin(ac.yaw) * c * 6.2;
    return [new Vector3(ac.x - rx, ac.y + .52 - ry, ac.z - rz), new Vector3(ac.x + rx, ac.y + .52 + ry, ac.z + rz)];
  };
  const sync = (v) => {
    lL.visible = lR.visible = v; if (!v) return;
    const aL = lL.geometry.attributes.position, aR = lR.geometry.attributes.position;
    for (let i = 0; i < N; i++) { aL.setXYZ(i, pL[i].x, pL[i].y, pL[i].z); aR.setXYZ(i, pR[i].x, pR[i].y, pR[i].z); }
    aL.needsUpdate = aR.needsUpdate = true;
  };
  const spawnTireSmoke = (x, y, z, n = 4) => {
    for (let i = 0; i < n; i++) {
      const s = puffs[cur++ % 24], rnd = () => Math.random() - .5;
      s.life = s.max = 1.6; s.vx = rnd() * 3.5; s.vy = .8 + Math.random() * 1.4; s.vz = rnd() * 3.5;
      s.sp.position.set(x + rnd() * 2, y + .45, z + rnd() * 1.8); s.sp.visible = true; s.sp.scale.set(2.2, 2.2, 1);
    }
  };
  return {
    seedContrails(ac) {
      const [l, r] = tips(ac), fv = new Vector3(-Math.sin(ac.yaw), 0, -Math.cos(ac.yaw));
      for (let i = 0; i < N; i++) { pL[i].copy(l).addScaledVector(fv, -i * 2.2); pR[i].copy(r).addScaledVector(fv, -i * 2.2); }
      sync(true);
    },
    spawnTireSmoke,
    update(ac, dt, frozen = false) {
      const show = !ac.onGround && ac.airspeed > 36;
      if (!frozen && show) { for (let i = N - 1; i > 0; i--) { pL[i].copy(pL[i - 1]); pR[i].copy(pR[i - 1]); } const [l, r] = tips(ac); pL[0].copy(l); pR[0].copy(r); }
      sync(show);
      if (ac.onRunway && ac.airspeed > 22 && Math.random() < .35) spawnTireSmoke(ac.x, 14.3, ac.z, 1);
      for (const p of puffs) {
        if (p.life <= 0) continue; p.life -= dt; if (p.life <= 0) { p.sp.visible = false; continue; }
        p.sp.position.x += p.vx * dt; p.sp.position.y += p.vy * dt; p.sp.position.z += p.vz * dt;
        const t = 1 - p.life / p.max, sc = 2 + t * 4.2; p.sp.scale.set(sc, sc, 1); p.sp.material.opacity = (1 - t) * .62;
      }
    },
  };
}
