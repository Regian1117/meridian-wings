import*as T from '../../vendor/three.module.min.js';

export function buildPropellerEngineRig(mats,tex){
const{Group:G,Mesh:M,BoxGeometry:B}=T,PI=Math.PI,g=new G();
g.position.set(0,-.02,-4.45);
const sp=new M(new T.ConeGeometry(.32,.72,14),mats.vermilion);
sp.rotation.x=-PI/2;sp.position.z=-.2;g.add(sp);
const blds=new G();
for(let i=0;i<3;i++){
const h=new G();h.rotation.z=i*PI*2/3;
const b=new M(new B(.16,1.42,.04),mats.gunmetal);b.position.y=.78;
const t=new M(new B(.17,.2,.045),mats.vermilion);t.position.y=1.4;
h.add(b,t);blds.add(h);
}
g.add(blds);
const bMat=new T.MeshBasicMaterial({map:tex.propDisc,transparent:true,opacity:.36,depthWrite:false,side:T.DoubleSide});
const disc=new M(new T.CircleGeometry(1.52,24),bMat);
disc.position.z=-.05;g.add(disc);
return{
group:g,
update(ac,inC=false,isTwin=false){
g.visible=!isTwin;if(isTwin)return;
blds.visible=!inC;
blds.rotation.z=ac.propAngle;
disc.rotation.z=-ac.propAngle*.4;
bMat.opacity=inC?.16:Math.min(.55,.14+ac.rpm*.42);
},
};
}
