import * as THREE from '../../vendor/three.module.min.js';

export function createHarborLighthouse(scene) {
  const g = new THREE.Group(); g.position.set(640, 20, 235);
  const M = THREE.Mesh, C = THREE.CylinderGeometry, S = THREE.MeshStandardMaterial;
  const add = (m, x, y, z) => { m.position.set(x, y, z); return m; };
  const beam = add(new M(new THREE.ConeGeometry(26, 220, 14, 1, true), new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: .24, depthWrite: false, side: THREE.DoubleSide })), 110, 26, 0);
  beam.rotation.z = Math.PI / 2;
  const piv = new THREE.Group(); piv.rotation.y = -2.35; piv.add(beam);
  g.add(
    add(new M(new C(4.2, 5.8, 24, 12), new S({ color: 0xf8fafc, roughness: .45 })), 0, 12, 0),
    add(new M(new C(4.6, 5.1, 7.5, 12), new S({ color: 0xef4444, roughness: .45 })), 0, 13, 0),
    add(new M(new C(3.5, 3.5, 4.4, 10), new THREE.MeshBasicMaterial({ color: 0xfef08a })), 0, 26, 0),
    piv,
  );
  scene.add(g);
  const bts = [[430, -90], [490, -145], [560, -70], [380, 120], [510, 140], [320, -175], [610, -210], [260, 165]];
  const hulls = new THREE.InstancedMesh(new THREE.BoxGeometry(2.6, 1.2, 7.2), new S({ color: 0xf8fafc, roughness: .5 }), bts.length);
  const sails = new THREE.InstancedMesh(new THREE.ConeGeometry(2.2, 7.5, 3), new S({ color: 0xfef3c7, roughness: .7 }), bts.length);
  const d = new THREE.Object3D();
  bts.forEach(([x, z], i) => {
    d.position.set(x, .6, z); d.rotation.y = i * .8; d.updateMatrix(); hulls.setMatrixAt(i, d.matrix);
    d.position.set(x, 4.6, z); d.updateMatrix(); sails.setMatrixAt(i, d.matrix);
  });
  scene.add(hulls, sails);
  [[420, -205, 0x34d399], [480, -165, 0xef4444], [540, -125, 0x34d399], [360, -140, 0xef4444]]
    .forEach(([x, z, c]) => scene.add(add(new M(new THREE.SphereGeometry(1.1, 8, 8), new THREE.MeshBasicMaterial({ color: c })), x, 1.4, z)));
  return { update(t) { piv.rotation.y = -2.35 + t * .55; } };
}
