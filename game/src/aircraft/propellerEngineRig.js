import * as THREE from '../../vendor/three.module.min.js';

export function buildPropellerEngineRig(mats, tex) {
  const g = new THREE.Group(), B = THREE.BoxGeometry;
  g.position.set(0, -.02, -4.45);
  const sp = new THREE.Mesh(new THREE.ConeGeometry(.32, .72, 14), mats.vermilion);
  sp.rotation.x = -Math.PI / 2; sp.position.z = -.2; g.add(sp);
  const blds = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const h = new THREE.Group(); h.rotation.z = (i * Math.PI * 2) / 3;
    const b = new THREE.Mesh(new B(.16, 1.42, .04), mats.gunmetal); b.position.y = .78;
    const t = new THREE.Mesh(new B(.17, .2, .045), mats.vermilion); t.position.y = 1.4;
    h.add(b, t); blds.add(h);
  }
  g.add(blds);
  const bMat = new THREE.MeshBasicMaterial({ map: tex.propDisc, transparent: true, opacity: .36, depthWrite: false, side: THREE.DoubleSide });
  const disc = new THREE.Mesh(new THREE.CircleGeometry(1.52, 24), bMat);
  disc.position.z = -.05; g.add(disc);
  return {
    group: g,
    update(ac, inC = false) {
      blds.visible = !inC;
      blds.rotation.z = ac.propAngle;
      disc.rotation.z = -ac.propAngle * .4;
      bMat.opacity = inC ? .16 : Math.min(.55, .14 + ac.rpm * .42);
    },
  };
}
