import*as THREE from '../../vendor/three.module.min.js';
import{createRng}from '../core/rng.js';

export function createCitySkylineDistrict(scene,tex,seed=1){
const{BoxGeometry:BG,CylinderGeometry:CG,SphereGeometry:SG,Mesh,InstancedMesh:IM,MeshStandardMaterial:SM,MeshBasicMaterial:BM,Sprite,SpriteMaterial:SP,Object3D,Color,AdditiveBlending}=THREE;
const rng=createRng(seed+109),fm=(m,c)=>new SM({map:tex.skylineDay,emissiveMap:m,emissive:new Color(c),emissiveIntensity:.38,roughness:.42,metalness:.35});
const wM=fm(tex.skylineNight,0xffd97d),cM=fm(tex.skylineCool,0xbae6fd),dM=new SM({color:0x5b6e84,roughness:.42,metalness:.28});
const rM=new SM({color:0x64748b,roughness:.84,metalness:.14}),acc=new BM({color:0xffd97d}),acc2=new BM({color:0xfff3c4}),red=new BM({color:0xef4444});
const MT=[wM,cM,rM,acc,acc2,red,[cM,rM,rM]],spM=[0xffd97d,0xfff3c4,0xbae6fd,0xff4444].map((c)=>new SP({map:tex.halo,color:c,blending:AdditiveBlending,transparent:true,opacity:.32,depthWrite:false}));
const box=new BG(1,1,1),d=new Object3D(),col=new Color(),TONES=[0xeee4d2,0xd8cbb6,0x9cb2c9,0x6c8299,0xbfa992];
const put=(im,i,x,y,z,sx=1,sy=1,sz=1)=>{d.position.set(x,y,z);d.scale.set(sx,sy,sz);d.updateMatrix();im.setMatrixAt(i,d.matrix);};
const add=(g,m,x,y,z,rz=0)=>{const o=new Mesh(g,m);o.position.set(x,y,z);if(rz)o.rotation.z=rz;scene.add(o);};
const sp=(x,y,z,s,ci=0)=>{const p=new Sprite(spM[ci]);p.position.set(x,y,z);p.scale.set(s,s,1);scene.add(p);};
for(const[x,z,hy,hs,hci,parts,fins]of[
[-155,-345,208,24,3,[[0,30,72,30,36,0],[0,24,52,24,96,0],[0,16,32,16,136,0],[0,10,20,10,160,0],[0,11,5,11,170,3],[1,.5,1.2,26,184,2],[2,1.6,198,5]],[[-13,-13],[13,-13],[-13,13],[13,13]]],
[52,-355,174,20,2,[[0,24,134,24,67,1],[0,25,5,25,84,4],[0,22,24,22,142,1,.78],[0,16,2,16,158,4]]],
[-315,-340,188,22,3,[[1,9,17,142,71,6,8],[1,12,13,5,144,4,8],[1,.7,2.2,34,163,2,6],[2,1.5,180,5]]],
[-48,-425,138,20,1,[[-13],[13]].flatMap(([t])=>[[0,16,120,16,60,1,0,t],[0,11,8,11,124,3,0,t]]).concat([[0,26,6,7,86,4]])],
[345,-325,152,20,0,[[0,24,106,24,53,0],[1,10,10,22,114,3,12,0,Math.PI/2],[1,.8,1.8,24,130,2,6]]],
]){
for(const q of parts)add(q[0]===0?new BG(q[1],q[2],q[3]):q[0]===1?new CG(q[1],q[2],q[3],q[6]||6):new SG(q[1],6,6),MT[q[0]===2?q[3]:q[5]],x+(q[7]||0),10+(q[0]===2?q[2]:q[4]),z,q[0]===0?(q[6]||0):(q[8]||0));
if(fins)for(const[fx,fz]of fins)add(new BG(2,120,2),rM,x+fx,70,z+fz);
sp(x,hy,z,hs,hci);
}
[-232,-310,-390].forEach((z)=>add(new BG(1000,.8,3.2),acc,20,10.6,z));
[-360,-210,-60,90,290,420].forEach((x)=>add(new BG(3,.8,300),acc,x,10.6,-370));
const bx6=(m)=>[m,m,rM,rM,m,m],N=60,NA=10,NC=16,fW=new IM(box,bx6(wM),40),fC=new IM(box,bx6(cM),30),fD=new IM(box,dM,10);
const crw=new IM(box,rM,N+NA),spr=new IM(new CG(.28,.45,1,5),rM,24),bcn=new IM(new SG(1,6,6),red,24),cyl=new IM(new CG(12,14,1,10),MT[6],NC),cR=new IM(new CG(12.6,12.6,2.8,10),rM,NC);
let wi=0,ci=0,di=0,si=0,ki=0;
for(let i=0;i<N;i++){
const e=i>=42,bx=e?rng.range(260,520):rng.range(-480,140),bz=e?rng.range(-440,-242):rng.range(-510,-245),bw=rng.range(16,33),bd=rng.range(16,32);
const bh=bz>-285?rng.range(28,56):e?rng.range(42,92):rng.range(52,118),pt=(im,k)=>{im.setColorAt(k,col);put(im,k,bx,10+bh*.5,bz,bw,bh,bd);};
col.setHex(TONES[i%5]);if(i%6===0&&di<10)pt(fD,di++);else if(i%5<2&&ci<20)pt(fC,ci++);else if(wi<30)pt(fW,wi++);
put(crw,ki++,bx,10+bh+3.5,bz,bw*.66,7,bd*.66);if(bh>74&&si<24){put(spr,si,bx,10+bh+12,bz,1,12,1);put(bcn,si++,bx,10+bh+18,bz);}
}
for(let i=0;i<NC;i++){const x=-430+i*58+rng.range(-10,10),z=rng.range(-295,-245),h=rng.range(44,92);col.setHex(TONES[i%5]);cyl.setColorAt(i,col);put(cyl,i,x,10+h*.5,z,1,h,1);put(cR,i,x,10+h+1.4,z);}
for(let i=0;i<NA;i++){
const x=-380+i*92+rng.range(-12,12),z=rng.range(-395,-275),h=rng.range(58,112);col.setHex(TONES[i%5]);
fW.setColorAt(wi,col);put(fW,wi++,x,10+h*.28,z,30,h*.56,28);fC.setColorAt(ci,col);put(fC,ci++,x,10+h*.76,z,20,h*.4,18);put(crw,ki++,x,10+h*.98,z,12,8,12);
}
fW.count=wi;fC.count=ci;fD.count=di;crw.count=ki;spr.count=bcn.count=si;scene.add(fW,fC,fD,crw,spr,bcn,cyl,cR);
for(let i=0;i<16;i++){const x=-440+i*58;add(new BG(48,1.2,1.6),acc,x,11,-228);sp(x,15,-226,18,i%2);}
for(let i=0;i<9;i++)sp(-360+i*90,18,-310-(i%2)*80,16,(i+1)%3);
for(const px of[-260,-40,290]){add(new BG(20,2,46),rM,px,2.5,-196);add(new BG(10,1.4,3),acc,px,4.2,-180);sp(px,6,-178,16,1);}
return{
update(m){
const day=m==='golden',op=day?.32:m==='twilight'?.84:.68;
wM.map=day?tex.skylineDay:tex.skylineNight;cM.map=day?tex.skylineDay:tex.skylineCool;
wM.emissiveIntensity=day?.38:m==='twilight'?1.24:.96;cM.emissiveIntensity=day?.32:m==='twilight'?1.12:.88;
spM.forEach((s)=>{s.opacity=op;});rM.color.setHex(day?0x64748b:0x243144);wM.needsUpdate=cM.needsUpdate=true;
},
};
}