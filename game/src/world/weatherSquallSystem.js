import * as THREE from '../../vendor/three.module.min.js';

export function createWeatherSquallSystem(scene) {
  const { BufferGeometry: BG, BufferAttribute: BA, Mesh: M, MeshBasicMaterial: BM, LineBasicMaterial: LM, LineSegments: LS, SphereGeometry: SG, CylinderGeometry: CG, BoxGeometry: BX, RingGeometry: RG, Group, Vector3, DoubleSide } = THREE;
  const N = 260, p = new Float32Array(N * 6), add = (pr, g, m, x = 0, y = 0, z = 0) => { const o = new M(g, m); o.position.set(x, y, z); pr.add(o); return o; };
  for (let i = 0; i < N; i++) {
    const x = (Math.random() - .5) * 95, y = (Math.random() - .5) * 60, z = (Math.random() - .5) * 95;
    p[i * 6] = x; p[i * 6 + 1] = y; p[i * 6 + 2] = z; p[i * 6 + 3] = x - 1.1; p[i * 6 + 4] = y - 3.4; p[i * 6 + 5] = z - 1.4;
  }
  const g = new BG().setAttribute('position', new BA(p, 3));
  const rain = new LS(g, new LM({ color: 0xe2e8f0, transparent: true, opacity: .62 }));
  const pts = [[530, 290, -180], [548, 232, -176], [526, 180, -172], [556, 126, -168], [534, 68, -166], [555, 10, -165]].map(([x, y, z]) => new Vector3(x, y, z));
  const bolt = new THREE.Line(new BG().setFromPoints(pts), new LM({ color: 0xf8fafc, transparent: true, opacity: .98 }));
  const glow = add(scene, new CG(2, .8, 280, 6), new BM({ color: 0xe0f2fe, transparent: true, opacity: .45 }), 542, 150, -172);
  const dGrp = new Group(), dRig = new Group(); dGrp.position.set(335, 0, 150);
  const cG = new SG(8.5, 12, 6, 0, Math.PI * 2, 0, Math.PI * .55), cP = cG.attributes.position, cC = new Float32Array(cP.count * 3);
  for (let i = 0; i < cP.count; i++) {
    const seg = Math.floor(((Math.atan2(cP.getZ(i), cP.getX(i)) + Math.PI) / (Math.PI * 2)) * 8) % 2;
    cC[i * 3] = .98; cC[i * 3 + 1] = seg ? .99 : .45; cC[i * 3 + 2] = seg ? 1 : .09;
  }
  cG.setAttribute('color', new BA(cC, 3));
  add(dRig, cG, new BM({ vertexColors: true, side: DoubleSide }), 0, 42);
  add(dRig, new BX(3.8, 2.6, 3.8), new BM({ color: 0xf59e0b }), 0, 29);
  add(dRig, new BX(4, .6, 4), new BM({ color: 0xf8fafc }), 0, 29);
  dRig.add(new LS(new BG().setAttribute('position', new BA(new Float32Array([6, 42, 0, 0, 30.3, 0, -6, 42, 0, 0, 30.3, 0, 0, 42, 6, 0, 30.3, 0, 0, 42, -6, 0, 30.3, 0]), 3)), new LM({ color: 0xe2e8f0 })));
  add(dGrp, new CG(2.6, 3.2, 3, 12), new BM({ color: 0xf97316 }), 0, 1.5);
  add(dGrp, new SG(1.4, 8, 8), new BM({ color: 0xfef08a }), 0, 3.4);
  const rW = add(dGrp, new RG(5.5, 8.5, 20), new BM({ color: 0xfef08a, transparent: true, opacity: .72, side: DoubleSide }), 0, .8);
  rW.rotation.x = -Math.PI / 2; dGrp.add(dRig);
  for (let i = 0; i < 6; i++) add(dGrp, new SG(1.8 + i * .45, 8, 6), new BM({ color: 0xfb923c, transparent: true, opacity: .6 - i * .08 }), i * 2.2, 2.5 + i * 3.4, -i * 1.4);
  rain.visible = bolt.visible = glow.visible = dGrp.visible = false;
  scene.add(rain, bolt, dGrp);
  return {
    update(ac, sq, dt, st) {
      const on = sq > .1; rain.visible = dGrp.visible = on;
      if (st && st.weather.frontEtaSec > 0) st.weather.frontEtaSec = Math.max(0, st.weather.frontEtaSec - dt);
      if (!on) { bolt.visible = glow.visible = false; return; }
      rain.position.set(ac.x, ac.y, ac.z);
      const a = g.attributes.position, t = st ? st.elapsed : 0;
      for (let i = 0; i < N; i++) {
        let y = a.getY(i * 2) - 62 * dt; if (y < -30) y += 60;
        const x = a.getX(i * 2), z = a.getZ(i * 2);
        a.setXYZ(i * 2, x, y, z); a.setXYZ(i * 2 + 1, x - 1.1, y - 3.4, z - 1.4);
      }
      a.needsUpdate = true; dRig.position.y = Math.sin(t * 1.4) * 1.2; dRig.rotation.z = Math.sin(t * 1.1) * .08;
      bolt.visible = glow.visible = st ? (st.frameCount < 4 || (st.elapsed % 4.5) < .35) : true;
    },
  };
}
