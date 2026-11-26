import * as THREE from '../../vendor/three.module.min.js';
import { createRng } from '../core/rng.js';
import { smoothstep } from '../core/mathUtils.js';

export function createVolcanoCaldera(scene, _tex, seed = 1) {
  const rng = createRng(seed + 41), cx = -1020, cz = -460;
  const pks = [[-1080, -520, 355, 310, 260], [-840, -680, 295, 280, 240], [-1340, -340, 270, 300, 250], [-760, -290, 215, 240, 220], [-1260, -710, 320, 280, 250]];
  function sampleVolcano(x, z) {
    if (Math.hypot((x - cx) / 860, (z - cz) / 660) > 1.05) return -4;
    let env = 0;
    for (const [px, pz, amp, rx, rz] of pks) env = Math.max(env, (1 - smoothstep(0, 1, Math.hypot((x - px) / rx, (z - pz) / rz))) * amp);
    if (env <= 1) return -4;
    const r1 = 1 - Math.abs(rng.fbm2D(x * .0055, z * .0055, 3) * 2 - 1);
    const r2 = 1 - Math.abs(rng.fbm2D(x * .014, z * .014, 2) * 2 - 1);
    return Math.max(-3, env * (.52 + .52 * r1 * r1 + .18 * r2));
  }
  const geo = new THREE.PlaneGeometry(1680, 1280, 88, 72); geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position, col = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) + cx, z = pos.getZ(i) + cz, y = sampleVolcano(x, z), n = rng.fbm2D(x * .012, z * .012, 2);
    const sl = Math.hypot(sampleVolcano(x + 12, z) - y, sampleVolcano(x, z + 12) - y) / 12;
    pos.setY(i, y);
    const snw = (y > 168 && sl < .72) || (y > 235 && sl < 1.05);
    const c = snw ? [.95, .93, .92] : y > 115 ? [.27 + n * .08, .29 + n * .07, .33 + n * .07]
      : y > 55 ? [.28, .33, .26] : y > 4 ? [.16, .29, .18] : [.58, .55, .48];
    col[i * 3] = c[0]; col[i * 3 + 1] = c[1]; col[i * 3 + 2] = c[2];
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .88, flatShading: true }));
  m.position.set(cx, 0, cz); scene.add(m);
  return {
    sampleVolcano,
    update() {},
  };
}
