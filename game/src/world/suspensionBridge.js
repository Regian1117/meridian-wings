import * as THREE from '../../vendor/three.module.min.js';

export function createSuspensionBridge(scene) {
  const g = new THREE.Group();
  const p1 = new THREE.Vector3(280, 40, -150), p2 = new THREE.Vector3(520, 40, -460);
  const sp = p1.distanceTo(p2), b = new THREE.Group(), B = THREE.BoxGeometry, M = THREE.Mesh;
  b.position.copy(p1).add(p2).multiplyScalar(.5);
  b.rotation.y = Math.atan2(p2.x - p1.x, p2.z - p1.z);
  const tm = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: .5, metalness: .3 });
  const dm = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: .7 });
  const lm = new THREE.MeshBasicMaterial({ color: 0xfde68a });
  b.add(new M(new B(16, 2.6, sp), dm));
  for (const tz of [-sp * .27, sp * .27]) {
    for (const tx of [-7, 7]) {
      const c = new M(new B(3.2, 82, 3.2), tm);
      c.position.set(tx, 34, tz);
      b.add(c);
    }
    const cr = new M(new B(17, 3.2, 3.4), tm);
    cr.position.set(0, 68, tz);
    b.add(cr);
  }
  const lG = new THREE.SphereGeometry(1.1, 6, 6);
  for (let z = -sp * .45; z <= sp * .45; z += 36) { const l = new M(lG, lm); l.position.set(0, 3.2, z); b.add(l); }
  g.add(b); scene.add(g);
  return {
    update(mode) { lm.color.setHex(mode === 'golden' ? 0xfef3c7 : 0xfbbf24); },
  };
}
