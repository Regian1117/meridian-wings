import*as T from '../../vendor/three.module.min.js';
import{createRng}from '../core/rng.js';

export function createCitySkylineDistrict(scene,tex,seed=1){
const{BoxGeometry:B,CylinderGeometry:C,SphereGeometry:S,Mesh:M,InstancedMesh:IM,MeshStandardMaterial:SM,MeshBasicMaterial:BM,Sprite:SP,SpriteMaterial:PM,Object3D:O,Color:CL,AdditiveBlending:AB}=T;
const rg=createRng(seed+109),rr=(a,b)=>rg.range(a,b),fm=(m,c)=>new SM({map:tex.skylineDay,emissiveMap:m,emissive:new CL(c),emissiveIntensity:.38,roughness:.42,metalness:.35}),sm=(c,r,m=0)=>new SM({color:c,roughness:r,metalness:m});
const wM=fm(tex.skylineNight,0xffd97d),cM=fm(tex.skylineCool,0xbae6fd),dM=sm(0x5b6e84,.42,.28),rM=sm(0x64748b,.84,.14);
const[ac,a2,rd]=[0xffd97d,0xfff3c4,0xef4444].map(c=>new BM({color:c})),MT=[wM,cM,rM,ac,a2,rd,[cM,rM,rM]];
const spM=[0xffd97d,0xfff3c4,0xbae6fd,0xff4444].map(c=>new PM({map:tex.halo,color:c,blending:AB,transparent:!0,opacity:.32,depthWrite:!1}));
const bx=new B(1,1,1),d=new O(),cl=new CL(),TN=[0xeee4d2,0xd8cbb6,0x9cb2c9,0x6c8299,0xbfa992],b=(x,y,z)=>new B(x,y,z),cy=(a,e,h,s)=>new C(a,e,h,s),sg=r=>new S(r,6,6),im=(g,m,n)=>new IM(g,m,n);
const u=(m,i,x,y,z,sx=1,sy=1,sz=1,t=-1)=>{if(t>=0){cl.setHex(TN[t%5]);m.setColorAt(i,cl);}d.position.set(x,y,z);d.scale.set(sx,sy,sz);d.updateMatrix();m.setMatrixAt(i,d.matrix);};
const ad=(g,m,x,y,z,rz=0)=>{const o=new M(g,m);o.position.set(x,y,z);if(rz)o.rotation.z=rz;scene.add(o);};
const sp=(x,y,z,s,ci=0)=>{const p=new SP(spM[ci]);p.position.set(x,y,z);p.scale.set(s,s,1);scene.add(p);};
[
[-155,-345,208,24,3,[[0,30,72,30,36,0],[0,24,52,24,96,0],[0,16,32,16,136,0],[0,10,20,10,160,0],[0,11,5,11,170,3],[1,.5,1.2,26,184,2],[2,1.6,198,5]],[[-13,-13],[13,-13],[-13,13],[13,13]]],
[52,-355,174,20,2,[[0,24,134,24,67,1],[0,25,5,25,84,4],[0,22,24,22,142,1,.78],[0,16,2,16,158,4]]],
[-315,-340,188,22,3,[[1,9,17,142,71,6,8],[1,12,13,5,144,4,8],[1,.7,2.2,34,163,2,6],[2,1.5,180,5]]],
[-48,-425,138,20,1,[...[-13,13].flatMap(t=>[[0,16,120,16,60,1,0,t],[0,11,8,11,124,3,0,t]]),[0,26,6,7,86,4]]],
[345,-325,152,20,0,[[0,24,106,24,53,0],[1,10,10,22,114,3,12,0,Math.PI/2],[1,.8,1.8,24,130,2,6]]],
].map(([x,z,hy,hs,hci,parts,fins])=>{
parts.map(q=>ad(q[0]?q[0]<2?cy(q[1],q[2],q[3],q[6]||6):sg(q[1]):b(q[1],q[2],q[3]),MT[q[0]>1?q[3]:q[5]],x+(q[7]||0),10+(q[0]>1?q[2]:q[4]),z,q[0]?q[8]||0:q[6]||0));
fins?.map(([fx,fz])=>ad(b(2,120,2),rM,x+fx,70,z+fz));sp(x,hy,z,hs,hci);
});
[-232,-310,-390].map(z=>ad(b(1e3,.8,3.2),ac,20,10.6,z));
[-360,-210,-60,90,290,420].map(x=>ad(b(3,.8,300),ac,x,10.6,-370));
const b6=m=>[m,m,rM,rM,m,m],N=60,NA=10,NC=16,fW=im(bx,b6(wM),40),fC=im(bx,b6(cM),30),fD=im(bx,dM,10);
const cr=im(bx,rM,N+NA),sr=im(cy(.28,.45,1,5),rM,24),bn=im(sg(1),rd,24),clM=im(cy(12,14,1,10),MT[6],NC),cR=im(cy(12.6,12.6,2.8,10),rM,NC);
let wi=0,ci=0,di=0,si=0,ki=0;
for(let i=0;i<N;i++){
const e=i>=42,x=e?rr(260,520):rr(-480,140),z=e?rr(-440,-242):rr(-510,-245),w=rr(16,33),dp=rr(16,32),h=z>-285?rr(28,56):e?rr(42,92):rr(52,118);
const tg=!(i%6)&&di<10?[fD,di++]:i%5<2&&ci<20?[fC,ci++]:wi<30?[fW,wi++]:0;
if(tg)u(tg[0],tg[1],x,10+h*.5,z,w,h,dp,i);
u(cr,ki++,x,10+h+3.5,z,w*.66,7,dp*.66);if(h>74&&si<24){u(sr,si,x,10+h+12,z,1,12,1);u(bn,si++,x,10+h+18,z);}
}
for(let i=0;i<NC;i++){const x=-430+i*58+rr(-10,10),z=rr(-295,-245),h=rr(44,92);u(clM,i,x,10+h*.5,z,1,h,1,i);u(cR,i,x,10+h+1.4,z);}
for(let i=0;i<NA;i++){
const x=-380+i*92+rr(-12,12),z=rr(-395,-275),h=rr(58,112);
u(fW,wi++,x,10+h*.28,z,30,h*.56,28,i);u(fC,ci++,x,10+h*.76,z,20,h*.4,18,i);u(cr,ki++,x,10+h*.98,z,12,8,12);
}
fW.count=wi;fC.count=ci;fD.count=di;cr.count=ki;sr.count=bn.count=si;scene.add(fW,fC,fD,cr,sr,bn,clM,cR);
for(let i=0;i<16;i++){const x=-440+i*58;ad(b(48,1.2,1.6),ac,x,11,-228);sp(x,15,-226,18,i%2);if(i<9)sp(-360+i*90,18,-310-i%2*80,16,(i+1)%3);}
[-260,-40,290].map(x=>{ad(b(20,2,46),rM,x,2.5,-196);ad(b(10,1.4,3),ac,x,4.2,-180);sp(x,6,-178,16,1);});
return{
update(m){
const g=m=='golden',t=m=='twilight',op=g?.32:t?.84:.68,dm=tex.skylineDay;
wM.map=g?dm:tex.skylineNight;cM.map=g?dm:tex.skylineCool;wM.emissiveIntensity=g?.38:t?1.24:.96;cM.emissiveIntensity=g?.32:t?1.12:.88;
spM.map(s=>{s.opacity=op;});rM.color.setHex(g?0x64748b:0x243144);wM.needsUpdate=cM.needsUpdate=!0;
},
};
}
