import * as THREE from '../../vendor/three.module.min.js';

export function createSuspensionBridge(scene) {
  const group = new THREE.Group();
  const p1 = new THREE.Vector3(280, 40, -150);
  const p2 = new THREE.Vector3(520, 40, -460);
  const mid = p1.clone().add(p2).multiplyScalar(0.5);
  const span = p1.distanceTo(p2);
  const yaw = Math.atan2(p2.x - p1.x, p2.z - p1.z);

  const bridge = new THREE.Group();
  bridge.position.copy(mid);
  bridge.rotation.y = yaw;

  const towerMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.5, metalness: 0.3 });
  const deckMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7 });
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xfde68a });

  const deck = new THREE.Mesh(new THREE.BoxGeometry(16, 2.6, span), deckMat);
  bridge.add(deck);

  for (const tz of [-span * 0.27, span * 0.27]) {
    for (const tx of [-7, 7]) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(3.2, 82, 3.2), towerMat);
      col.position.set(tx, 34, tz);
      bridge.add(col);
    }
    const cross = new THREE.Mesh(new THREE.BoxGeometry(17, 3.2, 3.4), towerMat);
    cross.position.set(0, 68, tz);
    bridge.add(cross);
  }

  // Deck street lamps
  const lampGeo = new THREE.SphereGeometry(1.1, 6, 6);
  for (let z = -span * 0.45; z <= span * 0.45; z += 36) {
    const l = new THREE.Mesh(lampGeo, lampMat);
    l.position.set(0, 3.2, z);
    bridge.add(l);
  }

  group.add(bridge);
  scene.add(group);

  function update(timeMode) {
    lampMat.color.setHex(timeMode === 'golden' ? 0xfef3c7 : 0xfbbf24);
  }

  return { update };
}
