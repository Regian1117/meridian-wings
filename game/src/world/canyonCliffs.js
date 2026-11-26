import * as THREE from '../../vendor/three.module.min.js';
import { createRng } from '../core/rng.js';
import { smoothstep } from '../core/mathUtils.js';

export function createCanyonCliffs(scene, tex, seed = 1) {
  const rng = createRng(seed + 77), cx = 1320, cz = 260;
  function sampleCanyon(x, z) {
    const m = 1 - smoothstep(260, 480, Math.hypot((x - cx) / 1.15, (z - cz) / .85));
    if (m <= .01) return -4;
    const p = 215 + (x - 1320) * .34 + Math.sin(x * .008) * 26;
    const w = smoothstep(48, 125, Math.abs(z - p));
    return m * (18 + w * (128 + Math.floor(rng.fbm2D(x * .008, z * .008, 3) * 5) * 12));
  }
  const geo = new THREE.PlaneGeometry(980, 760, 68, 54); geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position, col = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const wx = pos.getX(i) + cx, wz = pos.getZ(i) + cz, wy = sampleCanyon(wx, wz), bd = (Math.sin(wy * .16) + 1) * .5;
    pos.setY(i, wy);
    col[i * 3] = .68 + bd * .16; col[i * 3 + 1] = .34 + bd * .12; col[i * 3 + 2] = .22 + bd * .06;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, map: tex.terrain, roughness: .86 }));
  mesh.position.set(cx, 0, cz); scene.add(mesh);
  return {
    sampleCanyon,
  };
}
