import*as T from '../../vendor/three.module.min.js';

export function createSuspensionBridge(scene){
const{Group:G,BoxGeometry:B,Mesh:M,MeshStandardMaterial:SM}=T;
const g=new G(),p1=new T.Vector3(280,40,-150),p2=new T.Vector3(520,40,-460),sp=p1.distanceTo(p2),b=new G();
b.position.copy(p1).add(p2).multiplyScalar(.5);
b.rotation.y=Math.atan2(p2.x-p1.x,p2.z-p1.z);
const tm=new SM({color:0xb91c1c,roughness:.5,metalness:.3}),dm=new SM({color:0x334155,roughness:.7}),lm=new T.MeshBasicMaterial({color:0xfde68a});
const add=(geo,m,x=0,y=0,z=0)=>{const o=new M(geo,m);o.position.set(x,y,z);b.add(o);};
add(new B(16,2.6,sp),dm);
for(const tz of[-sp*.27,sp*.27]){
for(const tx of[-7,7])add(new B(3.2,82,3.2),tm,tx,34,tz);
add(new B(17,3.2,3.4),tm,0,68,tz);
}
const lG=new T.SphereGeometry(1.1,6,6);
for(let z=-sp*.45;z<=sp*.45;z+=36)add(lG,lm,0,3.2,z);
g.add(b);scene.add(g);
return{
update(mode){
lm.color.setHex(mode==='golden'?0xfef3c7:0xfbbf24);
},
};
}
