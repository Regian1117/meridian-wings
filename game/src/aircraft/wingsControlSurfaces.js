import * as THREE from '../../vendor/three.module.min.js';

export function buildWingsAndControlSurfaces(mats,tex=null){
const{Group,Mesh:M,BoxGeometry:B,CylinderGeometry:CY,SphereGeometry:SG,ConeGeometry:CN,CircleGeometry:CR,MeshBasicMaterial:BM}=THREE,g=new Group();
const mk=(geo,m,x,y,z,rx=0,rz=0,sh=false)=>{const o=new M(geo,m);o.position.set(x,y,z);if(rx)o.rotation.x=rx;if(rz)o.rotation.z=rz;if(sh)o.castShadow=true;return o;};
const bx=(w,h,d,m,x,y,z,rz=0)=>g.add(mk(new B(w,h,d),m,x,y,z,0,rz,true));
bx(5.8,.14,1.65,mats.ivory,-3.15,.42,-.2,-.04);bx(5.8,.14,1.65,mats.ivory,3.15,.42,-.2,.04);
bx(.75,.16,1.4,mats.vermilion,-6.05,.52,-.1);bx(.75,.16,1.4,mats.vermilion,6.05,.52,-.1);
bx(.12,.68,.92,mats.vermilion,-6.35,.82,-.1,.34);bx(.12,.68,.92,mats.vermilion,6.35,.82,-.1,-.34);
bx(4.1,.1,1.05,mats.navy,0,.28,4.15);
const sg=new CY(.045,.045,2.25,6);[[-1.72,1.24],[1.72,-1.24]].forEach(([x,rz])=>g.add(mk(sg,mats.gunmetal,x,.04,-.2,0,rz)));
const twinGroup=new Group(),fireGroup=new Group(),discs=[],dMat=new BM({map:tex?.propDisc||null,transparent:true,opacity:.46,depthWrite:false,side:THREE.DoubleSide});
const spMat=new THREE.MeshStandardMaterial({color:0xf97316,roughness:.28,metalness:.2});
twinGroup.visible=fireGroup.visible=false;
for(const s of[-1,1]){
const n=new Group();n.position.set(s*2.35,.25,-.85);
const cap=mk(new SG(.38,10,8),mats.gunmetal,0,0,-1.1);cap.scale.set(1,1,.7);
const dsc=mk(new CR(1.24,20),dMat,0,0,-1.35);discs.push(dsc);
n.add(mk(new CY(.38,.46,2.25,12),mats.navy,0,0,0,Math.PI/2,0,true),cap,mk(new CN(.26,.58,12),spMat,0,0,-1.44,-Math.PI/2),mk(new CY(.08,.1,.48,8),mats.gunmetal,s*.32,-.18,.25,0,s*.4),dsc);
twinGroup.add(n);
}
fireGroup.position.set(-2.35,.35,-.35);
[[0,0,0,.44,0xff6b00,1],[.05,.18,.3,.34,0xfde047,1],[-.06,.34,.78,.42,0x334155,.72],[.08,.56,1.35,.55,0x334155,.48]]
.forEach(([x,y,z,r,cl,op])=>fireGroup.add(mk(new SG(r,8,7),new BM({color:cl,transparent:op<1,opacity:op}),x,y,z)));
twinGroup.add(fireGroup);g.add(twinGroup);
const piv=(x,y,z,w,d,m)=>{const p=new Group();p.position.set(x,y,z);p.add(mk(new B(w,.08,d),m,0,0,d*.42));g.add(p);return p;};
const aL=piv(-4.6,.44,.62,2.1,.42,mats.vermilion),aR=piv(4.6,.44,.62,2.1,.42,mats.vermilion);
const fL=piv(-2,.36,.62,2.3,.48,mats.navy),fR=piv(2,.36,.62,2.3,.48,mats.navy),el=piv(0,.28,4.65,3.8,.42,mats.vermilion);
function updateSurfaces(ac,c){
const a=c.roll*.42,f=-(ac.flapsDeg*Math.PI)/180;
aL.rotation.x=a;aR.rotation.x=-a;fL.rotation.x=fR.rotation.x=f;el.rotation.x=-c.pitch*.4;
}
return{
group:g,
updateSurfaces,
setTwinMode(isTwin,propAngle=0,eng1Out=false){
twinGroup.visible=Boolean(isTwin);fireGroup.visible=Boolean(isTwin&&eng1Out);
if(isTwin){discs[0].rotation.z=eng1Out?0:propAngle;discs[1].rotation.z=-propAngle;}
},
};
}
