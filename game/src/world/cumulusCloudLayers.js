import * as THREE from '../../vendor/three.module.min.js';
import { createRng } from '../core/rng.js';

export function createCumulusCloudLayers(scene, seed = 1) {
  const rng = createRng(seed + 221), CL = 24, PF = 4;
  const mat = new THREE.MeshStandardMaterial({
    color: 0xfff5eb, emissive: 0xd9a07b, emissiveIntensity: .42, roughness: .96, metalness: 0, transparent: true, opacity: .86,
  });
  const clouds = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), mat, CL * PF);
  const d = new THREE.Object3D();
  for (let i = 0; i < CL; i++) {
    const bx = rng.range(-1500, 1750), by = rng.range(240, 420), bz = rng.range(-1200, 1100), s0 = i % 3 === 0;
    const sx = s0 ? rng.range(105, 175) : rng.range(58, 102);
    const sy = s0 ? rng.range(8, 14) : rng.range(16, 25);
    const sz = s0 ? rng.range(50, 88) : rng.range(42, 74);
    for (let p = 0; p < PF; p++) {
      const m = p === 1 ? 1.02 : .74;
      d.position.set(bx + (p - 1.5) * sx * .44, by + (p === 1 || p === 2 ? sy * .3 : 0), bz + (p % 2 ? 1 : -1) * sz * .22);
      d.scale.set(sx * m, sy * m, sz * m); d.rotation.y = rng.range(0, Math.PI); d.updateMatrix();
      clouds.setMatrixAt(i * PF + p, d.matrix);
    }
  }
  clouds.instanceMatrix.needsUpdate = true;
  scene.add(clouds);
  return {
    update(m) {
      mat.color.setHex(m === 'twilight' ? 0x8a9bba : m === 'squall' ? 0x647a91 : 0xfff5eb);
      mat.emissive.setHex(m === 'twilight' ? 0x3b4d70 : m === 'squall' ? 0x2b3d52 : 0xd9a07b);
      mat.emissiveIntensity = m === 'twilight' ? .48 : m === 'squall' ? .40 : .42;
    },
  };
}
