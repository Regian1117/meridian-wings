import * as THREE from '../../vendor/three.module.min.js';

export function createSkyAtmosphereDome(scene) {
const C = THREE.Color;
const u = {
uTop: { value: new C(0x2a5482) }, uMid: { value: new C(0x7ea2b8) }, uHor: { value: new C(0xf4c89e) },
uCLit: { value: new C(0xfff3e2) }, uCShd: { value: new C(0x9eb4c9) }, uCRim: { value: new C(0xffc88a) },
uSun: { value: new THREE.Vector3(-.82, .19, .26).normalize() }, uGlow: { value: 1 }, uMoon: { value: 0 }, uCov: { value: .44 },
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
vec2 p=d.xz/(max(0.,d.y)+.16);
float cir=smoothstep(.46,.76,fb(p*vec2(.55,1.35)+vec2(1.4,-.7)))*smoothstep(.07,.32,d.y)*.56;
float cum=smoothstep(uCov,uCov+.24,fb(p*.26+vec2(-.9,.6)))*(1.-smoothstep(.36,.88,d.y)*.45);
float cld=clamp((cum*.95+cir)*1.15*smoothstep(0.,.13,d.y),0.,.96),rim=pow(s,7.)*.55+pow(s,36.)*.85;
vec3 cc=mix(uCShd,uCLit,smoothstep(.12,.74,cum))+uCRim*rim*(.45+.65*(1.-cum*.5))*uGlow;
c=mix(c,cc,cld)+vec3(1.,.74,.44)*pow(s,22.)*.42*uGlow+vec3(1.,.95,.84)*smoothstep(.9986,.9996,s)*(1.-cld*.55)*uGlow;
if(uMoon>.1){vec3 m=normalize(vec3(-.52,.36,-.68));
c+=vec3(.95,.96,1.)*max(0.,smoothstep(.9978,.9985,dot(d,m))-smoothstep(.9978,.9986,dot(d,normalize(m+vec3(.022,.012,0.)))))*uMoon*(1.-cum*.32);}
gl_FragColor=vec4(c,1.);}`,
});
const dome = new THREE.Mesh(new THREE.SphereGeometry(4200, 32, 20), mat);
scene.add(dome);
function update(pr, mode, ac) {
u.uTop.value.setHex(pr.skyTop); u.uMid.value.setHex(pr.skyMid); u.uHor.value.setHex(pr.skyHorizon);
const t = mode === 'twilight', q = mode === 'squall';
u.uCov.value = q ? .22 : t ? .45 : .42;
u.uCLit.value.setHex(q ? 0xc5d6e6 : t ? 0xa3b2d9 : 0xfff8ec);
u.uCShd.value.setHex(q ? 0x435a70 : t ? 0x263457 : 0x7b89a8);
u.uCRim.value.setHex(q ? 0xdbeafe : t ? 0xf59e6c : 0xffd7a3);
u.uGlow.value = q ? .38 : t ? .85 : 1; u.uMoon.value = t ? 1 : 0;
u.uSun.value.set(q || t ? -.65 : -.82, q || t ? .14 : .19, q || t ? -.45 : .26).normalize();
dome.position.set(ac.x, 0, ac.z);
}
return { update };
}
