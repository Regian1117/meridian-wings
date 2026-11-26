import * as THREE from '../../vendor/three.module.min.js';
import { createRng } from '../core/rng.js';

export function createCitySkylineDistrict(scene, textures, seed = 1) {
  const rng = createRng(seed + 109);
  const count = 84;
  const geo = new THREE.BoxGeometry(1, 1, 1);
  const mat = new THREE.MeshStandardMaterial({
    map: textures.skyline,
    emissiveMap: textures.skyline,
    emissive: new THREE.Color(0xfbbf24),
    emissiveIntensity: 0.25,
    roughness: 0.45,
    metalness: 0.35,
  });

  const inst = new THREE.InstancedMesh(geo, mat, count);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const eastCluster = i >= 58;
    const bx = eastCluster ? rng.range(260, 520) : rng.range(-480, 140);
    const bz = eastCluster ? rng.range(-440, -240) : rng.range(-510, -240);
    const bw = rng.range(16, 36);
    const bd = rng.range(16, 34);
    const bh = eastCluster ? rng.range(32, 96) : rng.range(28, 128);

    dummy.position.set(bx, 10 + bh * 0.5, bz);
    dummy.scale.set(bw, bh, bd);
    dummy.updateMatrix();
    inst.setMatrixAt(i, dummy.matrix);

    const tint = i % 3 === 0 ? 0x94a3b8 : i % 3 === 1 ? 0x64748b : 0x475569;
    color.setHex(tint);
    inst.setColorAt(i, color);
  }
  inst.instanceMatrix.needsUpdate = true;
  if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
  scene.add(inst);

  function update(emissiveBoost) {
    mat.emissiveIntensity = emissiveBoost;
  }

  return { update };
}
