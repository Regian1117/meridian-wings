import * as THREE from '../../vendor/three.module.min.js';

export function createContrailsAndSmokeVfx(scene, tex) {
  const { Sprite, SpriteMaterial, BufferGeometry, BufferAttribute, Line, LineBasicMaterial, Vector3 } = THREE;
  const pts = [], N = 12, pL = Array.from({ length: N }, () => new Vector3()), pR = Array.from({ length: N }, () => new Vector3());
  const addP = (col, op, w) => {
    const sp = new Sprite(new SpriteMaterial({ map: tex?.smoke || null, color: col, transparent: true, opacity: op, depthWrite: false }));
    sp.visible = false; scene.add(sp); pts.push({ sp, life: 0, max: 1.6, vx: 0, vy: 0, vz: 0, w });
  };
  for (let i = 0; i < 24; i++) addP(0xf1f5f9, .65, 0);
  for (let i = 0; i < 10; i++) addP(0x64748b, .42, 1);
  let pC = 0, wC = 0;
  const mk = () => {
    const l = new Line(new BufferGeometry().setAttribute('position', new BufferAttribute(new Float32Array(N * 3), 3)), new LineBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: .45 }));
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
  const spW = (x, y, z, s0 = 1.6, op = .4) => {
    const w = pts[24 + (wC++ % 10)]; w.life = w.max = 1.2; w.vx = (Math.random() - .5) * 1.4; w.vy = .5 + Math.random() * .8; w.vz = (Math.random() - .5) * 1.4;
    w.sp.position.set(x, y, z); w.sp.scale.set(s0, s0, 1); w.sp.material.opacity = op; w.sp.visible = true;
  };
  const seedWearSmoke = (ac) => {
    const fx = -Math.sin(ac.yaw), fz = -Math.cos(ac.yaw);
    for (let i = 0; i < 5; i++) spW(ac.x - fx * (2 + i * 2.1), ac.y + .2 + i * .25, ac.z - fz * (2 + i * 2.1), 1.4 + i * .45, .42 - i * .06);
  };
  const spawnTireSmoke = (x, y, z, n = 4) => {
    for (let i = 0; i < n; i++) {
      const s = pts[pC++ % 24], rnd = () => Math.random() - .5;
      s.life = s.max = 1.6; s.vx = rnd() * 3.5; s.vy = .8 + Math.random() * 1.4; s.vz = rnd() * 3.5;
      s.sp.position.set(x + rnd() * 2, y + .45, z + rnd() * 1.8); s.sp.visible = true; s.sp.scale.set(2.2, 2.2, 1);
    }
  };
  return {
    seedContrails(ac) {
      const [l, r] = tips(ac), fv = new Vector3(-Math.sin(ac.yaw), 0, -Math.cos(ac.yaw));
      for (let i = 0; i < N; i++) { pL[i].copy(l).addScaledVector(fv, -i * 2.2); pR[i].copy(r).addScaledVector(fv, -i * 2.2); }
      sync(true); if (ac.airframe < 95) seedWearSmoke(ac);
    },
    seedWearSmoke, spawnTireSmoke,
    update(ac, dt, frozen = false) {
      const show = !ac.onGround && ac.airspeed > 36;
      if (!frozen && show) { for (let i = N - 1; i > 0; i--) { pL[i].copy(pL[i - 1]); pR[i].copy(pR[i - 1]); } const [l, r] = tips(ac); pL[0].copy(l); pR[0].copy(r); }
      sync(show);
      if (ac.onRunway && ac.airspeed > 22 && Math.random() < .35) spawnTireSmoke(ac.x, 14.3, ac.z, 1);
      if (!frozen && ac.airframe < 95 && Math.random() < .45) spW(ac.x + Math.sin(ac.yaw) * 2.6, ac.y - .05, ac.z + Math.cos(ac.yaw) * 2.6);
      for (const p of pts) {
        if (p.life <= 0) continue; p.life -= dt; if (p.life <= 0) { p.sp.visible = false; continue; }
        p.sp.position.x += p.vx * dt; p.sp.position.y += p.vy * dt; p.sp.position.z += p.vz * dt;
        const t = 1 - p.life / p.max, sc = 2 + t * 4.2; p.sp.scale.set(sc, sc, 1); p.sp.material.opacity = (1 - t) * (p.w ? .4 : .62);
      }
    },
  };
}
