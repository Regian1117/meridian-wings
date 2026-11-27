import*as T from '../../vendor/three.module.min.js';

export function createOceanSurface(scene){
const C=T.Color,U=v=>({value:v});
const u={
t:U(0),dp:U(new C(0x134e70)),sh:U(new C(0x26a0ab)),sn:U(new C(0xffd9a8)),
fc:U(new C(0xe8bc94)),dr:U(new T.Vector3(-.92,.21,-.08).normalize()),gl:U(0),st:U(0),fd:U(.00039),
};
const mat=new T.ShaderMaterial({
uniforms:u,
vertexShader:`uniform float t;varying vec3 w;void main(){vec3 p=position;p.y+=sin(dot(p.xz,vec2(.045,.028))+t*1.6)*.18+cos(dot(p.xz,vec2(-.035,.052))-t*1.3)*.15;vec4 q=modelMatrix*vec4(p,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,
fragmentShader:`#define I(x,z,a,b) length((w.xz-vec2(x,z))/vec2(a,b))
#define S smoothstep
#define V vec3
uniform float t,gl,st,fd;uniform V dp,sh,sn,fc,dr;varying V w;
void main(){vec2 p1=vec2(.062,.038),p2=vec2(-.048,.094),p3=vec2(.115,-.082);
float k1=sin(dot(w.xz,p1)+t*1.9),k2=sin(dot(w.xz,p2)-t*1.5),k3=sin(dot(w.xz,p3)+t*2.4);
float g1=cos(dot(w.xz,p1)+t*1.9),g2=cos(dot(w.xz,p2)-t*1.5),g3=cos(dot(w.xz,p3)+t*2.4);
vec2 gr=(p1*g1+p2*g2*.85+p3*g3*.55)*1.45;
V n=normalize(V(-gr.x,1.,-gr.y)),vd=normalize(cameraPosition-w),hv=normalize(normalize(dr)+vd);
float fr=pow(1.-max(dot(vd,n),0.),3.),sp=pow(max(dot(n,hv),0.),56.),pa=pow(max(dot(n,hv),0.),8.)*(.45+.35*(k1+k2)*.5);
float bI=min(I(-340.,290.,82.,70.),min(I(-45.,340.,70.,62.),min(I(875.,225.,72.,60.),I(-620.,185.,94.,78.))));
float d=min(bI,min(min(I(-100.,-150.,440.,175.),I(-25.,-15.,365.,46.)),min(I(0.,78.,265.,82.),min(I(-120.,-390.,490.,230.),min(I(640.,235.,140.,130.),I(-1020.,-460.,840.,640.))))));
float sw=(k1*.45+k2*.35+k3*.2),s=1.-S(.56,1.38,d),ss=pow(max(0.,sw*.5+.35),2.)*(.22+.52*s)*(1.-gl*.65);
float fm=S(.95,1.03,d)*(1.-S(1.03,1.13,d))*(.55+.45*sin(d*42.-t*2.5+k1*1.8));
float wc=S(.68-st*.26,.96,sw*.75+.25)*(.16+.52*st);
V c=mix(dp,sh,.28+s*.62+fr*.22)+V(.07,.34,.38)*ss*.18;
c=mix(c,V(.95,.98,1.),clamp(fm*.76+wc*.58,0.,.8));
float wf=(1.-S(18.,230.,abs(w.z+205.)))*(1.-S(240.,480.,abs(w.x)));
V ml=mix(mix(V(1.,.78,.36),V(1.,.93,.74),S(-.4,.5,sin(w.x*.018))),mix(V(.42,.82,1.),V(.98,.58,.28),S(-.3,.6,cos(w.x*.025))),.4);
c+=ml*gl*wf*(.4+.4*max(0.,sw))+sn*(sp*1.12+pa*.4+fr*.2);
float k=length(cameraPosition-w)*fd;
gl_FragColor=vec4(mix(fc,c,exp(-k*k)),1.);}`,
});
const g=new T.PlaneGeometry(8000,8000,72,72);g.rotateX(-Math.PI/2);scene.add(new T.Mesh(g,mat));
return{
update(tm,m){
u.t.value=tm;u.gl.value=m==='twilight'?1.35:m==='squall'?.85:.24;u.st.value=m==='squall'?1:0;
const cfg=m==='twilight'?[0x1e5684,0x3596b8,0xfb923c,0x7a9cc4,.00038,-.65,.14,-.45]
:m==='squall'?[0x1e4c6b,0x3d889c,0xe2e8f0,0x6f8ca3,.00046,-.55,.25,-.4]:[0x134e70,0x26a0ab,0xffd9a8,0xe8bc94,.00039,-.92,.21,-.08];
u.dp.value.setHex(cfg[0]);u.sh.value.setHex(cfg[1]);u.sn.value.setHex(cfg[2]);u.fc.value.setHex(cfg[3]);
u.fd.value=cfg[4];u.dr.value.set(cfg[5],cfg[6],cfg[7]).normalize();
},
};
}
