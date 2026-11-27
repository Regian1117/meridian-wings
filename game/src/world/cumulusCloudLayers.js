import*as T from '../../vendor/three.module.min.js';
import{createRng}from '../core/rng.js';

export function createCumulusCloudLayers(scene,seed=1){
const{MeshStandardMaterial:SM,InstancedMesh:IM,IcosahedronGeometry:IG,Object3D:O}=T,M=Math,rng=createRng(seed+221),CL=26,PF=5,rr=(a,b)=>rng.range(a,b);
const HERO=[[-480,355,165],[-780,395,-90],[-640,330,-540],[-320,375,-720],[-1080,360,50]];
const P=[[-.52,0,.06,.76,.74,.82],[0,.04,-.04,1,.86,.95],[.52,0,.08,.74,.72,.80],[-.18,.54,-.02,.68,1.12,.74],[.22,.42,.04,.60,.96,.68]];
const sl=M.hypot(-.92,.21,-.08),[sX,sY,sZ]=[-.92/sl,.21/sl,-.08/sl];
const mat=new SM({color:0xfff6eb,emissive:0xe3aa82,emissiveIntensity:.38,roughness:.94,metalness:0,flatShading:true,transparent:true,opacity:.9,depthWrite:false});
const clouds=new IM(new IG(1,1),mat,CL*PF),d=new O();
for(let i=0;i<CL;i++){
const h=HERO[i];
let bx=h?h[0]:rr(-1500,1450),by=h?h[1]+55:rr(340,510),bz=h?h[2]:rr(-1250,980);
const vl=M.max(1,M.hypot(bx-515,by-48,bz-22));
if(((bx-515)*sX+(by-48)*sY+(bz-22)*sZ)/vl>.96)bz-=320;
const sx=rr(85,145),sy=rr(16,28),sz=rr(55,95);
for(let p=0;p<PF;p++){
const[ox,oy,oz,mx,my,mz]=P[p];
d.position.set(bx+ox*sx,by+oy*sy,bz+oz*sz);d.scale.set(sx*mx,sy*my,sz*mz);d.rotation.set(0,rr(0,M.PI),0);d.updateMatrix();
clouds.setMatrixAt(i*PF+p,d.matrix);
}
}
clouds.instanceMatrix.needsUpdate=true;scene.add(clouds);
const CF={twilight:[0x9aa9c9,0x455378,.48,.72],squall:[0x627890,0x2c3f54,.38,.82]};
return{
update(m){const[c,e,ei,op]=CF[m]||[0xfff6eb,0xe3aa82,.38,.9];mat.color.setHex(c);mat.emissive.setHex(e);mat.emissiveIntensity=ei;mat.opacity=op;},
};
}
