import*as T from '../../vendor/three.module.min.js';

export function buildFuselageAssembly(mats,tex){
const{Group:G,Vector2:V,Mesh:M,BoxGeometry:B,CylinderGeometry:CY,SphereGeometry:SG,MeshStandardMaterial:SM}=T,PI=Math.PI,g=new G();
const{ivory:I,navy:N,gunmetal:G2,vermilion:V2}=mats;
const pts=[[.01,-4.75],[.28,-4.45],[.52,-3.7],[.68,-2.4],[.77,-.8],[.74,.9],[.5,2.6],[.24,4.3],[.02,4.75]].map(([x,y])=>new V(x,y));
const lth=new T.LatheGeometry(pts,20);lth.rotateX(PI/2);
const body=new M(lth,I);body.castShadow=true;g.add(body);
const add=(geo,mat,x,y,z,rx=0)=>{const m=new M(geo,mat);m.position.set(x,y,z);if(rx)m.rotation.x=rx;g.add(m);return m;};
add(new CY(.42,.62,1.55,16),N,0,-.02,-3.55,PI/2);add(new B(.44,.26,1.1),G2,0,-.52,-3.1);
[-.32,.32].forEach(ex=>add(new CY(.05,.05,.55,6),G2,ex,-.34,-3.35,PI/2));
add(new B(1.18,.1,4.2),V2,0,.04,.2);
const dm=new SM({map:tex?.decalMW04||null,roughness:.35});
add(new B(1.16,.34,1.85),dm,0,.08,1.75);
add(new SG(.62,16,12),mats.canopy,0,.56,-.45).scale.set(.92,.68,2.15);
add(new B(.86,.05,.05),G2,0,.74,-.95,.36);add(new B(.78,.04,.05),G2,0,.76,-.2,.12);
add(new B(.12,.52,1.45),N,0,.56,2.55,.24);add(new B(.14,1.7,1.45),N,0,.95,3.85,-.22);
const rudderPivot=new G();rudderPivot.position.set(0,.95,4.55);
const rud=new M(new B(.1,1.55,.62),V2);rud.position.z=.28;rudderPivot.add(rud);g.add(rudderPivot);
return{
group:g,rudderPivot,
setLivery(id,t=tex){
if(!t)return;
dm.map=id==='albatross'?t.decalMW08||t.decalMW04:t.decalMW04;
dm.needsUpdate=true;
},
};
}
