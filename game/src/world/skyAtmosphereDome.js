import * as THREE from '../../vendor/three.module.min.js';

export function createSkyAtmosphereDome(scene) {
  const u = {
    uTop: { value: new THREE.Color(0x2a5482) },
    uMid: { value: new THREE.Color(0x7ea2b8) },
    uHor: { value: new THREE.Color(0xf7c598) },
    uSun: { value: new THREE.Vector3(-.82, .19, .26).normalize() },
    uGlow: { value: 1 },
    uMoon: { value: 0 },
  };
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: u,
    vertexShader: `varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `uniform vec3 uTop,uMid,uHor,uSun;uniform float uGlow,uMoon;varying vec3 vW;
void main(){vec3 d=normalize(vW);float h=clamp(d.y,0.,1.);
vec3 c=mix(uHor,uMid,smoothstep(0.,.22,h));c=mix(c,uTop,smoothstep(.18,.82,h));
float s=max(dot(d,normalize(uSun)),0.);c+=vec3(1.,.72,.45)*pow(s,14.)*.42*uGlow+vec3(1.,.92,.76)*smoothstep(.9962,.9992,s)*uGlow;
if(uMoon>.1){vec3 m=normalize(vec3(-.52,.36,-.68));
c+=vec3(.95,.96,1.)*max(0.,smoothstep(.9978,.9985,dot(d,m))-smoothstep(.9978,.9986,dot(d,normalize(m+vec3(.022,.012,0.)))))*uMoon;}
gl_FragColor=vec4(c,1.);}`,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(4200, 32, 20), mat);
  scene.add(dome);
  function update(pr, mode, ac) {
    u.uTop.value.setHex(pr.skyTop); u.uMid.value.setHex(pr.skyMid); u.uHor.value.setHex(pr.skyHorizon);
    u.uGlow.value = mode === 'squall' ? .35 : mode === 'twilight' ? .85 : 1;
    u.uMoon.value = mode === 'twilight' ? 1 : 0;
    u.uSun.value.set(mode === 'golden' ? -.82 : -.65, mode === 'golden' ? .19 : .14, mode === 'golden' ? .26 : -.45).normalize();
    dome.position.set(ac.x, 0, ac.z);
  }
  return { update };
}
