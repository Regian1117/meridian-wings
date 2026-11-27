import*as T from '../../vendor/three.module.min.js';

export function createOceanSurface(scene){
const C=T.Color,U=v=>({value:v}),u={t:U(0),dp:U(new C(0x177e89)),sh:U(new C(0x24a0a5)),sn:U(new C(0xffbfa0)),fc:U(new C(0xefb598)),dr:U(new T.Vector3(-.92,.21,-.08).normalize()),gl:U(0),st:U(0),fd:U(.00037)},mat=new T.ShaderMaterial({
uniforms:u,
vertexShader:`uniform float t;varying vec3 w;void main(){vec3 p=position;p.y+=sin(dot(p.xz,vec2(.045,.028))+t*1.6)*.18+cos(dot(p.xz,vec2(-.035,.052))-t*1.3)*.15;vec4 q=modelMatrix*vec4(p,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,
fragmentShader:`#define I(x,z,a,b) length((w.xz-W(x,z))/W(a,b))
#define S smoothstep
#define V vec3
#define W vec2
#define F float
#define P pow
#define N normalize
#define D dot
#define X mix
#define Q min
uniform F t,gl,st,fd;uniform V dp,sh,sn,fc,dr;varying V w;
void main(){W p1=W(.062,.038),p2=W(-.048,.094),p3=W(.115,-.082);
F k1=sin(D(w.xz,p1)+t*1.9),k2=sin(D(w.xz,p2)-t*1.5),k3=sin(D(w.xz,p3)+t*2.4),g1=cos(D(w.xz,p1)+t*1.9),g2=cos(D(w.xz,p2)-t*1.5),g3=cos(D(w.xz,p3)+t*2.4);
W gr=(p1*g1+p2*g2*.85+p3*g3*.55)*1.45;
V n=N(V(-gr.x,1.,-gr.y)),vd=N(cameraPosition-w),hv=N(N(dr)+vd);
F fr=P(1.-max(D(vd,n),0.),3.),sp=P(max(D(n,hv),0.),56.),pa=P(max(D(n,hv),0.),8.)*(.45+.35*(k1+k2)*.5);
F bI=Q(I(-340.,290.,82.,70.),Q(I(-45.,340.,70.,62.),Q(I(875.,225.,72.,60.),I(-620.,185.,94.,78.))));
F d=Q(bI,Q(Q(I(-100.,-150.,440.,175.),I(-25.,-15.,365.,46.)),Q(I(0.,78.,265.,82.),Q(I(-120.,-390.,490.,230.),Q(I(640.,235.,140.,130.),I(-1020.,-460.,840.,640.))))));
F sw=k1*.45+k2*.35+k3*.2,s=1.-S(.56,1.38,d),ss=P(max(0.,sw*.5+.35),2.)*(.22+.52*s)*(1.-gl*.65);
F fm=S(.95,1.03,d)*(1.-S(1.03,1.13,d))*(.55+.45*sin(d*42.-t*2.5+k1*1.8)),wc=S(.68-st*.26,.96,sw*.75+.25)*(.16+.52*st);
V c=X(X(dp,sh,.28+s*.62+fr*.22)+V(.09,.42,.44)*ss*.2,V(.95,.98,1.),clamp(fm*.76+wc*.58,0.,.8));
F wf=(1.-S(18.,230.,abs(w.z+205.)))*(1.-S(240.,480.,abs(w.x))),k=length(cameraPosition-w)*fd;
V ml=X(X(V(1.,.78,.36),V(1.,.93,.74),S(-.4,.5,sin(w.x*.018))),X(V(.42,.82,1.),V(.98,.58,.28),S(-.3,.6,cos(w.x*.025))),.4);
c+=ml*gl*wf*(.4+.4*max(0.,sw))+sn*(sp*1.12+pa*.4+fr*.22);
gl_FragColor=vec4(X(fc,c,exp(-k*k)),1.);}`,
}),g=new T.PlaneGeometry(8e3,8e3,72,72),CF={twilight:[0x1e5684,0x3596b8,0xfb923c,0x7a9cc4,.00038,-.65,.14,-.45],squall:[0x1b6478,0x2f98a6,0xe2e8f0,0x7392a8,.00041,-.55,.25,-.4]};
g.rotateX(-Math.PI/2);scene.add(new T.Mesh(g,mat));
return{update(tm,m){u.t.value=tm;u.gl.value=m=='twilight'?1.35:m=='squall'?.85:.24;u.st.value=m=='squall'?1:0;const c=CF[m]||[0x177e89,0x24a0a5,0xffbfa0,0xefb598,.00037,-.92,.21,-.08];['dp','sh','sn','fc'].map((k,i)=>u[k].value.setHex(c[i]));u.fd.value=c[4];u.dr.value.set(c[5],c[6],c[7]).normalize();}};
}