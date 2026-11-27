import*as T from '../../vendor/three.module.min.js';
import{createRng}from '../core/rng.js';
import{smoothstep as sm}from '../core/mathUtils.js';

export function createCanyonCliffs(scene,tex,seed=1){
const{PlaneGeometry:PG,BufferAttribute:BA,Mesh:M,MeshStandardMaterial:SM,InstancedMesh:IM,ConeGeometry:CG,Object3D:O}=T,H=Math.hypot,rng=createRng(seed+77),isl=[[1230,-50,135,110,42],[1240,490,145,120,46]];
const isoH=(x,z,[cx,cz,rx,rz,pk])=>{
const d=H((x-cx)/rx,(z-cz)/rz);if(d>=1.15)return -4;
const m=1-sm(.25,1.12,d);return m*(pk*(.62+.38*rng.fbm2D(x*.014,z*.014,3)))-(1-m)*2.5;
};
const sampleCanyon=(x,z)=>Math.max(-4,isoH(x,z,isl[0]),isoH(x,z,isl[1])),tp=[],dm=new O();
for(const[cx,cz,rx,rz]of isl){
const g=new PG(rx*2.5,rz*2.5,26,22);g.rotateX(-Math.PI/2);
const p=g.attributes.position,cl=new Float32Array(p.count*3);
for(let i=0;i<p.count;i++){
const wx=p.getX(i)+cx,wz=p.getZ(i)+cz,wy=sampleCanyon(wx,wz),n=rng.fbm2D(wx*.03,wz*.03,2),k=i*3;
p.setY(i,wy);
[cl[k],cl[k+1],cl[k+2]]=wy<.35?[.54,.74,.68]:wy<4.4?[.89,.8,.61]:[.16+n*.12,.39+n*.12,.16+n*.05];
if(wy>5.5&&!(i%7)&&tp.length<24)tp.push([wx,wy,wz,2.2+i%3*.5]);
}
g.setAttribute('color',new BA(cl,3));g.computeVertexNormals();
const m=new M(g,new SM({vertexColors:true,map:tex.terrain,roughness:.88}));
m.position.set(cx,0,cz);scene.add(m);
}
if(tp.length){
const tr=new IM(new CG(2.8,7.2,7),new SM({color:0x2a6a2e,roughness:.84}),tp.length);
tp.forEach(([x,y,z,s],i)=>{dm.position.set(x,y+2.8,z);dm.scale.setScalar(s*.45);dm.updateMatrix();tr.setMatrixAt(i,dm.matrix);});
tr.instanceMatrix.needsUpdate=true;scene.add(tr);
}
return{sampleCanyon};
}
