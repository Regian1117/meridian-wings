import * as THREE from '../../vendor/three.module.min.js';

export function buildWingsAndControlSurfaces(mats) {
  const g = new THREE.Group(), B = THREE.BoxGeometry;
  const bx = (w, h, d, m, x, y, z, rz = 0) => {
    const o = new THREE.Mesh(new B(w, h, d), m); o.position.set(x, y, z); o.rotation.z = rz; o.castShadow = true; g.add(o);
  };
  bx(5.8, .14, 1.65, mats.ivory, -3.15, .42, -.2, -.04); bx(5.8, .14, 1.65, mats.ivory, 3.15, .42, -.2, .04);
  bx(.75, .16, 1.4, mats.vermilion, -6.05, .52, -.1); bx(.75, .16, 1.4, mats.vermilion, 6.05, .52, -.1);
  bx(4.1, .1, 1.05, mats.navy, 0, .28, 4.15);
  const sg = new THREE.CylinderGeometry(.045, .045, 2.25, 6);
  [[-1.72, 1.24], [1.72, -1.24]].forEach(([x, rz]) => {
    const s = new THREE.Mesh(sg, mats.gunmetal); s.position.set(x, .04, -.2); s.rotation.z = rz; g.add(s);
  });
  const piv = (x, y, z, w, d, m) => {
    const p = new THREE.Group(); p.position.set(x, y, z);
    const s = new THREE.Mesh(new B(w, .08, d), m); s.position.z = d * .42; p.add(s); g.add(p); return p;
  };
  const aL = piv(-4.6, .44, .62, 2.1, .42, mats.vermilion), aR = piv(4.6, .44, .62, 2.1, .42, mats.vermilion);
  const fL = piv(-2, .36, .62, 2.3, .48, mats.navy), fR = piv(2, .36, .62, 2.3, .48, mats.navy);
  const el = piv(0, .28, 4.65, 3.8, .42, mats.vermilion);
  function updateSurfaces(ac, c) {
    const a = c.roll * .42, f = -(ac.flapsDeg * Math.PI) / 180;
    aL.rotation.x = a; aR.rotation.x = -a; fL.rotation.x = fR.rotation.x = f; el.rotation.x = -c.pitch * .4;
  }
  return {
    group: g,
    updateSurfaces,
  };
}
