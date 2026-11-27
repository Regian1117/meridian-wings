import*as T from '../../vendor/three.module.min.js';

export function buildCockpitInterior3D(mats){
const{Group:G,Mesh:M,BoxGeometry:B,MeshStandardMaterial:SM}=T,PI=Math.PI;
const grp=new G(),sm=new SM({color:0x1e293b,roughness:.6}),gl=new M(new B(1.56,.16,.72),new SM({color:0x1e293b,roughness:.65,metalness:.35}));
gl.position.set(0,.18,-1.12);
const cmb=new G();cmb.position.set(0,.34,-1.04);cmb.rotation.x=-.12;
const bar=new M(new B(.44,.03,.04),sm);bar.position.y=-.11;
cmb.add(bar,new M(new T.PlaneGeometry(.36,.22),new T.MeshBasicMaterial({color:0x38bdf8,transparent:true,opacity:.14,depthWrite:false,side:T.DoubleSide})));
const yk=new G();yk.position.set(0,.08,-.78);
const hrn=new M(new T.TorusGeometry(.18,.025,8,18,PI*1.35),mats.gunmetal);hrn.rotation.z=-PI*.18;
yk.add(hrn,new M(new B(.16,.09,.06),mats.vermilion));
const pG=new B(.05,.64,.05);
const mkP=(x,rz)=>{
const p=new M(pG,sm);
p.position.set(x,.54,-.82);
p.rotation.z=rz;p.rotation.x=.28;return p;
};
const cw=new M(new T.CylinderGeometry(.32,.46,1.45,14),mats.navy);
cw.rotation.x=PI/2;cw.position.set(0,-.22,-2.6);
grp.add(gl,cmb,yk,mkP(-.84,.34),mkP(.84,-.34),cw);grp.visible=false;
return{
group:grp,
update(c,vis){
grp.visible=vis;if(!vis)return;
yk.rotation.z=-c.roll*.65;yk.rotation.x=c.pitch*.22;
},
};
}
