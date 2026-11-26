import*as THREE from '../../vendor/three.module.min.js';

export function buildFuselageAssembly(mats,tex){
const{Group,Vector2:V,Mesh:M,BoxGeometry:B,CylinderGeometry:CY,SphereGeometry:SG,MeshStandardMaterial:SM}=THREE,g=new Group();
const{ivory:I,navy:N,gunmetal:G,vermilion:V2}=mats;
const pts=[[.01,-4.75],[.28,-4.45],[.52,-3.7],[.68,-2.4],[.77,-.8],[.74,.9],[.5,2.6],[.24,4.3],[.02,4.75]].map(([x,y])=>new V(x,y));
const lth=new THREE.LatheGeometry(pts,20);lth.rotateX(Math.PI/2);
const body=new M(lth,I);body.castShadow=true;g.add(body);
const add=(geo,mat,x,y,z,rx=0)=>{const m=new M(geo,mat);m.position.set(x,y,z);if(rx)m.rotation.x=rx;g.add(m);return m;};
add(new CY(.42,.62,1.55,16),N,0,-.02,-3.55,Math.PI/2);
add(new B(.44,.26,1.1),G,0,-.52,-3.1);
[-.32,.32].forEach((ex)=>add(new CY(.05,.05,.55,6),G,ex,-.34,-3.35,Math.PI/2));
add(new B(1.18,.10,4.2),V2,0,.04,.2);
const decalMat=new SM({map:tex?.decalMW04||null,roughness:.35});
add(new B(1.16,.34,1.85),decalMat,0,.08,1.75);
add(new SG(.62,16,12),mats.canopy,0,.56,-.45).scale.set(.92,.68,2.15);
add(new B(.86,.05,.05),G,0,.74,-.95,.36);add(new B(.78,.04,.05),G,0,.76,-.20,.12);
add(new B(.12,.52,1.45),N,0,.56,2.55,.24);
add(new B(.14,1.7,1.45),N,0,.95,3.85,-.22);
const rudderPivot=new Group();rudderPivot.position.set(0,.95,4.55);
const rud=new M(new B(.1,1.55,.62),V2);rud.position.z=.28;
rudderPivot.add(rud);g.add(rudderPivot);
return{
group:g,
rudderPivot,
setLivery(id,t=tex){
if(!t)return;
decalMat.map=id==='albatross'?(t.decalMW08||t.decalMW04):t.decalMW04;
decalMat.needsUpdate=true;
},
};
}