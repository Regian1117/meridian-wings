import * as THREE from '../../vendor/three.module.min.js';
import { createRng } from '../core/rng.js';

export function createCumulusCloudLayers(scene, seed = 1) {
const rng = createRng(seed + 221), CL = 26, PF = 5;
const HERO = [[-480, 355, 165], [-780, 395, -90], [-640, 330, -540], [-320, 375, -720], [-1080, 360, 50]];
const P = [[-.52, 0, .06, .76, .74, .82], [0, .04, -.04, 1, .86, .95], [.52, 0, .08, .74, .72, .80], [-.18, .54, -.02, .68, 1.12, .74], [.22, .42, .04, .60, .96, .68]];
const sl = Math.hypot(-.82, .19, .26), [sX, sY, sZ] = [-.82 / sl, .19 / sl, .26 / sl];
const mat = new THREE.MeshStandardMaterial({
color: 0xfff6eb, emissive: 0xe3aa82, emissiveIntensity: .38, roughness: .94, metalness: 0, flatShading: true, transparent: true, opacity: .90,
});
const clouds = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), mat, CL * PF);
const d = new THREE.Object3D();
for (let i = 0; i < CL; i++) {
const h = HERO[i];
let bx = h ? h[0] : rng.range(-1500, 1450), by = h ? h[1] : rng.range(255, 430), bz = h ? h[2] : rng.range(-1250, 980);
const vl = Math.max(1, Math.hypot(bx - 515, by - 48, bz - 22));
if (((bx - 515) * sX + (by - 48) * sY + (bz - 22) * sZ) / vl > .96) bz -= 320;
const sx = rng.range(54, 92), sy = rng.range(16, 26), sz = rng.range(38, 66);
for (let p = 0; p < PF; p++) {
const [ox, oy, oz, mx, my, mz] = P[p];
d.position.set(bx + ox * sx, by + oy * sy, bz + oz * sz);
d.scale.set(sx * mx, sy * my, sz * mz);
d.rotation.set(0, rng.range(0, Math.PI), 0);
d.updateMatrix(); clouds.setMatrixAt(i * PF + p, d.matrix);
}
}
clouds.instanceMatrix.needsUpdate = true; scene.add(clouds);
return {
update(m) {
mat.color.setHex(m === 'twilight' ? 0x9aa9c9 : m === 'squall' ? 0x627890 : 0xfff6eb);
mat.emissive.setHex(m === 'twilight' ? 0x455378 : m === 'squall' ? 0x2c3f54 : 0xe3aa82);
mat.emissiveIntensity = m === 'twilight' ? .42 : .38;
mat.opacity = m === 'twilight' ? .72 : m === 'squall' ? .84 : .90;
},
};
}
