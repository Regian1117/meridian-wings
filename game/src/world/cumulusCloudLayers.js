import * as THREE from '../../vendor/three.module.min.js';
import { createRng } from '../core/rng.js';

export function createCumulusCloudLayers(scene, seed = 1) {
  const rng = createRng(seed + 221);
  const count = 42;
  const geo = new THREE.IcosahedronGeometry(1, 1);
  const mat = new THREE.MeshStandardMaterial({
    color: 0xfff7ed, emissive: 0x1e293b, emissiveIntensity: 0.2,
    roughness: 0.95, metalness: 0.0, transparent: true, opacity: 0.88,
  });

  const clouds = new THREE.InstancedMesh(geo, mat, count);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < count; i++) {
    dummy.position.set(rng.range(-1500, 1750), rng.range(230, 410), rng.range(-1200, 1100));
    dummy.scale.set(rng.range(48, 95), rng.range(16, 28), rng.range(36, 72));
    dummy.rotation.y = rng.range(0, Math.PI);
    dummy.updateMatrix();
    clouds.setMatrixAt(i, dummy.matrix);
  }
  clouds.instanceMatrix.needsUpdate = true;
  scene.add(clouds);

  function update(timeMode) {
    mat.color.setHex(timeMode === 'twilight' ? 0x94a3b8 : timeMode === 'squall' ? 0x64748b : 0xfff1dc);
    mat.emissive.setHex(timeMode === 'twilight' ? 0x3b4d70 : timeMode === 'squall' ? 0x1e293b : 0x3b2d1f);
    mat.emissiveIntensity = timeMode === 'twilight' ? 0.55 : 0.2;
  }

  return { update };
}
