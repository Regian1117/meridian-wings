import*as T from '../../vendor/three.module.min.js';

export function createCrashDebrisSparks(scene){
const M=Math,R=M.random,N=24,geo=new T.BoxGeometry(.08,.08,1.35),sp=[];
for(let i=0;i<N;i++){
const m=new T.Mesh(geo,new T.MeshBasicMaterial({color:0xfef08a,transparent:true,opacity:.92}));
m.visible=false;scene.add(m);sp.push({m,life:0,vx:0,vy:0,vz:0});
}
let cur=0;
function emitSparks(x,y,z,n=10){
for(let i=0;i<n;i++){
const s=sp[cur++ %N];
s.life=.75+R()*.55;s.vx=4+R()*14;s.vy=1.8+R()*5.2;s.vz=(R()-.5)*6.5;
s.m.position.set(x,y,z);s.m.rotation.set(-.2,M.atan2(s.vx,s.vz),0);
s.m.visible=true;s.m.material.color.setHex(i%2?0xfef08a:0xfb923c);
}
}
function update(dt){
for(const s of sp){
if(s.life<=0)continue;
s.life-=dt;
if(s.life<=0){s.m.visible=false;continue;}
s.vy-=14*dt;
const p=s.m.position;p.x+=s.vx*dt;p.y=M.max(14.1,p.y+s.vy*dt);p.z+=s.vz*dt;
}
}
return{emitSparks,update};
}
