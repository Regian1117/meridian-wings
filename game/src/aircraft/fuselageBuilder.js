import*as T from '../../vendor/three.module.min.js';

export function buildFuselageAssembly(mats,tex){
const{Group:G,Vector2:V,Mesh:M,BoxGeometry:B,CylinderGeometry:CY,SphereGeometry:SG,MeshStandardMaterial:SM}=T,PI=Math.PI,g=new G();
const{ivory:I,navy:N,gunmetal:G2,vermilion:V2}=mats,bx=(w,h,d)=>new B(w,h,d);
const pts=[[.01,-4.75],[.28,-4.45],[.52,-3.7],[.68,-2.4],[.77,-.8],[.74,.9],[.5,2.6],[.24,4.3],[.02,4.75]].map(([x,y])=>new V(x,y));
const lth=new T.LatheGeometry(pts,20),body=new M(lth,I),dm=new SM({map:tex?.decalMW04||null,roughness:.35}),rudderPivot=new G();
lth.rotateX(PI/2);body.castShadow=!0;g.add(body);
const ad=(geo,mat,x,y,z,rx=0)=>{const m=new M(geo,mat);m.position.set(x,y,z);if(rx)m.rotation.x=rx;g.add(m);return m;};
ad(new CY(.42,.62,1.55,16),N,0,-.02,-3.55,PI/2);
[-.32,.32].map(ex=>ad(new CY(.05,.05,.55,6),G2,ex,-.34,-3.35,PI/2));
[[bx(.44,.26,1.1),G2,0,-.52,-3.1],[bx(1.18,.1,4.2),V2,0,.04,.2],[bx(1.16,.34,1.85),dm,0,.08,1.75],
[bx(.86,.05,.05),G2,0,.74,-.95,.36],[bx(.78,.04,.05),G2,0,.76,-.2,.12],
[bx(.12,.52,1.45),N,0,.56,2.55,.24],[bx(.14,1.7,1.45),N,0,.95,3.85,-.22]].map(q=>ad(...q));
ad(new SG(.62,16,12),mats.canopy,0,.56,-.45).scale.set(.92,.68,2.15);
rudderPivot.position.set(0,.95,4.55);
const rud=new M(bx(.1,1.55,.62),V2);rud.position.z=.28;rudderPivot.add(rud);g.add(rudderPivot);
return{
group:g,rudderPivot,
setLivery(id,t=tex){
if(!t)return;
dm.map=id=='albatross'?t.decalMW08||t.decalMW04:t.decalMW04;
dm.needsUpdate=!0;
},
};
}