import*as T from '../../vendor/three.module.min.js';

export function buildCockpitInterior3D(mats){
const{Group:G,Mesh:M,BoxGeometry:B,MeshStandardMaterial:SM}=T,P=Math.PI,gr=new G(),bx=(w,h,d)=>new B(w,h,d),sm=new SM({color:0x1e293b,roughness:.6});
const gl=new M(bx(1.56,.16,.72),new SM({color:0x1e293b,roughness:.65,metalness:.35})),cb=new G(),br=new M(bx(.44,.03,.04),sm),yk=new G(),hr=new M(new T.TorusGeometry(.18,.025,8,18,P*1.35),mats.gunmetal),pG=bx(.05,.64,.05);
gl.position.set(0,.18,-1.12);cb.position.set(0,.34,-1.04);cb.rotation.x=-.12;br.position.y=-.11;
cb.add(br,new M(new T.PlaneGeometry(.36,.22),new T.MeshBasicMaterial({color:0x38bdf8,transparent:!0,opacity:.14,depthWrite:!1,side:T.DoubleSide})));
yk.position.set(0,.08,-.78);hr.rotation.z=-P*.18;yk.add(hr,new M(bx(.16,.09,.06),mats.vermilion));
const mk=(x,rz)=>{
const p=new M(pG,sm);p.position.set(x,.54,-.82);p.rotation.set(.28,0,rz);return p;
};
const cw=new M(new T.CylinderGeometry(.32,.46,1.45,14),mats.navy);
cw.rotation.x=P/2;cw.position.set(0,-.22,-2.6);
gr.add(gl,cb,yk,mk(-.84,.34),mk(.84,-.34),cw);gr.visible=!1;
return{
group:gr,
update(c,vis){
gr.visible=vis;if(!vis)return;
yk.rotation.z=-c.roll*.65;yk.rotation.x=c.pitch*.22;
},
};
}