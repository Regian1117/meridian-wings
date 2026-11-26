import * as THREE from '../../vendor/three.module.min.js';

export function buildLandingGearAssembly(mats) {
  const group = new THREE.Group();

  function makeWheelLeg(x, z) {
    const pivot = new THREE.Group();
    pivot.position.set(x, -0.58, z);
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.25, 8), mats.gunmetal);
    strut.position.y = -0.62;
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.22, 14), mats.gunmetal);
    tire.rotation.z = Math.PI / 2;
    tire.position.y = -1.25;
    const fairing = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.42, 0.78), mats.ivory);
    fairing.position.y = -1.18;
    pivot.add(strut, tire, fairing);
    group.add(pivot);
    return pivot;
  }

  const nose = makeWheelLeg(0, -2.55);
  const mainL = makeWheelLeg(-1.35, 0.35);
  const mainR = makeWheelLeg(1.35, 0.35);

  function update(gearProgress) {
    const retract = 1 - gearProgress;
    nose.rotation.x = -retract * 1.45;
    mainL.rotation.z = retract * 1.38;
    mainR.rotation.z = -retract * 1.38;
    group.visible = gearProgress > 0.04;
  }

  return { group, update };
}
