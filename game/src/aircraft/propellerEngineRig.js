import*as T from '../../vendor/three.module.min.js';

export function buildPropellerEngineRig(mats,tex){
const{Group:G,Mesh:M,BoxGeometry:B}=T,PI=Math.PI,g=new G(),sp=new M(new T.ConeGeometry(.32,.72,14),mats.vermilion),blds=new G();
g.position.set(0,-.02,-4.45);sp.rotation.x=-PI/2;sp.position.z=-.2;g.add(sp);
for(let i=0;i<3;i++){
const h=new G(),b=new M(new B(.16,1.42,.04),mats.gunmetal),t=new M(new B(.17,.2,.045),mats.vermilion);
h.rotation.z=i*PI*2/3;b.position.y=.78;t.position.y=1.4;h.add(b,t);blds.add(h);
}
g.add(blds);
const bMat=new T.MeshBasicMaterial({map:tex.propDisc,transparent:!0,opacity:.36,depthWrite:!1,side:T.DoubleSide}),disc=new M(new T.CircleGeometry(1.52,24),bMat);
disc.position.z=-.05;g.add(disc);
return{group:g,update(ac,inC=!1,isTwin=!1){g.visible=!isTwin;if(isTwin)return;blds.visible=!inC;blds.rotation.z=ac.propAngle;disc.rotation.z=-ac.propAngle*.4;bMat.opacity=inC?.16:Math.min(.55,.14+ac.rpm*.42);}};
}
