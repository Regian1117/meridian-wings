import * as THREE from '../../vendor/three.module.min.js';

export function createSkyAtmosphereDome(scene) {
const C = THREE.Color;
const u = {
uTop: { value: new C(0x244d7a) }, uMid: { value: new C(0x769db8) }, uHor: { value: new C(0xf6c496) },
uCLit: { value: new C(0xfff6e8) }, uCShd: { value: new C(0xb0c0d4) }, uCRim: { value: new C(0xffc98a) },
uSun: { value: new THREE.Vector3(-.82, .19, .26).normalize() }, uGlow: { value: 1 }, uMoon: { value: 0 }, uCov: { value: .49 },
};
const mat = new THREE.ShaderMaterial({
side: THREE.BackSide, depthWrite: false, uniforms: u,
vertexShader: `varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
fragmentShader: `uniform vec3 uTop,uMid,uHor,uCLit,uCShd,uCRim,uSun;uniform float uGlow,uMoon,uCov;varying vec3 vW;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n2(p);p*=2.05;a*=.5;}return v;}
void main(){vec3 d=normalize(vW);float h=clamp(d.y,0.,1.),s=max(dot(d,normalize(uSun)),0.);
vec3 c=mix(mix(uHor,uMid,smoothstep(0.,.22,h)),uTop,smoothstep(.18,.82,h));
vec2 p=d.xz/(max(0.,d.y)+.22);
float cir=smoothstep(.52,.80,fb(p*vec2(.85,1.85)+vec2(1.4,-.7)))*smoothstep(.09,.34,d.y)*.62;
float cum=smoothstep(uCov,uCov+.20,fb(p*vec2(.52,.72)+vec2(.8,1.3)))*(1.-smoothstep(.34,.78,d.y)*.62);
float sunClr=1.-smoothstep(.935,.988,s)*(.86*smoothstep(.30,.42,uCov));
float cld=clamp((cum*.88+cir)*smoothstep(.02,.14,d.y)*sunClr,0.,.76),rim=pow(s,18.)*.34;
vec3 cc=mix(uCShd,uCLit,smoothstep(.08,.68,cum))+uCRim*rim*uGlow;
c=mix(c,cc,cld)+vec3(1.,.74,.44)*pow(s,22.)*.42*uGlow+vec3(1.,.95,.84)*smoothstep(.9986,.9996,s)*(1.-cld*.25)*uGlow;
if(uMoon>.1){vec3 m=normalize(vec3(-.52,.36,-.68));
c+=vec3(.95,.96,1.)*max(0.,smoothstep(.9978,.9985,dot(d,m))-smoothstep(.9978,.9986,dot(d,normalize(m+vec3(.022,.012,0.)))))*uMoon*(1.-cld*.2);}
gl_FragColor=vec4(c,1.);}`,
});
const dome = new THREE.Mesh(new THREE.SphereGeometry(4200, 32, 20), mat);
scene.add(dome);
function update(pr, mode, ac) {
u.uTop.value.setHex(pr.skyTop); u.uMid.value.setHex(pr.skyMid); u.uHor.value.setHex(pr.skyHorizon);
const t = mode === 'twilight', q = mode === 'squall';
u.uCov.value = q ? .28 : t ? .50 : .49;
u.uCLit.value.setHex(q ? 0xb6cadc : t ? 0xd4b6c4 : 0xfff6e8);
u.uCShd.value.setHex(q ? 0x3c536a : t ? 0x354970 : 0xb0c0d4);
u.uCRim.value.setHex(q ? 0xdbeafe : t ? 0xf59e6c : 0xffc98a);
u.uGlow.value = q || t ? .30 : 1; u.uMoon.value = t ? 1 : 0;
u.uSun.value.set(q || t ? -.65 : -.82, q || t ? .14 : .19, q || t ? -.45 : .26).normalize();
dome.position.set(ac.x, 0, ac.z);
}
return { update };
}
