import * as THREE from '../../vendor/three.module.min.js';
import { createRng } from '../core/rng.js';

export function createCumulusCloudLayers(scene, seed = 1) {
const rng = createRng(seed + 221), NW = 12;
const u = { uCol: { value: new THREE.Color(0xffe8d2) }, uOp: { value: .11 } };
const mat = new THREE.ShaderMaterial({
uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide,
vertexShader: `varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
fragmentShader: `uniform vec3 uCol;uniform float uOp;varying vec2 vU;
void main(){float r=length((vU-.5)*vec2(1.9,2.3));float a=smoothstep(1.,.12,r)*uOp;if(a<.01)discard;gl_FragColor=vec4(uCol,a);}`,
});
const wisps = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), mat, NW);
const d = new THREE.Object3D();
for (let i = 0; i < NW; i++) {
const bx = i < 6 ? rng.range(950, 1850) : i < 9 ? rng.range(520, 1580) : rng.range(-1920, -1420);
const by = i < 6 ? rng.range(160, 260) : i < 9 ? rng.range(210, 310) : rng.range(165, 265);
const bz = i < 6 ? rng.range(-240, 920) : i < 9 ? rng.range(-1650, -1020) : rng.range(420, 1080);
d.position.set(bx, by, bz);
d.scale.set(rng.range(210, 360), rng.range(54, 96), 1);
d.rotation.set(0, Math.atan2(-bx, -bz) + rng.range(-.35, .35), 0);
d.updateMatrix(); wisps.setMatrixAt(i, d.matrix);
}
wisps.instanceMatrix.needsUpdate = true;
scene.add(wisps);
return {
update(m) {
u.uCol.value.setHex(m === 'twilight' ? 0x8ea2c7 : m === 'squall' ? 0x8fa6ba : 0xffe8d2);
u.uOp.value = m === 'twilight' ? .10 : m === 'squall' ? .14 : .11;
},
};
}
