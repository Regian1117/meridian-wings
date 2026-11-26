import * as THREE from '../../vendor/three.module.min.js';

export function createOceanSurface(scene) {
  const u = {
    uTime: { value: 0 }, uDeep: { value: new THREE.Color(0x0c344d) }, uShal: { value: new THREE.Color(0x1b7a85) },
    uSun: { value: new THREE.Color(0xffcfa0) }, uDir: { value: new THREE.Vector3(-.82, .19, .26).normalize() }, uGlow: { value: 0 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms: u,
    vertexShader: `uniform float uTime;varying vec3 vW;void main(){vec3 p=position;p.y+=sin(p.x*.048+uTime*1.6)*.22+cos(p.z*.058-uTime*1.3)*.18;vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `uniform float uTime,uGlow;uniform vec3 uDeep,uShal,uSun,uDir;varying vec3 vW;
float isl(vec2 p,vec2 c,vec2 r){return length((p-c)/r);}
void main(){float w1=sin(vW.x*.12+uTime*2.1)*cos(vW.z*.1-uTime*1.5),w2=cos(vW.x*.25-uTime*1.8)*sin(vW.z*.2+uTime*1.4);
vec3 n=normalize(vec3((w1+w2*.6)*.16,1.,(w2-w1*.5)*.14)),vd=normalize(cameraPosition-vW),hv=normalize(normalize(uDir)+vd);
float fr=pow(1.-max(dot(vd,n),0.),3.),sp=pow(max(dot(n,hv),0.),58.),pa=pow(max(dot(n,hv),0.),8.)*(.45+.55*w1);
float d=min(min(isl(vW.xz,vec2(-100.,-150.),vec2(440.,175.)),isl(vW.xz,vec2(-25.,-15.),vec2(365.,46.))),
min(isl(vW.xz,vec2(-120.,-390.),vec2(490.,230.)),min(isl(vW.xz,vec2(640.,235.),vec2(140.,130.)),isl(vW.xz,vec2(-1020.,-460.),vec2(840.,640.)))));
float sh=1.-smoothstep(.68,1.28,d),fm=smoothstep(.96,1.03,d)*(1.-smoothstep(1.03,1.11,d))*(.55+.45*sin(d*40.-uTime*2.4+w1*2.));
vec3 c=mix(uDeep,uShal,.24+sh*.58+fr*.24);c=mix(c,vec3(.92,.97,1.),clamp(fm*.72,0.,.72));
float wf=(1.-smoothstep(18.,230.,abs(vW.z+205.)))*(1.-smoothstep(240.,480.,abs(vW.x)));
vec3 multi=mix(mix(vec3(.98,.72,.28),vec3(.28,.75,1.),smoothstep(-.4,.5,sin(vW.x*.018))),mix(vec3(.22,.88,.68),vec3(.65,.55,.98),smoothstep(-.3,.6,cos(vW.x*.025))),.4);
c+=multi*uGlow*wf*(.4+.42*max(0.,w1));
gl_FragColor=vec4(c+uSun*(sp*1.2+pa*.42+fr*.18),1.);}`,
  });
  const g = new THREE.PlaneGeometry(8000, 8000, 72, 72); g.rotateX(-Math.PI / 2); scene.add(new THREE.Mesh(g, mat));
  return {
    update(t, m) {
      u.uTime.value = t; u.uGlow.value = m === 'twilight' ? 1 : m === 'squall' ? .62 : 0;
      const cfg = m === 'twilight' ? [0x0a1c36, 0x164a70, 0xf97316, -.65, .14, -.45]
        : m === 'squall' ? [0x163854, 0x2f6b82, 0xe2e8f0, -.55, .25, -.4] : [0x0c344d, 0x1b7a85, 0xffcfa0, -.82, .19, .26];
      u.uDeep.value.setHex(cfg[0]); u.uShal.value.setHex(cfg[1]); u.uSun.value.setHex(cfg[2]); u.uDir.value.set(cfg[3], cfg[4], cfg[5]).normalize();
    },
  };
}
