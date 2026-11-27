import*as T from '../../vendor/three.module.min.js';

export function buildNavStrobeLights(tex){
const{Mesh:M,MeshBasicMaterial:BM}=T,g=new T.Group(),sph=new T.SphereGeometry(.14,8,8);
const mk=(x,y,z,col,sc)=>{
const m=new M(sph,new BM({color:col}));m.position.set(x,y,z);
const sp=new T.Sprite(new T.SpriteMaterial({
map:tex?.halo||null,color:col,transparent:true,opacity:.78,blending:T.AdditiveBlending,depthWrite:false,
}));
sp.scale.set(sc,sc,1);m.add(sp);g.add(m);return m;
};
mk(-6.35,.54,-.1,0xef4444,1.8);mk(6.35,.54,-.1,0x22c55e,1.8);
const tail=mk(0,1.82,4.45,0xf8fafc,1.5);
const bMat=new BM({color:0xfef08a,transparent:true,opacity:.14,depthWrite:false,side:T.DoubleSide});
const beam=new M(new T.ConeGeometry(2.6,18,12,1,true),bMat);
beam.rotation.x=Math.PI/2;beam.position.set(0,-.45,-12.5);
g.add(beam);
return{
group:g,
update(t,gd,mode){
tail.scale.setScalar(t%1.1<.12?1.7:.4);
beam.visible=gd&&mode!=='golden';
bMat.opacity=mode==='twilight'?.18:.12;
},
};
}
