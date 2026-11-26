import * as THREE from '../../vendor/three.module.min.js';
import { createRng } from '../core/rng.js';

export function createCitySkylineDistrict(scene, tex, seed = 1) {
  const { BoxGeometry: BG, CylinderGeometry: CG, SphereGeometry: SG, Mesh, InstancedMesh: IM, MeshStandardMaterial: SM, MeshBasicMaterial: BM, Group, Object3D, Color } = THREE;
  const rng = createRng(seed + 109), fm = (m, col) => new SM({ map: tex.skylineDay, emissiveMap: m, emissive: new Color(col), emissiveIntensity: .14, roughness: .42, metalness: .35 });
  const wM = fm(tex.skylineNight, 0xfde68a), cM = fm(tex.skylineCool, 0x7dd3fc), dM = new SM({ color: 0x1e293b, roughness: .38, metalness: .45 });
  const rM = new SM({ color: 0x334155, roughness: .8, metalness: .2 }), acc = [0xfbbf24, 0x34d399, 0x38bdf8, 0xa78bfa].map((c) => new BM({ color: c }));
  const red = new BM({ color: 0xef4444 }), box = new BG(1, 1, 1), d = new Object3D(), col = new Color();
  const put = (im, i, x, y, z, sx = 1, sy = 1, sz = 1) => { d.position.set(x, y, z); d.scale.set(sx, sy, sz); d.updateMatrix(); im.setMatrixAt(i, d.matrix); };

  const hero = new Group(), sh = new Mesh(new CG(13, 21, 165, 8), [cM, rM, rM]), hC = new Mesh(new CG(9, 13, 24, 8), acc[2]), hS = new Mesh(new CG(1.2, 5, 36, 6), acc[3]), hB = new Mesh(new SG(2, 6, 6), red);
  hero.position.set(-150, 10, -335); sh.position.y = 82; hC.position.y = 176; hS.position.y = 204; hB.position.y = 223;
  for (let a = 0; a < 4; a++) { const f = new Mesh(new BG(1.2, 160, 2.2), acc[2]); f.position.set(Math.cos(a * Math.PI / 2) * 16.5, 82, Math.sin(a * Math.PI / 2) * 16.5); hero.add(f); }
  hero.add(sh, hC, hS, hB); scene.add(hero);

  const N = 60, NA = 10, NC = 16, fW = new IM(box, [wM, wM, rM, rM, wM, wM], 30), fC = new IM(box, [cM, cM, rM, rM, cM, cM], 20), fD = new IM(box, dM, 10);
  const crw = new IM(box, rM, N), spr = new IM(new CG(.3, .5, 1, 5), rM, 24), bcn = new IM(new SG(1.1, 6, 6), red, 24);
  const cyl = new IM(new CG(12, 14, 1, 10), [cM, rM, rM], NC), cRng = new IM(new CG(12.6, 12.6, 3, 10), acc[1], NC);
  const ad1 = new IM(box, [wM, wM, rM, rM, wM, wM], NA), ad2 = new IM(box, [cM, cM, rM, rM, cM, cM], NA), ad3 = new IM(box, acc[0], NA), ad4 = new IM(box, acc[1], NA);
  let wi = 0, ci = 0, di = 0, si = 0, a4 = 0, a3 = 0;
  for (let i = 0; i < N; i++) {
    const e = i >= 42, bx = e ? rng.range(260, 520) : rng.range(-480, 140), bz = e ? rng.range(-440, -242) : rng.range(-510, -245);
    const bw = rng.range(16, 33), bd = rng.range(16, 32), bh = e ? rng.range(36, 104) : rng.range(32, 134);
    if (i % 6 === 0 && di < 10) put(fD, di++, bx, 10 + bh * .5, bz, bw, bh, bd);
    else if (i % 5 < 2 && ci < 20) put(fC, ci++, bx, 10 + bh * .5, bz, bw, bh, bd);
    else if (wi < 30) { col.setHex(i % 2 ? 0xe2e8f0 : 0xcbd5e1); fW.setColorAt(wi, col); put(fW, wi++, bx, 10 + bh * .5, bz, bw, bh, bd); }
    put(crw, i, bx, 10 + bh + 4, bz, bw * .64, 8, bd * .64);
    if (bh > 78 && si < 24) { put(spr, si, bx, 10 + bh + 14, bz, 1, 14, 1); put(bcn, si++, bx, 10 + bh + 21, bz); }
  }
  for (let i = 0; i < NC; i++) {
    const x = -430 + i * 58 + rng.range(-10, 10), z = rng.range(-295, -245), h = rng.range(48, 102);
    put(cyl, i, x, 10 + h * .5, z, 1, h, 1); put(cRng, i, x, 10 + h + 1.5, z);
  }
  for (let i = 0; i < NA; i++) {
    const x = -380 + i * 92 + rng.range(-12, 12), z = rng.range(-395, -275), h = rng.range(68, 124);
    put(ad1, i, x, 10 + h * .28, z, 30, h * .56, 28); put(ad2, i, x, 10 + h * .76, z, 20, h * .4, 18);
    put(i % 2 ? ad3 : ad4, i % 2 ? a3++ : a4++, x, 10 + h * .99, z, 12, 10, 12);
  }
  fW.count = wi; fC.count = ci; fD.count = di; spr.count = bcn.count = si; ad3.count = a3; ad4.count = a4;
  scene.add(fW, fC, fD, crw, spr, bcn, cyl, cRng, ad1, ad2, ad3, ad4);
  for (let i = 0; i < 16; i++) { const l = new Mesh(new BG(48, 1.4, 2), acc[i % 2 ? 0 : 2]); l.position.set(-440 + i * 58, 11, -228); scene.add(l); }
  for (const px of [-260, -40, 290]) {
    const dk = new Mesh(new BG(20, 2, 46), rM), tl = new Mesh(new BG(14, 2, 4), acc[px < 0 ? 1 : 0]);
    dk.position.set(px, 2.5, -196); tl.position.set(px, 4.5, -180); scene.add(dk, tl);
  }
  return {
    update(m) {
      const day = m === 'golden';
      wM.map = day ? tex.skylineDay : tex.skylineNight; cM.map = day ? tex.skylineDay : tex.skylineCool;
      wM.emissiveIntensity = cM.emissiveIntensity = day ? .14 : m === 'twilight' ? .78 : .62;
      rM.color.setHex(day ? 0x475569 : 0x1e293b); wM.needsUpdate = cM.needsUpdate = true;
    },
  };
}
