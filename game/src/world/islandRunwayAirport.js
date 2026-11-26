import * as THREE from '../../vendor/three.module.min.js';

export function createIslandRunwayAirport(scene,tex){
const{BoxGeometry:B,CylinderGeometry:C,ConeGeometry:CN,Mesh,InstancedMesh:IM,MeshStandardMaterial:SM,Object3D}=THREE;
const grp=new THREE.Group(),std=(c,r=.7)=>new SM({color:c,roughness:r});
const add=(g,m,x,y,z,rx=0,ry=0,rz=0)=>{const o=new Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);grp.add(o);return o;};
add(new B(730,14,52),std(0x262b33,.9),-30,7,0);
add(new B(700,.4,38),new SM({map:tex.runway,roughness:.78}),-30,14.08,0).receiveShadow=true;
add(new B(210,.35,76),std(0x334155,.85),-70,14.02,-56).receiveShadow=true;
const bayM=new THREE.MeshBasicMaterial({color:0xfde68a});
for(const hx of[-110,-52]){
add(new B(44,15,28),std(0x475569,.6),hx,21.5,-78);
add(new C(14,14,46,12,1,false,0,Math.PI),std(0x1e293b,.5),hx,29,-78,0,Math.PI / 2,Math.PI / 2);
add(new THREE.PlaneGeometry(34,11),bayM,hx,20,-63.8);
}
add(new B(58,12,22),std(0x334155,.4),22,20,-76);add(new B(54,6.5,22.4),bayM,22,20.5,-76);
add(new C(3.4,4.6,30,8),std(0xcbd5e1,.6),62,29,-72);
add(new C(6.4,4.4,5.2,8),new SM({color:0x38bdf8,emissive:0x38bdf8,emissiveIntensity:.65}),62,46.2,-72);
const beam=new Mesh(new CN(16,140,12,1,true),new THREE.MeshBasicMaterial({color:0xfef08a,transparent:true,opacity:.16,depthWrite:false,side:THREE.DoubleSide}));
beam.rotation.z=Math.PI / 2;beam.position.set(70,0,0);
const piv=new THREE.Group();piv.position.set(62,49.5,-72);piv.add(beam);grp.add(piv);
add(new C(.18,.22,9,6),std(0xe2e8f0),250,18.5,-28);
const sock=add(new CN(.9,3.8,8,1,true),new SM({color:0xf97316,side:THREE.DoubleSide}),250,22.8,-26.2,0,0,-Math.PI / 2);

const yt=[[265,118],[220,142],[175,112],[135,155],[95,108],[55,146],[10,122],[-35,158],[-80,116],[-125,148],[-165,125],[295,148]],NY=yt.length;
const hul=new IM(new B(3.4,1.5,11.5),std(0xf8fafc,.3),NY),dck=new IM(new B(2.7,1.1,7.6),std(0xf1f5f9,.35),NY);
const cab=new IM(new B(2.3,1.2,4.4),std(0x0f172a,.2),NY),mst=new IM(new C(.08,.12,9.5,5),std(0xcbd5e1,.4),NY),sal=new IM(new CN(2.5,8.2,3),std(0xfef3c7,.7),6);
const d=new Object3D();
yt.forEach(([x,z],i)=>{
d.rotation.set(0,1.2 + Math.sin(i * 1.7)* .5,0);
[[hul,.75],[dck,1.85],[cab,2.75],[mst,5.2]].forEach(([im,y])=>{d.position.set(x,y,z);d.updateMatrix();im.setMatrixAt(i,d.matrix);});
if(i<6){d.position.set(x,6,z);d.updateMatrix();sal.setMatrixAt(i,d.matrix);}
});
grp.add(hul,dck,cab,mst,sal);scene.add(grp);
return{update(t,xw){sock.rotation.y=Math.sin(t * 3.8)* .14 + Math.min(.6,xw * .03);piv.rotation.y=-.6 + t * .65;}};
}
