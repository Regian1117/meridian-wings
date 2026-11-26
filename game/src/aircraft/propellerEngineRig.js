import * as THREE from '../../vendor/three.module.min.js';

export function buildPropellerEngineRig(mats, textures) {
  const group = new THREE.Group();
  group.position.set(0, -0.02, -4.45);

  const spinner = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.72, 14), mats.vermilion);
  spinner.rotation.x = -Math.PI / 2;
  spinner.position.z = -0.2;
  group.add(spinner);

  const blades = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const holder = new THREE.Group();
    holder.rotation.z = (i * Math.PI * 2) / 3;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.42, 0.04), mats.gunmetal);
    blade.position.y = 0.78;
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.2, 0.045), mats.vermilion);
    tip.position.y = 1.4;
    holder.add(blade, tip);
    blades.add(holder);
  }
  group.add(blades);

  const blurMat = new THREE.MeshBasicMaterial({
    map: textures.propDisc, transparent: true, opacity: 0.45, depthWrite: false, side: THREE.DoubleSide,
  });
  const blurDisc = new THREE.Mesh(new THREE.CircleGeometry(1.52, 24), blurMat);
  blurDisc.position.z = -0.05;
  group.add(blurDisc);

  function update(ac) {
    blades.rotation.z = ac.propAngle;
    blurDisc.rotation.z = -ac.propAngle * 0.4;
    blurMat.opacity = Math.min(0.65, 0.12 + ac.rpm * 0.55);
  }

  return { group, update };
}
