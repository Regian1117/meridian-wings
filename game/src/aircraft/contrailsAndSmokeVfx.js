import*as T from '../../vendor/three.module.min.js';

export function createContrailsAndSmokeVfx(scene,tex){
const{Sprite:SP,SpriteMaterial:SM,BufferGeometry:BG,BufferAttribute:BA,Line:LN,LineBasicMaterial:LM,Vector3:V3}=T,{random:rd,sin:S,cos:C}=Math,v3=(x=0,y=0,z=0)=>new V3(x,y,z),ap=o=>o.geometry.attributes.position;
const pts=[],N=12,pL=Array.from({length:N},()=>v3()),pR=Array.from({length:N},()=>v3());
for(let i=0;i<34;i++){const sp=new SP(new SM({map:tex?.smoke||null,color:i<24?0xf1f5f9:0x64748b,transparent:!0,opacity:i<24?.34:.32,depthWrite:!1}));sp.visible=!1;scene.add(sp);pts.push({sp,life:0,max:1.6,vx:0,vy:0,vz:0,w:i>=24});}
let pC=0,wC=0;
const mk=()=>{const l=new LN(new BG().setAttribute('position',new BA(new Float32Array(N*3),3)),new LM({color:0xf8fafc,transparent:!0,opacity:.42}));l.frustumCulled=!1;scene.add(l);return l;};
const lL=mk(),lR=mk(),tips=a=>{const c=C(a.roll),rx=C(a.yaw)*c*6.2,ry=-S(a.roll)*6.2,rz=-S(a.yaw)*c*6.2;return[v3(a.x-rx,a.y+.52-ry,a.z-rz),v3(a.x+rx,a.y+.52+ry,a.z+rz)];};
const sync=v=>{
lL.visible=lR.visible=v;if(!v)return;
const aL=ap(lL),aR=ap(lR);
for(let i=0;i<N;i++){aL.setXYZ(i,pL[i].x,pL[i].y,pL[i].z);aR.setXYZ(i,pR[i].x,pR[i].y,pR[i].z);}
aL.needsUpdate=aR.needsUpdate=!0;
};
const put=(p,mx,vx,vy,vz,x,y,z,sc,op)=>{Object.assign(p,{life:mx,max:mx,vx,vy,vz});p.sp.position.set(x,y,z);p.sp.scale.set(sc,sc,1);p.sp.material.opacity=op;p.sp.visible=!0;};
const spW=(x,y,z,s0=1.6,op=.3)=>put(pts[24+wC++ %10],1.2,(rd()-.5)*1.4,.5+rd()*.8,(rd()-.5)*1.4,x,y,z,s0,op);
const sW=a=>{const fx=-S(a.yaw),fz=-C(a.yaw);for(let i=0;i<5;i++)spW(a.x-fx*(2+i*2.1),a.y+.2+i*.25,a.z-fz*(2+i*2.1),1.4+i*.45,.32-i*.05);};
const sT=(x,y,z,n=4)=>{for(let i=0;i<n;i++){const r=()=>rd()-.5;put(pts[pC++ %24],1.6,r()*3.5,.8+rd()*1.4,r()*3.5,x+r()*2,y+.45,z+r()*1.8,2.2,.34);}};
return{
seedContrails(ac){const[l,r]=tips(ac),fv=v3(-S(ac.yaw),0,-C(ac.yaw));for(let i=0;i<N;i++){pL[i].copy(l).addScaledVector(fv,-i*2.2);pR[i].copy(r).addScaledVector(fv,-i*2.2);}sync(!0);if(ac.airframe<95)sW(ac);},
seedWearSmoke:sW,spawnTireSmoke:sT,
update(ac,dt,frozen=!1){
const show=!ac.onGround&&ac.airspeed>36;
if(!frozen&&show){for(let i=N-1;i>0;i--){pL[i].copy(pL[i-1]);pR[i].copy(pR[i-1]);}const[l,r]=tips(ac);pL[0].copy(l);pR[0].copy(r);}
sync(show);if(ac.onRunway&&ac.airspeed>22&&rd()<.35)sT(ac.x,14.3,ac.z,1);
if(!frozen&&ac.airframe<95&&rd()<.45)spW(ac.x+S(ac.yaw)*2.6,ac.y-.05,ac.z+C(ac.yaw)*2.6);
for(const p of pts){
if(p.life<=0)continue;p.life-=dt;if(p.life<=0){p.sp.visible=!1;continue;}
const q=p.sp.position,t=1-p.life/p.max,sc=2+t*4.2;q.x+=p.vx*dt;q.y+=p.vy*dt;q.z+=p.vz*dt;
p.sp.scale.set(sc,sc,1);p.sp.material.opacity=(1-t)*(p.w?.32:.34);
}
},
};
}