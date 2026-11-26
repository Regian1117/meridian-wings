import * as THREE from '../../vendor/three.module.min.js';

export function buildFuselageAssembly(mats, tex) {
  const g = new THREE.Group(), V = THREE.Vector2, M = THREE.Mesh, B = THREE.BoxGeometry;
  const pts = [[.01, -4.6], [.42, -4.1], [.68, -2.6], [.76, -.8], [.72, 1], [.48, 2.8], [.22, 4.4], [.02, 4.7]].map(([x, y]) => new V(x, y));
  const lth = new THREE.LatheGeometry(pts, 18); lth.rotateX(Math.PI / 2);
  const body = new M(lth, mats.ivory); body.castShadow = true; g.add(body);
  const add = (geo, mat, x, y, z, rx = 0) => {
    const m = new M(geo, mat); m.position.set(x, y, z); if (rx) m.rotation.x = rx; g.add(m); return m;
  };
  add(new THREE.CylinderGeometry(.46, .64, 1.5, 16), mats.navy, 0, -.02, -3.55, Math.PI / 2);
  add(new B(.44, .26, 1.1), mats.gunmetal, 0, -.52, -3.1);
  add(new B(1.54, .16, 4.8), mats.vermilion, 0, .05, .2);
  if (tex?.decalMW04) add(new B(1.16, .34, 1.85), new THREE.MeshStandardMaterial({ map: tex.decalMW04, roughness: .35 }), 0, .08, 1.75);
  const can = add(new THREE.SphereGeometry(.62, 16, 12), mats.canopy, 0, .56, -.45);
  can.scale.set(.92, .68, 2.15);
  add(new B(.14, 1.7, 1.45), mats.navy, 0, .95, 3.85, -.22);
  const rudderPivot = new THREE.Group(); rudderPivot.position.set(0, .95, 4.55);
  const rud = new M(new B(.1, 1.55, .62), mats.vermilion); rud.position.z = .28;
  rudderPivot.add(rud); g.add(rudderPivot);
  return {
    group: g,
    rudderPivot,
  };
}
