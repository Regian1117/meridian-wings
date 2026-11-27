import*as T from '../../vendor/three.module.min.js';

export function createVolcanoCaldera(scene,_tex,seed=1){
const{PlaneGeometry:PG,BufferAttribute:BA,Mesh:M,MeshStandardMaterial:SM,CylinderGeometry:CY,DoubleSide:DS}=T,{abs:A,pow:P,sin:S,cos:C,hypot:H,max:X,atan2:AT}=Math,F=Float32Array,PI=Math.PI,sm=smoothstep;
const s3=(a,i,r,g,b)=>{const k=i*3;a[k]=r;a[k+1]=g;a[k+2]=b;},f3=n=>new F(n*3),pg=(w,d,u,v)=>{const g=new PG(w,d,u,v);g.rotateX(-PI/2);return g;};
const rng=createRng(seed+41),cx=-1020,cz=-460,f2=(x,z,o=2)=>rng.fbm2D(x,z,o);
const pks=[[-1080,-520,355,310,260],[-840,-680,295,280,240],[-1340,-340,270,300,250],[-760,-290,215,240,220],[-1260,-710,320,280,250]];
function sampleVolcano(x,z){
if(H((x-cx)/860,(z-cz)/660)>1.05)return -4;
let env=0;
for(const[px,pz,amp,rx,rz]of pks)env=X(env,(1-sm(0,1,H((x-px)/rx,(z-pz)/rz)))*amp);
if(env<=1)return -4;
const r1=1-A(f2(x*.0055,z*.0055,3)*2-1),r2=1-A(f2(x*.014,z*.014)*2-1);
return X(-3,env*(.52+.52*r1*r1+.18*r2));
}
const geo=pg(1680,1280,88,72),pos=geo.attributes.position,col=f3(pos.count);
for(let i=0;i<pos.count;i++){
const x=pos.getX(i)+cx,z=pos.getZ(i)+cz,y=sampleVolcano(x,z),n=f2(x*.012,z*.012);
const sl=H(sampleVolcano(x+12,z)-y,sampleVolcano(x,z+12)-y)/12,snw=y>168&&sl<.72||y>235&&sl<1.05;
pos.setY(i,y);
s3(col,i,...(snw?[.95,.93,.92]:y>115?[.27+n*.08,.29+n*.07,.33+n*.07]:y>55?[.28,.33,.26]:y>4?[.16,.29,.18]:[.58,.55,.48]));
}
const paint=(g,cols,side,x=0,z=0)=>{g.setAttribute('color',new BA(cols,3));g.computeVertexNormals();const o=new M(g,new SM({vertexColors:true,roughness:side?.93:.88,flatShading:true,side}));o.position.set(x,0,z);scene.add(o);};
paint(geo,col,T.FrontSide,cx,cz);
for(const[sx,sz,sa,sw,sd]of[[-1620,-960,265,860,620],[-420,-1820,230,880,580],[1280,-1380,210,820,560]]){
const sg=pg(sw,sd,26,18),sp=sg.attributes.position,sc=f3(sp.count);
for(let i=0;i<sp.count;i++){
const lx=sp.getX(i),lz=sp.getZ(i),e=1-sm(.1,1,H(lx/(sw*.48),lz/(sd*.48))),r=1-A(f2((lx+sx)*.005,(lz+sz)*.005,3)*2-1),w=1-A(S((lx+sx)*.009)*C((lz+sz)*.009));
const sy=X(-4,e*sa*(.28+.56*r*r+.38*w*w)),f=sm(105,sa*.82,sy);sp.setY(i,sy);s3(sc,i,.2+f*.66,.3+f*.6,.42+f*.52);
}
paint(sg,sc,DS,sx,sz);
}
const rg=new CY(2880,2440,1,192,4,true),rp=rg.attributes.position,rc=f3(rp.count);
for(let i=0;i<rp.count;i++){
const x=rp.getX(i),z=rp.getZ(i),t=rp.getY(i)+.5,a=AT(x,z);
const spk=P(1-A(S(a*7.5+.6)),1.8)*.56+P(1-A(S(a*17+1.9)),2.2)*.32+P(1-A(S(a*31-.8)),2.6)*.18,open=sm(.52,-.2,C(a)),rad=H(x,z)+t*(spk-.4)*340,pk=open*(150+spk*320);
rp.setXYZ(i,S(a)*rad,t>.02?P(t,1.15)*pk:-6,C(a)*rad);
const sn=sm(.52,.92,t)*sm(135,240,pk);s3(rc,i,.19+sn*.68,.29+sn*.62,.42+sn*.52);
}
paint(rg,rc,DS);
return{sampleVolcano,update(){}};
}
import{createRng}from '../core/rng.js';
import{smoothstep}from '../core/mathUtils.js';
