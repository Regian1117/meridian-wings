import * as THREE from '../../vendor/three.module.min.js';

export function buildFuselageAssembly(mats) {
  const group = new THREE.Group();

  // Tapered fuselage via LatheGeometry (aligned along -Z nose to +Z tail)
  const pts = [
    new THREE.Vector2(0.01, -4.6),
    new THREE.Vector2(0.42, -4.1),
    new THREE.Vector2(0.68, -2.6),
    new THREE.Vector2(0.76, -0.8),
    new THREE.Vector2(0.72, 1.0),
    new THREE.Vector2(0.48, 2.8),
    new THREE.Vector2(0.22, 4.4),
    new THREE.Vector2(0.02, 4.7),
  ];
  const lathe = new THREE.LatheGeometry(pts, 18);
  lathe.rotateX(Math.PI / 2);
  const body = new THREE.Mesh(lathe, mats.ivory);
  body.castShadow = true;
  group.add(body);

  // Navy belly & nose cowling
  const cowl = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.64, 1.5, 16), mats.navy);
  cowl.rotation.x = Math.PI / 2;
  cowl.position.set(0, -0.02, -3.55);
  const scoop = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.26, 1.1), mats.gunmetal);
  scoop.position.set(0, -0.52, -3.1);

  // Vermilion dorsal & side racing stripe
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.54, 0.16, 4.8), mats.vermilion);
  stripe.position.set(0, 0.05, 0.2);

  // Glazed bubble canopy
  const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.62, 16, 12), mats.canopy);
  canopy.scale.set(0.92, 0.68, 2.15);
  canopy.position.set(0, 0.56, -0.45);

  // Vertical tail fin & rudder pivot
  const vFin = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.7, 1.45), mats.navy);
  vFin.position.set(0, 0.95, 3.85);
  vFin.rotation.x = -0.22;

  const rudderPivot = new THREE.Group();
  rudderPivot.position.set(0, 0.95, 4.55);
  const rudder = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.55, 0.62), mats.vermilion);
  rudder.position.z = 0.28;
  rudderPivot.add(rudder);

  group.add(cowl, scoop, stripe, canopy, vFin, rudderPivot);
  return { group, rudderPivot };
}
