import*as T from '../../vendor/three.module.min.js';

export function buildWingsAndControlSurfaces(mats,tex=null){
const{Group:GR,Mesh:M,BoxGeometry:B,CylinderGeometry:CY,SphereGeometry:SG,ConeGeometry:CN,CircleGeometry:CR,MeshBasicMaterial:BM}=T,PI=Math.PI,g=new GR();
const{ivory:I,vermilion:V,navy:N,gunmetal:G}=mats,b=(w,h,d)=>new B(w,h,d),cy=(a,e,h,s)=>new CY(a,e,h,s);
const mk=(geo,m,x,y,z,rx=0,rz=0,sh=0)=>{const o=new M(geo,m);o.position.set(x,y,z);if(rx)o.rotation.x=rx;if(rz)o.rotation.z=rz;if(sh)o.castShadow=true;return o;};
const bx=(w,h,d,m,x,y,z,rz=0)=>g.add(mk(b(w,h,d),m,x,y,z,0,rz,1));
for(const s of[-1,1]){
bx(5.8,.11,1.65,I,s*3.15,.42,-.2,s*.04);bx(.75,.13,1.4,V,s*6.05,.52,-.1);
bx(.12,.68,.92,V,s*6.35,.82,-.1,-s*.34);g.add(mk(cy(.045,.045,2.25,6),G,s*1.72,.04,-.2,0,-s*1.24));
}
bx(3.9,.075,.95,I,0,.28,4.15);
const tg=new GR(),fg=new GR(),ds=[],dm=new BM({map:tex?.propDisc||null,transparent:true,opacity:.46,depthWrite:false,side:T.DoubleSide});
const sm=new T.MeshStandardMaterial({color:0xf97316,roughness:.28,metalness:.2});tg.visible=fg.visible=false;
for(const s of[-1,1]){
const n=new GR();n.position.set(s*2.35,.25,-.85);
const cp=mk(new SG(.38,10,8),G,0,0,-1.1);cp.scale.set(1,1,.7);
const dc=mk(new CR(1.24,20),dm,0,0,-1.35);ds.push(dc);
n.add(mk(cy(.38,.46,2.25,12),N,0,0,0,PI/2,0,1),cp,mk(new CN(.26,.58,12),sm,0,0,-1.44,-PI/2),mk(cy(.08,.1,.48,8),G,s*.32,-.18,.25,0,s*.4),dc);
tg.add(n);
}
fg.position.set(-2.35,.35,-.35);
[[0,0,0,.44,0xff6b00,1],[.05,.18,.3,.34,0xfde047,1],[-.06,.34,.78,.42,0x334155,.72],[.08,.56,1.35,.55,0x334155,.48]]
.forEach(([x,y,z,r,cl,op])=>fg.add(mk(new SG(r,8,7),new BM({color:cl,transparent:op<1,opacity:op}),x,y,z)));
tg.add(fg);g.add(tg);
const piv=(x,y,z,w,d,m)=>{const p=new GR();p.position.set(x,y,z);p.add(mk(b(w,.08,d),m,0,0,d*.42));g.add(p);return p;};
const aL=piv(-4.6,.44,.62,2.1,.42,V),aR=piv(4.6,.44,.62,2.1,.42,V);
const fL=piv(-2,.36,.62,2.3,.48,N),fR=piv(2,.36,.62,2.3,.48,N),el=piv(0,.28,4.6,3.6,.3,N);
function updateSurfaces(ac,c){
const a=c.roll*.42,f=-ac.flapsDeg*PI/180;
aL.rotation.x=a;aR.rotation.x=-a;fL.rotation.x=fR.rotation.x=f;el.rotation.x=-c.pitch*.4;
}
return{
group:g,updateSurfaces,
setTwinMode(isTwin,propAngle=0,eng1Out=false){
tg.visible=Boolean(isTwin);fg.visible=Boolean(isTwin&&eng1Out);
if(isTwin){ds[0].rotation.z=eng1Out?0:propAngle;ds[1].rotation.z=-propAngle;}
},
};
}
