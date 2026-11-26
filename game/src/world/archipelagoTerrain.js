import * as THREE from '../../vendor/three.module.min.js';
import { createRng } from '../core/rng.js';
import { clamp, smoothstep } from '../core/mathUtils.js';

export function createArchipelagoTerrain(scene, textures, seed = 1) {
  const rng = createRng(seed + 17);

  function sampleHeight(x, z) {
    // Runway plateau around (-380..+320, -52..+52) + apron north (-180..+80, -110..-20)
    const rwyMask = (1 - smoothstep(280, 460, Math.abs(x + 30))) * (1 - smoothstep(42, 115, Math.abs(z + 18)));
    // Main Airport Island
    const mainD = Math.hypot((x + 60) / 560, (z + 20) / 260);
    const mainH = mainD < 1.25 ? (1 - smoothstep(0.65, 1.15, mainD)) * (14 + rng.fbm2D(x * 0.004, z * 0.004, 3) * 32) : -4;
    // Port Meridian Northern Peninsula
    const cityD = Math.hypot((x + 120) / 480, (z + 390) / 220);
    const cityH = cityD < 1.2 ? (1 - smoothstep(0.68, 1.12, cityD)) * (12 + rng.fbm2D(x * 0.005, z * 0.005, 3) * 16) : -4;
    // East Harbor Quay
    const eastD = Math.hypot((x - 420) / 220, (z + 350) / 180);
    const eastH = eastD < 1.2 ? (1 - smoothstep(0.6, 1.1, eastD)) * 12 : -4;
    // Beacon Shoal Islet
    const shoalD = Math.hypot((x - 640) / 130, (z - 235) / 120);
    const shoalH = shoalD < 1.2 ? (1 - smoothstep(0.4, 1.1, shoalD)) * (24 + rng.fbm2D(x * 0.01, z * 0.01, 2) * 18) : -4;

    let h = Math.max(mainH, cityH, eastH, shoalH);
    if (rwyMask > 0.05) h = h * (1 - rwyMask) + 14.0 * rwyMask;
    return clamp(h, -4, 180);
  }

  const size = 2800;
  const segs = 120;
  const geo = new THREE.PlaneGeometry(size, size, segs, segs);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const y = sampleHeight(x, z);
    pos.setY(i, y);

    let r = 0.78; let g = 0.71; let b = 0.52;
    if (y > 22) { r = 0.36; g = 0.34; b = 0.31; }
    else if (y > 4.2) { r = 0.24; g = 0.42; b = 0.26; }
    else if (y <= 0.5) { r = 0.14; g = 0.28; b = 0.34; }
    colors[i * 3] = r; colors[i * 3 + 1] = g; colors[i * 3 + 2] = b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true, map: textures.terrain, roughness: 0.88, metalness: 0.04,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  scene.add(mesh);

  return { sampleHeight };
}
