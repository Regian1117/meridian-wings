import*as T from '../../vendor/three.module.min.js';

export function createIslandRunwayAirport(scene,tex){
const{BoxGeometry:B,CylinderGeometry:C,ConeGeometry:CN,TorusGeometry:TR,PlaneGeometry:PL,Mesh:M,InstancedMesh:IM,MeshStandardMaterial:SM,MeshBasicMaterial:BM,Object3D:O,Group:G,DoubleSide:DS}=T,PI=Math.PI;
const gp=(p,x,y,z,ry=0,sc)=>{const g=new G();g.position.set(x,y,z);if(ry)g.rotation.y=ry;if(sc)g.scale.setScalar(sc);p.add(g);return g;};
const grp=new G(),std=(c,r=.7)=>new SM({color:c,roughness:r}),bm=(c,o=1)=>new BM(o<1?{color:c,transparent:true,opacity:o,depthWrite:false,side:DS}:{color:c});
const add=(pr,g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new M(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);pr.add(o);return o;};
const bx=(pr,w,h,d,m,x,y,z,rx=0,ry=0,rz=0)=>add(pr,new B(w,h,d),m,x,y,z,rx,ry,rz);
const cy=(pr,a,b,h,s,m,x,y,z,rx=0,ry=0,rz=0)=>add(pr,new C(a,b,h,s),m,x,y,z,rx,ry,rz);
const bay=bm(0xfde68a),whM=std(0xf8fafc,.45),glM=std(0x0e7490,.25),nvM=std(0x0f172a,.4),wkM=bm(0xe0f2fe,.38),red=std(0xdc2626,.5);
bx(grp,730,14,52,std(0x262b33,.9),-30,7,0);
bx(grp,700,.4,38,new SM({map:tex.runway,roughness:.78}),-30,14.08,0).receiveShadow=true;
bx(grp,210,.35,76,std(0x334155,.85),-70,14.02,-56).receiveShadow=true;
for(const hx of[-110,-52]){
bx(grp,44,15,28,std(0x475569,.6),hx,21.5,-78);
add(grp,new C(14,14,46,12,1,0,0,PI),std(0x1e293b,.5),hx,29,-78,0,PI/2,PI/2);
add(grp,new PL(34,11),bay,hx,20,-63.8);
}
[[58,12,22,std(0x334155,.4),22,20,-76],[54,6.5,22.4,bay,22,20.5,-76],[112,2.8,30,std(0x5c3d28,.85),-442,5.2,62],[22,9,14,std(0x7c3a16,.8),-482,11,38],[22.4,1.2,14.4,bm(0xfde047),-482,12,38],[445,.06,64,bm(0x1fa8b8,.52),0,.16,94],[440,.06,4,bm(0xf8fafc,.72),0,.2,112],[430,1.5,58,std(0xe6ce94,.9),-10,.85,80],[410,1.4,44,std(0xd6b676,.88),-10,1.65,68],[7,.8,28,std(0x784421,.85),58,1.3,102]]
.forEach(([w,h,d,m,x,y,z])=>bx(grp,w,h,d,m,x,y,z));
cy(grp,3.4,4.6,30,8,std(0xcbd5e1,.6),62,29,-72);
cy(grp,6.4,4.4,5.2,8,new SM({color:0x38bdf8,emissive:0x38bdf8,emissiveIntensity:.65}),62,46.2,-72);
const piv=gp(grp,62,49.5,-72);add(piv,new CN(16,140,12,1,1),bm(0xfef08a,.16),70,0,0,0,0,PI/2);
cy(grp,.18,.22,9,6,whM,250,18.5,-28);
const sock=add(grp,new CN(.9,3.8,8,1,1),new SM({color:0xf97316,side:DS}),250,22.8,-26.2,0,0,-PI/2);
const lpG=new T.SphereGeometry(1,6,6),lmM=bm(0xfde047);
for(let i=0;i<6;i++)add(grp,lpG,lmM,-490+i*19,8,48);
const fw=gp(grp,-438,42,62,.48),wh=gp(fw,0,0,0);
for(const z of[-2.6,2.6])for(const s of[-1,1])bx(fw,2.2,40,2.2,std(0xf1f5f9,.5),s*10,-18,z,0,0,s*.28);
add(wh,new TR(30,1.35,8,28),std(0xef4444,.45));add(wh,new TR(23,.7,6,24),std(0xfde047,.4));
cy(wh,2.6,2.6,5,10,std(0xfde047,.4),0,0,0,PI/2);
const spkG=new B(.7,60,.7),gndG=new B(3.2,3.8,3.2),gCs=[0xf59e0b,0xfef08a,0xef4444];
for(let i=0;i<12;i++){const a=i*PI/6;if(i<6)add(wh,spkG,whM,0,0,0,0,0,a);add(wh,gndG,std(gCs[i%3],.4),Math.cos(a)*30,Math.sin(a)*30,0);}
const lh=gp(grp,-386,18,92),lhP=gp(lh,0,18.5,0);
[[3.4,5.2,32,whM,0],[4.1,4.4,4.2,red,-4],[3.7,3.9,4.2,red,7],[3.1,3.1,4.6,bm(0xfef08a),18.2]].forEach(([a,b,h,m,y])=>cy(lh,a,b,h,12,m,0,y,0));
add(lhP,new CN(12,110,10,1,1),bm(0xfef08a,.16),55,0,0,0,0,PI/2);
const cCs=[0xea580c,0x0ea5e9,0x16a34a,0xeab308,0xdc2626,0x14b8a6];
[[185,178,-.32,1],[-45,205,.24,.85]].forEach(([sx,sz,ry,sc],ci)=>{
const sh=gp(grp,sx,0,sz,ry,sc);
bx(sh,64,5.5,13,nvM,0,2.2,0);bx(sh,65,1.4,13.4,std(0x991b1b,.7),0,.6,0);
bx(sh,10,10,11,whM,-22,9,0);bx(sh,10.3,2,9,glM,-22,12.2,0);cy(sh,1.4,1.8,5,8,red,-26,16,0);
add(sh,new PL(78,16),wkM,4,.14,0,-PI/2);
for(let r=0;r<5;r++)for(let t=0;t<2;t++)bx(sh,8,2.6,4.6,std(cCs[(r+t*2+ci)%6],.55),-9+r*9.6,6.3+t*2.7,-2.7+t*5.4);
});
const yt=[[265,118],[220,142],[175,112],[135,155],[95,108],[55,146],[10,122],[-35,158],[-80,116]],NY=yt.length,d=new O();
const yL=[[new B(3.8,1.5,14),whM,.75],[new B(3.95,.45,14.2),nvM,.28],[new B(2.9,1.1,8.2),whM,1.85],[new B(3,.65,4.2),glM,2.05],[new C(.08,.12,3.2,5),std(0xcbd5e1,.4),3.7],[new B(3.2,.08,15),wkM,.12]].map(([g,m,y])=>[new IM(g,m,NY),y]);
yt.forEach(([x,z],i)=>{d.rotation.set(0,1.2+Math.sin(i*1.7)*.5,0);yL.forEach(([im,y])=>{d.position.set(x,y,z);d.updateMatrix();im.setMatrixAt(i,d.matrix);});});
const NP=14,pT=new IM(new C(.22,.38,6.8,6),std(0x6c4224,.88),NP),pF=new IM(new B(.45,.12,4.4),std(0x22c55e,.7),NP*5);
for(let i=0;i<NP;i++){
const px=-195+i*30,pz=56+i%4*11;d.position.set(px,4.8,pz);d.rotation.set(.18+i%3*.06,i*.9,0);d.updateMatrix();pT.setMatrixAt(i,d.matrix);
for(let f=0;f<5;f++){d.position.set(px,8.2,pz+1.2);d.rotation.set(.38,f*PI*.4+i,0);d.updateMatrix();pF.setMatrixAt(i*5+f,d.matrix);}
}
grp.add(...yL.map(v=>v[0]),pT,pF);scene.add(grp);
return{update(t,xw){sock.rotation.y=Math.sin(t*3.8)*.14+Math.min(.6,xw*.03);piv.rotation.y=-.6+t*.65;wh.rotation.z=t*.22;lhP.rotation.y=t*.9;}};
}
