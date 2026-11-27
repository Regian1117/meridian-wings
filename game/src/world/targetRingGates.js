import*as T from '../../vendor/three.module.min.js';

export function createTargetRingGates(scene){
const{Group:G,Mesh:M,TorusGeometry:TG,ConeGeometry:CG,OctahedronGeometry:OG,MeshBasicMaterial:BM}=T;
const pool=[],grp=new G(),bm=(c,o,dw=true,bl=T.NormalBlending)=>new BM({color:c,transparent:true,opacity:o,depthWrite:dw,blending:bl});
scene.add(grp);
const actM=bm(0xfacc15,.95),nxtM=bm(0x38bdf8,.58),filM=bm(0xfefce8,.98),halM=bm(0xfbbf24,.48,false,T.AdditiveBlending);
const wp=new M(new OG(3.2,0),bm(0x38bdf8,.78));wp.visible=false;grp.add(wp);
function syncRings(rings,idx,t,wpOnly=false){
while(pool.length<rings.length){
const tor=new M(new TG(16,.96,14,44),nxtM),fil=new M(new TG(15,.32,10,44),filM),hal=new M(new TG(17.4,.92,10,44),halM),arr=new M(new CG(2.8,5.8,6),actM);
arr.position.y=20.8;arr.rotation.x=Math.PI;
const item=new G();item.add(tor,fil,hal,arr);grp.add(item);pool.push({item,tor,fil,hal,arr});
}
if(wpOnly){
pool.forEach(s=>{s.item.visible=false;});
const g=rings[idx]||{x:345,y:26,z:0};
wp.visible=true;wp.position.set(g.x,g.y+8+Math.sin(t*4)*1.1,g.z);wp.rotation.y=t*1.6;return;
}
wp.visible=false;
pool.forEach((s,i)=>{
if(i>=rings.length){s.item.visible=false;return;}
const r=rings[i],n=rings[i+1]||{x:320,y:14,z:0},act=i===idx,sc=r.radius/16*(act?1+Math.sin(t*5)*.04:1);
s.item.visible=!r.passed;s.item.position.set(r.x,r.y,r.z);s.item.lookAt(n.x,r.y,n.z);
s.tor.scale.setScalar(sc);s.fil.scale.setScalar(sc);s.hal.scale.setScalar(sc);
s.tor.material=act?actM:nxtM;s.fil.visible=s.hal.visible=s.arr.visible=act;
});
}
return{syncRings};
}
