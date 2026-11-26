import*as THREE from '../../vendor/three.module.min.js';

export function createWeatherSquallSystem(scene){
const{BufferGeometry:BG,BufferAttribute:BA,Mesh:M,MeshBasicMaterial:BM,LineBasicMaterial:LM,LineSegments:LS,SphereGeometry:SG,CylinderGeometry:CG,BoxGeometry:BX,RingGeometry:RG,Group,Vector3,DoubleSide}=THREE;
const N=260,p=new Float32Array(N*6),bm=(c,o,x)=>new BM(o?{color:c,transparent:true,opacity:o,...x}:{color:c,...x}),ls=(a,c,o)=>new LS(a instanceof Float32Array?new BG().setAttribute('position',new BA(a,3)):a,new LM(o?{color:c,transparent:true,opacity:o}:{color:c})),add=(pr,g,m,x=0,y=0,z=0)=>{const o=new M(g,m);o.position.set(x,y,z);pr.add(o);return o;};
for(let i=0;i<N;i++){
const x=(Math.random()-.5)*95,y=(Math.random()-.5)*60,z=(Math.random()-.5)*95;
p[i*6]=x;p[i*6+1]=y;p[i*6+2]=z;p[i*6+3]=x-1.1;p[i*6+4]=y-3.4;p[i*6+5]=z-1.4;
}
const g=new BG().setAttribute('position',new BA(p,3)),rain=ls(g,0xe2e8f0,.62);
const pts=[[530,290,-180],[548,232,-176],[526,180,-172],[556,126,-168],[534,68,-166],[555,10,-165]].map(([x,y,z])=>new Vector3(x,y,z));
const bolt=new THREE.Line(new BG().setFromPoints(pts),new LM({color:0xf8fafc,transparent:true,opacity:.98}));
const glow=add(scene,new CG(2,.8,280,6),bm(0xe0f2fe,.45),542,150,-172);
const dGrp=new Group(),dRig=new Group();dGrp.position.set(335,0,150);
const cG=new SG(8.5,12,6,0,Math.PI*2,0,Math.PI*.55),cP=cG.attributes.position,cC=new Float32Array(cP.count*3);
for(let i=0;i<cP.count;i++){
const seg=Math.floor(((Math.atan2(cP.getZ(i),cP.getX(i))+Math.PI)/(Math.PI*2))*8)%2;
cC[i*3]=.98;cC[i*3+1]=seg?.99:.45;cC[i*3+2]=seg?1:.09;
}
cG.setAttribute('color',new BA(cC,3));
add(dRig,cG,new BM({vertexColors:true,side:DoubleSide}),0,42);
add(dRig,new BX(3.8,2.6,3.8),bm(0xf59e0b),0,29);
add(dRig,new BX(4,.6,4),bm(0xf8fafc),0,29);
dRig.add(ls(new Float32Array([6,42,0,0,30.3,0,-6,42,0,0,30.3,0,0,42,6,0,30.3,0,0,42,-6,0,30.3,0]),0xe2e8f0));
add(dGrp,new CG(2.6,3.2,3,12),bm(0xf97316),0,1.5);
add(dGrp,new SG(1.4,8,8),bm(0xfef08a),0,3.4);
const rW=add(dGrp,new RG(5.5,8.5,20),bm(0xfef08a,.72,{side:DoubleSide}),0,.8);
rW.rotation.x=-Math.PI/2;dGrp.add(dRig);
for(let i=0;i<6;i++)add(dGrp,new SG(1.8+i*.45,8,6),bm(0xfb923c,.6-i*.08),i*2.2,2.5+i*3.4,-i*1.4);
rain.visible=bolt.visible=glow.visible=dGrp.visible=false;
const sqWall=new Group();sqWall.position.set(240,85,-260);
add(sqWall,new BX(260,150,24),bm(0x1e324a,.34,{depthWrite:false,side:DoubleSide}));
const sp=new Float32Array(72*6);
for(let i=0;i<72;i++){const x=(i%12-5.5)*21,y=((i/12)|0)*22-55,z=(i%3-1)*10;sp[i*6]=x;sp[i*6+1]=y;sp[i*6+2]=z;sp[i*6+3]=x-3;sp[i*6+4]=y-14;sp[i*6+5]=z+2;}
sqWall.add(ls(sp,0x94a3b8,.48));
const fireGrp=new Group();fireGrp.position.set(380,24,110);fireGrp.scale.set(1.85,1.85,1.85);
[[0,0,0,1],[-14,1,8,.82],[16,1.5,-10,.86]].forEach(([fx,fy,fz,sc])=>{
add(fireGrp,new SG(5.6*sc,8,8),bm(0xf97316),fx,fy+2,fz);add(fireGrp,new SG(3.6*sc,8,8),bm(0xfacc15),fx+2*sc,fy+3.6,fz-.8);
for(let i=0;i<5;i++)add(fireGrp,new SG((3.2+i*1.1)*sc,8,6),bm(0x1e293b,.76-i*.11),fx+i*3.2,fy+8.5+i*8,fz-i*2.4);
});
const mistGrp=new Group();
for(let i=0;i<6;i++)add(mistGrp,new SG(2+i*.42,7,7),bm(0xdbf4ff,.36-i*.05,{depthWrite:false}),-i*5.5,-1.2-i*1.3,0);
const thGrp=new Group(),thP=new Float32Array(16*3);
for(let i=0;i<8;i++){const x=220+i*28,z=-165+(i%3)*32;thP[i*6]=x;thP[i*6+1]=26;thP[i*6+2]=z;thP[i*6+3]=x+2;thP[i*6+4]=88;thP[i*6+5]=z-4;}
thGrp.add(ls(thP,0xfde68a,.32));
scene.add(rain,bolt,dGrp,sqWall,fireGrp,mistGrp,thGrp);
return{
update(ac,sq,dt,st){
const on=sq>.1,tod=st?st.timeOfDay:'golden';
rain.visible=dGrp.visible=fireGrp.visible=on;sqWall.visible=tod==='twilight';thGrp.visible=tod==='golden';
mistGrp.visible=on&&(ac.waterTankPct||0)>0;
if(mistGrp.visible){mistGrp.position.set(ac.x,ac.y-1.6,ac.z);mistGrp.rotation.y=ac.yaw+Math.PI/2;}
if(st&&st.weather.frontEtaSec>0)st.weather.frontEtaSec=Math.max(0,st.weather.frontEtaSec-dt);
if(!on){bolt.visible=glow.visible=false;return;}
rain.position.set(ac.x,ac.y,ac.z);
const a=g.attributes.position,t=st?st.elapsed:0;
for(let i=0;i<N;i++){
let y=a.getY(i*2)-62*dt;if(y<-30)y+=60;
const x=a.getX(i*2),z=a.getZ(i*2);
a.setXYZ(i*2,x,y,z);a.setXYZ(i*2+1,x-1.1,y-3.4,z-1.4);
}
a.needsUpdate=true;dRig.position.y=Math.sin(t*1.4)*1.2;dRig.rotation.z=Math.sin(t*1.1)*.08;
bolt.visible=glow.visible=st?(st.frameCount<4||(st.elapsed%4.5)<.35):true;
},
};
}