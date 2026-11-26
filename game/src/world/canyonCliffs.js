import * as THREE from '../../vendor/three.module.min.js';
import { createRng } from '../core/rng.js';
import { smoothstep } from '../core/mathUtils.js';

export function createCanyonCliffs(scene, textures, seed = 1) {
  const rng = createRng(seed + 77);
  const cx = 1320;
  const cz = 260;

  function sampleCanyon(x, z) {
    const dx = x - cx;
    const dz = z - cz;
    const islandMask = 1 - smoothstep(260, 480, Math.hypot(dx / 1.15, dz / 0.85));
    if (islandMask <= 0.01) return -4;
    // Slalom corridor curving cleanly along Z = 215 + (x - 1320)*0.34
    const corridorCenter = 215 + (x - 1320) * 0.34 + Math.sin(x * 0.008) * 26;
    const distFromPath = Math.abs(z - corridorCenter);
    const wallMask = smoothstep(48, 125, distFromPath);
    const strata = Math.floor(rng.fbm2D(x * 0.008, z * 0.008, 3) * 5) * 12;
    return islandMask * (18 + wallMask * (128 + strata));
  }

  const geo = new THREE.PlaneGeometry(980, 760, 68, 54);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);

  for (let i = 0; i < pos.count; i++) {
    const wx = pos.getX(i) + cx;
    const wz = pos.getZ(i) + cz;
    const wy = sampleCanyon(wx, wz);
    pos.setY(i, wy);
    const band = (Math.sin(wy * 0.16) + 1) * 0.5;
    colors[i * 3] = 0.68 + band * 0.16;
    colors[i * 3 + 1] = 0.34 + band * 0.12;
    colors[i * 3 + 2] = 0.22 + band * 0.06;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
    vertexColors: true, map: textures.terrain, roughness: 0.86,
  }));
  mesh.position.set(cx, 0, cz);
  scene.add(mesh);

  return { sampleCanyon };
}
