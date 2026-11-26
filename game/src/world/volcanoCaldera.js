import * as THREE from '../../vendor/three.module.min.js';
import { createRng } from '../core/rng.js';
import { smoothstep } from '../core/mathUtils.js';

export function createVolcanoCaldera(scene, textures, seed = 1) {
  const rng = createRng(seed + 41);
  const cx = -980;
  const cz = -420;

  function sampleVolcano(x, z) {
    const dx = x - cx;
    const dz = z - cz;
    const dist = Math.hypot(dx, dz);
    if (dist > 460) return -4;
    const angle = Math.atan2(dz, dx);
    const ridgeNoise = Math.sin(angle * 5) * 14 + rng.fbm2D(x * 0.008, z * 0.008, 3) * 34;
    const base = (1 - smoothstep(110, 440, dist)) * (335 + ridgeNoise);
    const crater = (1 - smoothstep(0, 95, dist)) * 115;
    return Math.max(-3, base - crater);
  }

  const geo = new THREE.PlaneGeometry(920, 920, 64, 64);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const wx = pos.getX(i) + cx;
    const wz = pos.getZ(i) + cz;
    const wy = sampleVolcano(wx, wz);
    pos.setY(i, wy);
    const heat = Math.hypot(wx - cx, wz - cz) < 82 ? 1 : 0;
    if (heat && wy > 180) { colors[i * 3] = 0.55; colors[i * 3 + 1] = 0.25; colors[i * 3 + 2] = 0.16; }
    else if (wy > 130) { colors[i * 3] = 0.34; colors[i * 3 + 1] = 0.31; colors[i * 3 + 2] = 0.30; }
    else { colors[i * 3] = 0.22; colors[i * 3 + 1] = 0.38; colors[i * 3 + 2] = 0.24; }
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
    vertexColors: true, map: textures.terrain, roughness: 0.9,
  }));
  mesh.position.set(cx, 0, cz);
  scene.add(mesh);

  // Rising fumarole steam plume
  const puffGeo = new THREE.IcosahedronGeometry(16, 1);
  const puffMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.28, depthWrite: false });
  const puffs = [];
  for (let i = 0; i < 8; i++) {
    const p = new THREE.Mesh(puffGeo, puffMat);
    p.position.set(cx + (i - 3.5) * 8, 250 + i * 26, cz + Math.sin(i) * 14);
    scene.add(p);
    puffs.push(p);
  }

  function update(elapsed) {
    puffs.forEach((p, i) => {
      const cycle = ((elapsed * 0.14 + i / puffs.length) % 1);
      p.position.y = 240 + cycle * 190;
      p.position.x = cx + Math.sin(elapsed * 0.6 + i) * 18 + cycle * 40;
      const s = 0.7 + cycle * 2.1;
      p.scale.setScalar(s);
    });
  }

  return { sampleVolcano, update };
}
