import*as T from '../../vendor/three.module.min.js';

export function createHarborLighthouse(scene){
const{Group:G,Mesh:M,CylinderGeometry:C,MeshStandardMaterial:S,MeshBasicMaterial:BM,InstancedMesh:IM,BoxGeometry:B,Object3D:O}=T;
const g=new G(),add=(m,x,y,z)=>{m.position.set(x,y,z);return m;},st=(c,r)=>new S({color:c,roughness:r});
g.position.set(640,20,235);
const beam=add(new M(new T.ConeGeometry(26,220,14,1,true),new BM({color:0xfef08a,transparent:true,opacity:.24,depthWrite:false,side:T.DoubleSide})),110,26,0);
beam.rotation.z=Math.PI/2;const piv=new G();piv.rotation.y=-2.35;piv.add(beam);
g.add(
add(new M(new C(4.2,5.8,24,12),st(0xf8fafc,.45)),0,12,0),
add(new M(new C(4.6,5.1,7.5,12),st(0xef4444,.45)),0,13,0),
add(new M(new C(3.5,3.5,4.4,10),new BM({color:0xfef08a})),0,26,0),piv,
);
scene.add(g);
const bts=[[430,-90],[490,-145],[560,-70],[380,120],[510,140],[320,-175],[610,-210],[260,165]],N=bts.length,d=new O();
const ly=[[new B(2.6,1.2,8.4),st(0xf8fafc,.4),.6],[new B(2,.9,4.4),st(0xf1f5f9,.35),1.5],[new B(2.08,.52,2.2),st(0x0e7490,.2),1.72],[new C(.06,.09,2.4,5),st(0xcbd5e1,.4),2.8]]
.map(([geo,m,y])=>[new IM(geo,m,N),y]);
bts.forEach(([x,z],i)=>{d.rotation.set(0,i*.8,0);ly.forEach(([im,y])=>{d.position.set(x,y,z);d.updateMatrix();im.setMatrixAt(i,d.matrix);});});
scene.add(...ly.map(v=>v[0]));
[[420,-205,0x34d399],[480,-165,0xef4444],[540,-125,0x34d399],[360,-140,0xef4444]]
.forEach(([x,z,c])=>scene.add(add(new M(new T.SphereGeometry(1.1,8,8),new BM({color:c})),x,1.4,z)));
return{update(t){piv.rotation.y=-2.35+t*.55;}};
}
