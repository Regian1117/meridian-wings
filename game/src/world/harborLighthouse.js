import * as THREE from '../../vendor/three.module.min.js';

export function createHarborLighthouse(scene) {
  const group = new THREE.Group();
  group.position.set(640, 20, 235);

  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(4.2, 5.8, 22, 12),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5 }),
  );
  base.position.y = 11;

  const stripe = new THREE.Mesh(
    new THREE.CylinderGeometry(4.55, 5.05, 7, 12),
    new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.5 }),
  );
  stripe.position.y = 12;

  const lantern = new THREE.Mesh(
    new THREE.CylinderGeometry(3.4, 3.4, 4.2, 10),
    new THREE.MeshBasicMaterial({ color: 0xfef08a }),
  );
  lantern.position.y = 24;

  const beam = new THREE.Mesh(
    new THREE.ConeGeometry(18, 120, 12, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide }),
  );
  beam.rotation.z = Math.PI / 2;
  beam.position.set(60, 24, 0);

  const pivot = new THREE.Group();
  pivot.add(beam);
  group.add(base, stripe, lantern, pivot);
  scene.add(group);

  function update(elapsed) {
    pivot.rotation.y = elapsed * 0.9;
  }

  return { update };
}
