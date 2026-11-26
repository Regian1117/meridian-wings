import * as THREE from '../../vendor/three.module.min.js';

export function buildWingsAndControlSurfaces(mats) {
  const group = new THREE.Group();

  // Swept high-aspect main wings
  const wingGeo = new THREE.BoxGeometry(5.8, 0.14, 1.65);
  const leftWing = new THREE.Mesh(wingGeo, mats.ivory);
  leftWing.position.set(-3.15, 0.42, -0.2);
  leftWing.rotation.z = -0.04;
  leftWing.castShadow = true;

  const rightWing = new THREE.Mesh(wingGeo, mats.ivory);
  rightWing.position.set(3.15, 0.42, -0.2);
  rightWing.rotation.z = 0.04;
  rightWing.castShadow = true;

  // Vermilion wingtips & lift struts
  const tipGeo = new THREE.BoxGeometry(0.75, 0.16, 1.4);
  const tipL = new THREE.Mesh(tipGeo, mats.vermilion);
  tipL.position.set(-6.05, 0.52, -0.1);
  const tipR = new THREE.Mesh(tipGeo, mats.vermilion);
  tipR.position.set(6.05, 0.52, -0.1);

  const strutGeo = new THREE.CylinderGeometry(0.05, 0.05, 3.2, 6);
  const strutL = new THREE.Mesh(strutGeo, mats.gunmetal);
  strutL.position.set(-1.95, -0.15, -0.2);
  strutL.rotation.z = -1.16;
  const strutR = new THREE.Mesh(strutGeo, mats.gunmetal);
  strutR.position.set(1.95, -0.15, -0.2);
  strutR.rotation.z = 1.16;

  // Deflecting ailerons & flaps
  const aileronL = new THREE.Group();
  aileronL.position.set(-4.6, 0.44, 0.62);
  const aileronLMesh = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.08, 0.42), mats.vermilion);
  aileronLMesh.position.z = 0.18;
  aileronL.add(aileronLMesh);

  const aileronR = new THREE.Group();
  aileronR.position.set(4.6, 0.44, 0.62);
  const aileronRMesh = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.08, 0.42), mats.vermilion);
  aileronRMesh.position.z = 0.18;
  aileronR.add(aileronRMesh);

  const flapL = new THREE.Group();
  flapL.position.set(-2.0, 0.36, 0.62);
  const flapLMesh = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.08, 0.48), mats.navy);
  flapLMesh.position.z = 0.2;
  flapL.add(flapLMesh);

  const flapR = new THREE.Group();
  flapR.position.set(2.0, 0.36, 0.62);
  const flapRMesh = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.08, 0.48), mats.navy);
  flapRMesh.position.z = 0.2;
  flapR.add(flapRMesh);

  // Horizontal stabilizer + elevator
  const hStab = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.1, 1.05), mats.navy);
  hStab.position.set(0, 0.28, 4.15);
  const elevator = new THREE.Group();
  elevator.position.set(0, 0.28, 4.65);
  const elevMesh = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.08, 0.42), mats.vermilion);
  elevMesh.position.z = 0.18;
  elevator.add(elevMesh);

  group.add(leftWing, rightWing, tipL, tipR, strutL, strutR, aileronL, aileronR, flapL, flapR, hStab, elevator);

  function updateSurfaces(ac, controls) {
    const aileronAngle = controls.roll * 0.42;
    aileronL.rotation.x = aileronAngle;
    aileronR.rotation.x = -aileronAngle;
    const flapRad = -(ac.flapsDeg * Math.PI) / 180;
    flapL.rotation.x = flapRad;
    flapR.rotation.x = flapRad;
    elevator.rotation.x = -controls.pitch * 0.4;
  }

  return { group, updateSurfaces };
}
