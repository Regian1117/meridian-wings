import * as THREE from '../../vendor/three.module.min.js';
import { createRng } from '../core/rng.js';
import { smoothstep } from '../core/mathUtils.js';

export function createCanyonCliffs(scene, tex, seed = 1) {
const rng = createRng(seed + 77);
const islets = [[1230, -50, 135, 110, 42], [1240, 490, 145, 120, 46]];
const isoH = (x, z, [cx, cz, rx, rz, pk]) => {
const d = Math.hypot((x - cx) / rx, (z - cz) / rz);
if (d >= 1.15) return -4;
const m = 1 - smoothstep(.25, 1.12, d);
return m * (pk * (.62 + .38 * rng.fbm2D(x * .014, z * .014, 3))) - (1 - m) * 2.5;
};
const sampleCanyon = (x, z) => Math.max(-4, isoH(x, z, islets[0]), isoH(x, z, islets[1]));
const treePts = [], dummy = new THREE.Object3D();
for (const isl of islets) {
const [cx, cz, rx, rz] = isl;
const geo = new THREE.PlaneGeometry(rx * 2.5, rz * 2.5, 26, 22); geo.rotateX(-Math.PI / 2);
const pos = geo.attributes.position, col = new Float32Array(pos.count * 3);
for (let i = 0; i < pos.count; i++) {
const wx = pos.getX(i) + cx, wz = pos.getZ(i) + cz, wy = sampleCanyon(wx, wz), n = rng.fbm2D(wx * .03, wz * .03, 2);
pos.setY(i, wy);
const [r, g, b] = wy < .35 ? [.54, .74, .68] : wy < 4.4 ? [.89, .80, .61] : [.16 + n * .12, .39 + n * .12, .16 + n * .05];
col[i * 3] = r; col[i * 3 + 1] = g; col[i * 3 + 2] = b;
if (wy > 5.5 && i % 7 === 0 && treePts.length < 24) treePts.push([wx, wy, wz, 2.2 + (i % 3) * .5]);
}
geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, map: tex.terrain, roughness: .88 }));
mesh.position.set(cx, 0, cz); scene.add(mesh);
}
if (treePts.length) {
const tr = new THREE.InstancedMesh(new THREE.ConeGeometry(2.8, 7.2, 7), new THREE.MeshStandardMaterial({ color: 0x2a6a2e, roughness: .84 }), treePts.length);
treePts.forEach(([x, y, z, s], i) => {
dummy.position.set(x, y + 2.8, z); dummy.scale.setScalar(s * .45); dummy.updateMatrix(); tr.setMatrixAt(i, dummy.matrix);
});
tr.instanceMatrix.needsUpdate = true; scene.add(tr);
}
return {
sampleCanyon,
};
}
