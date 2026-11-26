import * as THREE from '../../vendor/three.module.min.js';

export function createIslandRunwayAirport(scene, textures) {
  const group = new THREE.Group();

  // Runway 27: X = -380..+320 (len 700m, center X=-30), Z = 0, Y = 14.12
  const runway = new THREE.Mesh(
    new THREE.BoxGeometry(700, 0.4, 38),
    new THREE.MeshStandardMaterial({ map: textures.runway, roughness: 0.78 }),
  );
  runway.position.set(-30, 14.05, 0);
  runway.receiveShadow = true;
  group.add(runway);

  // Apron tarmac & taxiway north of runway
  const apron = new THREE.Mesh(
    new THREE.BoxGeometry(190, 0.35, 72),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85 }),
  );
  apron.position.set(-70, 14.0, -54);
  apron.receiveShadow = true;
  group.add(apron);

  // Hangar building at (-95, 14, -76)
  const hangarBody = new THREE.Mesh(
    new THREE.BoxGeometry(52, 16, 30),
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.65, metalness: 0.25 }),
  );
  hangarBody.position.set(-95, 22, -76);
  const hangarRoof = new THREE.Mesh(
    new THREE.BoxGeometry(55, 2.2, 33),
    new THREE.MeshStandardMaterial({ color: 0xf04e23, roughness: 0.5 }),
  );
  hangarRoof.position.set(-95, 30.8, -76);
  group.add(hangarBody, hangarRoof);

  // ATC Control Tower at (+40, 14, -72) — clear north of approach corridor
  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(3.4, 4.6, 28, 8),
    new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.6 }),
  );
  shaft.position.set(40, 28, -72);
  const cab = new THREE.Mesh(
    new THREE.CylinderGeometry(6.4, 4.4, 5.2, 8),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 0.45, roughness: 0.2 }),
  );
  cab.position.set(40, 44.2, -72);
  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(6.8, 6.8, 1.2, 8),
    new THREE.MeshStandardMaterial({ color: 0x1e293b }),
  );
  cap.position.set(40, 47.4, -72);
  group.add(shaft, cab, cap);

  // Windsock near threshold
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 9, 6), new THREE.MeshStandardMaterial({ color: 0xe2e8f0 }));
  pole.position.set(250, 18.5, -28);
  const sock = new THREE.Mesh(new THREE.ConeGeometry(0.9, 3.8, 8, 1, true), new THREE.MeshStandardMaterial({ color: 0xf97316, side: THREE.DoubleSide }));
  sock.rotation.z = -Math.PI / 2;
  sock.position.set(250, 22.8, -26.2);
  group.add(pole, sock);

  scene.add(group);

  function update(elapsed, crosswindKt) {
    sock.rotation.y = Math.sin(elapsed * 3.8) * 0.14 + Math.min(0.6, crosswindKt * 0.03);
  }

  return { update };
}
