import * as THREE from '../../vendor/three.module.min.js';

export function createTargetRingGates(scene) {
  const ringPool = [];
  const group = new THREE.Group();
  scene.add(group);

  const activeMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.95 });
  const nextMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.68 });
  const doneMat = new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.16 });

  function syncRings(rings, activeIndex, elapsed) {
    while (ringPool.length < rings.length) {
      const torus = new THREE.Mesh(new THREE.TorusGeometry(18, 1.05, 10, 32), nextMat.clone());
      const arrow = new THREE.Mesh(new THREE.ConeGeometry(2.8, 6.5, 6), activeMat.clone());
      arrow.position.y = 22;
      arrow.rotation.x = Math.PI;
      const item = new THREE.Group();
      item.add(torus, arrow);
      group.add(item);
      ringPool.push({ item, torus, arrow });
    }

    ringPool.forEach((slot, idx) => {
      if (idx >= rings.length) {
        slot.item.visible = false;
        return;
      }
      const r = rings[idx];
      slot.item.visible = !r.passed;
      slot.item.position.set(r.x, r.y, r.z);

      // Face along path toward Runway 27 or next ring
      const target = rings[idx + 1] || { x: 320, y: 14, z: 0 };
      slot.item.lookAt(target.x, r.y, target.z);

      const isActive = idx === activeIndex;
      const scale = (r.radius / 18) * (isActive ? 1 + Math.sin(elapsed * 5) * 0.04 : 1);
      slot.torus.scale.setScalar(scale);
      slot.torus.material = r.passed ? doneMat : isActive ? activeMat : nextMat;
      slot.arrow.visible = isActive;
      slot.arrow.position.y = 22 + Math.sin(elapsed * 6) * 1.4;
    });
  }

  return { syncRings };
}
