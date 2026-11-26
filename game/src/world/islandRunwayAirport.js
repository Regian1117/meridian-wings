import * as THREE from '../../vendor/three.module.min.js';

export function createIslandRunwayAirport(scene, tex) {
  const grp = new THREE.Group(), std = (c, r = .7) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
  const B = THREE.BoxGeometry, C = THREE.CylinderGeometry;
  const add = (g, m, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); grp.add(o); return o;
  };
  add(new B(730, 14, 52), std(0x262b33, .9), -30, 7, 0);
  add(new B(700, .4, 38), new THREE.MeshStandardMaterial({ map: tex.runway, roughness: .78 }), -30, 14.08, 0).receiveShadow = true;
  add(new B(210, .35, 76), std(0x334155, .85), -70, 14.02, -56).receiveShadow = true;
  const bayM = new THREE.MeshBasicMaterial({ color: 0xfde68a });
  for (const hx of [-110, -52]) {
    add(new B(44, 15, 28), std(0x475569, .6), hx, 21.5, -78);
    add(new C(14, 14, 46, 12, 1, false, 0, Math.PI), std(0x1e293b, .5), hx, 29, -78, 0, Math.PI / 2, Math.PI / 2);
    add(new THREE.PlaneGeometry(34, 11), bayM, hx, 20, -63.8);
  }
  add(new B(58, 12, 22), std(0x334155, .4), 22, 20, -76);
  add(new B(54, 6.5, 22.4), bayM, 22, 20.5, -76);
  add(new C(3.4, 4.6, 30, 8), std(0xcbd5e1, .6), 62, 29, -72);
  add(new C(6.4, 4.4, 5.2, 8), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: .65 }), 62, 46.2, -72);
  const beam = new THREE.Mesh(new THREE.ConeGeometry(16, 140, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: .16, depthWrite: false, side: THREE.DoubleSide }));
  beam.rotation.z = Math.PI / 2; beam.position.set(70, 0, 0);
  const piv = new THREE.Group(); piv.position.set(62, 49.5, -72); piv.add(beam); grp.add(piv);
  add(new C(.18, .22, 9, 6), std(0xe2e8f0), 250, 18.5, -28);
  const sock = add(new THREE.ConeGeometry(.9, 3.8, 8, 1, true), new THREE.MeshStandardMaterial({ color: 0xf97316, side: THREE.DoubleSide }), 250, 22.8, -26.2, 0, 0, -Math.PI / 2);
  scene.add(grp);
  return {
    update(t, xw) {
      sock.rotation.y = Math.sin(t * 3.8) * .14 + Math.min(.6, xw * .03);
      piv.rotation.y = -.6 + t * .65;
    },
  };
}
