import * as THREE from '../../vendor/three.module.min.js';

export function buildLandingGearAssembly(mats) {
  const g = new THREE.Group();
  const C = THREE.CylinderGeometry;
  const leg = (x, z) => {
    const p = new THREE.Group();
    p.position.set(x, -.58, z);
    const s = new THREE.Mesh(new C(.06, .06, 1.25, 8), mats.gunmetal);
    s.position.y = -.62;
    const t = new THREE.Mesh(new C(.34, .34, .22, 14), mats.gunmetal);
    t.rotation.z = Math.PI / 2;
    t.position.y = -1.25;
    const f = new THREE.Mesh(new THREE.BoxGeometry(.26, .42, .78), mats.ivory);
    f.position.y = -1.18;
    p.add(s, t, f);
    g.add(p);
    return p;
  };
  const nose = leg(0, -2.55), mainL = leg(-1.35, .35), mainR = leg(1.35, .35);
  return {
    group: g,
    update(gp) {
      const r = 1 - gp;
      nose.rotation.x = -r * 1.45;
      mainL.rotation.z = r * 1.38;
      mainR.rotation.z = -r * 1.38;
      g.visible = gp > .04;
    },
  };
}
