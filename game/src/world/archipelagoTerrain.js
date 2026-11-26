import * as THREE from '../../vendor/three.module.min.js';
import { createRng } from '../core/rng.js';
import { clamp, smoothstep } from '../core/mathUtils.js';

export function createArchipelagoTerrain(scene, tex, seed = 1) {
  const { PlaneGeometry: PG, BufferAttribute: BA, Mesh, InstancedMesh: IM, MeshStandardMaterial: SM, MeshBasicMaterial: BM, CylinderGeometry: CG, ConeGeometry: CN, IcosahedronGeometry: IG, DodecahedronGeometry: DG, BoxGeometry: BG, Object3D, Color } = THREE;
  const rng = createRng(seed + 17), std = (c, r = .86) => new SM({ color: c, roughness: r });
  const h0 = (x, z, cx, cz, rx, rz, a, o = 3) => {
    const d = Math.hypot((x - cx) / rx, (z - cz) / rz);
    return d < 1.25 ? (1 - smoothstep(.58, 1.12, d)) * (a + rng.fbm2D(x * .004, z * .004, o) * a) : -4;
  };
  function sampleHeight(x, z) {
    const rm = (1 - smoothstep(318, 342, x)) * smoothstep(-408, -378, x) * (1 - smoothstep(22, 34, z)) * smoothstep(-66, -50, z);
    const h = Math.max(h0(x, z, -100, -150, 430, 165, 18), h0(x, z, -25, -18, 360, 52, 8, 2),
      h0(x, z, -120, -390, 480, 220, 14), h0(x, z, 420, -350, 220, 180, 11, 2), h0(x, z, 640, 235, 130, 120, 22, 2));
    return clamp(rm > .05 ? h * (1 - rm) + 14 * rm : h, -4, 180);
  }
  const geo = new PG(2800, 2800, 120, 120); geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position, col = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), y = sampleHeight(x, z), n = rng.fbm2D(x * .009, z * .009, 2);
    const sl = Math.hypot(sampleHeight(x + 8, z) - y, sampleHeight(x, z + 8) - y) / 8, sh = 1 - Math.min(.25, sl * .4);
    pos.setY(i, y);
    const c = (sl > .36 || y > 26) ? [.4 + n * .1, .41 + n * .08, .43 + n * .06]
      : y > 4 ? (n > .18 ? [.32 * sh, .46 * sh, .2] : n > -.08 ? [.38 * sh, .44 * sh, .22] : [.16, .3, .18])
      : y > .35 ? [.84, .76, .59] : [.1, .29, .36];
    col[i * 3] = c[0]; col[i * 3 + 1] = c[1]; col[i * 3 + 2] = c[2];
  }
  geo.setAttribute('color', new BA(col, 3)); geo.computeVertexNormals();
  const msh = new Mesh(geo, new SM({ vertexColors: true, map: tex.terrain, roughness: .92 }));
  msh.receiveShadow = true; scene.add(msh);

  const d = new Object3D(), clr = new Color(); d.rotation.order = 'YXZ';
  const put = (im, i, x, y, z, sx = 1, sy = sx, sz = sx, rx = 0, ry = 0) => {
    d.position.set(x, y, z); d.scale.set(sx, sy, sz); d.rotation.set(rx, ry, 0);
    d.updateMatrix(); im.setMatrixAt(i, d.matrix);
  };
  const NP = 110, NB = 75, NS = 140, NC = 36;
  const pTr = new IM(new CG(.38, .58, 5, 6), std(0x423026), NP), p1 = new IM(new CN(3.6, 5.5, 7), std(0x1b3622), NP), p2 = new IM(new CN(2.7, 5.2, 7), std(0x224229), NP), p3 = new IM(new CN(1.7, 4.6, 7), std(0x294f30), NP);
  const bTr = new IM(new CG(.35, .52, 4.4, 6), std(0x4b382a), NB), b1 = new IM(new IG(2.8, 1), std(0x3c6628), NB), b2 = new IM(new IG(2.1, 1), std(0x4e7a30), NB);
  const shr = new IM(new DG(1.4, 0), new SM({ roughness: .9 }), NS), wal = new IM(new BG(6.8, 5.2, 8.4), new SM({ roughness: .75 }), NC);
  const rfs = new IM(new CG(4, 4, 8.8, 3), new SM({ roughness: .7 }), NC), win = new IM(new BG(7, 1.4, 5.6), new BM({ color: 0xffd584 }), NC);

  let pi = 0, bi = 0, si = 0, ci = 0, t = 0;
  while ((pi < NP || bi < NB) && t++ < 2200) {
    const x = rng.range(-560, 740), z = rng.range(-300, 290);
    if (x > -405 && x < 348 && z > -115 && z < 36) continue;
    const h = sampleHeight(x, z), g = rng.fbm2D(x * .012, z * .012, 2);
    if (h > 5 && h < 42 && g > -.02) {
      const s = rng.range(.75, 1.45), ry = rng.range(0, 6.2);
      if (pi < NP && (g < .22 || bi >= NB)) {
        [[pTr, 2.2], [p1, 5], [p2, 7.6], [p3, 10]].forEach(([im, oy]) => put(im, pi, x, h + oy * s, z, s, s, s, 0, ry));
        pi++;
      } else if (bi < NB) {
        put(bTr, bi, x, h + 2 * s, z, s, s, s, 0, ry);
        put(b1, bi, x, h + 5.2 * s, z, s * 1.15, s * .85, s * 1.1, 0, ry);
        put(b2, bi++, x + 1.1 * s, h + 6.4 * s, z - .7 * s, s * .85, s * .75, s * .85, 0, ry);
      }
    }
  }
  for (t = 0; si < NS && t++ < 1500;) {
    const x = rng.range(-540, 720), z = rng.range(-280, 280);
    if (x > -400 && x < 345 && z > -108 && z < 34) continue;
    const h = sampleHeight(x, z), s = rng.range(.7, 1.5);
    if (h > 4.2 && h < 28) {
      put(shr, si, x, h + .4 * s, z, s * 1.4, s * .55, s * 1.2, 0, rng.range(0, 6.2));
      clr.setHex([0x2f5229, 0x4d6b2d, 0x3a6128][si % 3]); shr.setColorAt(si++, clr);
    }
  }
  for (t = 0; ci < NC && t++ < 1600;) {
    const hl = ci >= 30, x = hl ? rng.range(560, 690) : rng.range(-360, 140), z = hl ? rng.range(185, 265) : rng.range(-230, -98);
    if (!hl && x > -200 && x < 110 && z > -105) continue;
    const h = sampleHeight(x, z), sl = Math.hypot(sampleHeight(x + 6, z) - h, sampleHeight(x, z + 6) - h) / 6;
    if (h > 6 && h < 28 && sl < .35) {
      const ry = rng.range(-.4, .4) + (ci % 2) * 1.57;
      put(wal, ci, x, h + 2.5, z, 1, 1, 1, 0, ry); put(win, ci, x, h + 2.5, z, 1, 1, 1, 0, ry);
      clr.setHex([0xf2e8d5, 0xe2d9c8, 0xe8d5b7][ci % 3]); wal.setColorAt(ci, clr);
      put(rfs, ci, x, h + 6.4, z, 1, 1, 1, -Math.PI / 2, ry);
      clr.setHex(ci % 3 === 0 ? 0x334155 : 0xb85233); rfs.setColorAt(ci++, clr);
    }
  }
  pTr.count = p1.count = p2.count = p3.count = pi; bTr.count = b1.count = b2.count = bi; shr.count = si; wal.count = rfs.count = win.count = ci;
  scene.add(pTr, p1, p2, p3, bTr, b1, b2, shr, wal, rfs, win);
  return { sampleHeight };
}
