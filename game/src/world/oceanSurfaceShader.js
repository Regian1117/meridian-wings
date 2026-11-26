import*as THREE from '../../vendor/three.module.min.js';

export function createOceanSurface(scene){
const C=THREE.Color;
const u={
uTime:{value:0},uDeep:{value:new C(0x134e70)},uShal:{value:new C(0x26a0ab)},uSun:{value:new C(0xffd9a8)},
uFogC:{value:new C(0xe8bc94)},uDir:{value:new THREE.Vector3(-.92,.21,-.08).normalize()},uGlow:{value:0},uStorm:{value:0},uFogD:{value:.00039},
};
const mat=new THREE.ShaderMaterial({
uniforms:u,
vertexShader:`uniform float uTime;varying vec3 vW;void main(){vec3 p=position;p.y+=sin(p.x*.048+uTime*1.6)*.22+cos(p.z*.058-uTime*1.3)*.18;vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
fragmentShader:`#define I(x,z,a,b) length((vW.xz-vec2(x,z))/vec2(a,b))
uniform float uTime,uGlow,uStorm,uFogD;uniform vec3 uDeep,uShal,uSun,uFogC,uDir;varying vec3 vW;
void main(){float w1=sin(vW.x*.12+uTime*2.1)*cos(vW.z*.1-uTime*1.5),w2=cos(vW.x*.25-uTime*1.8)*sin(vW.z*.2+uTime*1.4),w3=sin((vW.x*.34-vW.z*.29)+uTime*2.5);
vec3 n=normalize(vec3((w1+w2*.6)*.16,1.,(w2-w1*.5)*.14)),vd=normalize(cameraPosition-vW),hv=normalize(normalize(uDir)+vd);
float fr=pow(1.-max(dot(vd,n),0.),3.),sp=pow(max(dot(n,hv),0.),58.),pa=pow(max(dot(n,hv),0.),8.)*(.45+.55*w1);
float bI=min(I(-340.,290.,82.,70.),min(I(-45.,340.,70.,62.),min(I(875.,225.,72.,60.),I(-620.,185.,94.,78.))));
float d=min(bI,min(min(I(-100.,-150.,440.,175.),I(-25.,-15.,365.,46.)),min(I(0.,78.,265.,82.),min(I(-120.,-390.,490.,230.),min(I(640.,235.,140.,130.),I(-1020.,-460.,840.,640.))))));
float sh=1.-smoothstep(.56,1.38,d),sss=pow(max(0.,(w1+w2*.6)*.5+.30),2.)*(.22+.52*sh)*(1.-uGlow*.65);
float fm=smoothstep(.95,1.03,d)*(1.-smoothstep(1.03,1.13,d))*(.55+.45*sin(d*42.-uTime*2.5+w1*2.));
float wc=smoothstep(.74-uStorm*.26,.98,w1*.55+w2*.45+w3*.26)*(.18+.52*uStorm);
vec3 c=mix(uDeep,uShal,.28+sh*.62+fr*.22)+vec3(.07,.34,.38)*sss*.18;
c=mix(c,vec3(.95,.98,1.),clamp(fm*.76+wc*.58,0.,.80));
float wf=(1.-smoothstep(18.,230.,abs(vW.z+205.)))*(1.-smoothstep(240.,480.,abs(vW.x)));
vec3 multi=mix(mix(vec3(1.,.78,.36),vec3(1.,.93,.74),smoothstep(-.4,.5,sin(vW.x*.018))),mix(vec3(.42,.82,1.),vec3(.98,.58,.28),smoothstep(-.3,.6,cos(vW.x*.025))),.4);
c+=multi*uGlow*wf*(.4+.42*max(0.,w1))+uSun*(sp*1.15+pa*.40+fr*.20);
float fd=length(cameraPosition-vW)*uFogD;
gl_FragColor=vec4(mix(uFogC,c,exp(-fd*fd)),1.);}`,
});
const g=new THREE.PlaneGeometry(8000,8000,72,72);g.rotateX(-Math.PI/2);scene.add(new THREE.Mesh(g,mat));
return{
update(t,m){
u.uTime.value=t;u.uGlow.value=m==='twilight'?1.35:m==='squall'?.85:.24;u.uStorm.value=m==='squall'?1:0;
const cfg=m==='twilight'?[0x1e5684,0x3596b8,0xfb923c,0x7a9cc4,.00038,-.65,.14,-.45]
:m==='squall'?[0x1e4c6b,0x3d889c,0xe2e8f0,0x6f8ca3,.00046,-.55,.25,-.40]:[0x134e70,0x26a0ab,0xffd9a8,0xe8bc94,.00039,-.92,.21,-.08];
u.uDeep.value.setHex(cfg[0]);u.uShal.value.setHex(cfg[1]);u.uSun.value.setHex(cfg[2]);u.uFogC.value.setHex(cfg[3]);
u.uFogD.value=cfg[4];u.uDir.value.set(cfg[5],cfg[6],cfg[7]).normalize();
},
};
}