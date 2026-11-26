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
const paintMtn = (g, cols) => { g.setAttribute('color', new THREE.BufferAttribute(cols, 3)); g.computeVertexNormals();
return new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .93, flatShading: true, side: THREE.DoubleSide })); };
for (const [sx, sz, sa, sw, sd] of [[-1620, -960, 265, 860, 620], [-420, -1820, 230, 880, 580], [1280, -1380, 210, 820, 560]]) {
const sg = new THREE.PlaneGeometry(sw, sd, 26, 18); sg.rotateX(-Math.PI / 2);
const sp = sg.attributes.position, sc = new Float32Array(sp.count * 3);
for (let i = 0; i < sp.count; i++) {
const lx = sp.getX(i), lz = sp.getZ(i), e = 1 - smoothstep(.1, 1, Math.hypot(lx / (sw * .48), lz / (sd * .48)));
const r = 1 - Math.abs(rng.fbm2D((lx + sx) * .005, (lz + sz) * .005, 3) * 2 - 1);
const w = 1 - Math.abs(Math.sin((lx + sx) * .009) * Math.cos((lz + sz) * .009));
const sy = Math.max(-4, e * sa * (.28 + .56 * r * r + .38 * w * w));
sp.setY(i, sy); const f = smoothstep(105, sa * .82, sy);
sc[i * 3] = .20 + f * .66; sc[i * 3 + 1] = .30 + f * .60; sc[i * 3 + 2] = .42 + f * .52;
}
const sm = paintMtn(sg, sc); sm.position.set(sx, 0, sz); scene.add(sm);
}
const rg = new THREE.CylinderGeometry(2880, 2440, 1, 192, 4, true), rp = rg.attributes.position, rc = new Float32Array(rp.count * 3);
for (let i = 0; i < rp.count; i++) {
const x = rp.getX(i), z = rp.getZ(i), t = rp.getY(i) + .5, a = Math.atan2(x, z);
const w1 = 1 - Math.abs(Math.sin(a * 7.5 + .6)), w2 = 1 - Math.abs(Math.sin(a * 17 + 1.9)), w3 = 1 - Math.abs(Math.sin(a * 31 - .8));
const spk = Math.pow(w1, 1.8) * .56 + Math.pow(w2, 2.2) * .32 + Math.pow(w3, 2.6) * .18;
const open = smoothstep(.52, -.2, Math.cos(a)), rad = Math.hypot(x, z) + t * (spk - .4) * 340, pk = open * (150 + spk * 320);
rp.setXYZ(i, Math.sin(a) * rad, t > .02 ? Math.pow(t, 1.15) * pk : -6, Math.cos(a) * rad);
const sn = smoothstep(.52, .92, t) * smoothstep(135, 240, pk);
rc[i * 3] = .19 + sn * .68; rc[i * 3 + 1] = .29 + sn * .62; rc[i * 3 + 2] = .42 + sn * .52;
}
scene.add(paintMtn(rg, rc));
return {
sampleVolcano,
update() {},
};
}
