import*as T from '../../vendor/three.module.min.js';

export function buildNavStrobeLights(tex){
const{Mesh:M,MeshBasicMaterial:BM}=T,g=new T.Group(),sph=new T.SphereGeometry(.14,8,8),mk=(x,y,z,c,s)=>{
const m=new M(sph,new BM({color:c})),sp=new T.Sprite(new T.SpriteMaterial({map:tex?.halo||null,color:c,transparent:!0,opacity:.78,blending:T.AdditiveBlending,depthWrite:!1}));
sp.scale.set(s,s,1);m.position.set(x,y,z);m.add(sp);g.add(m);return m;
};
mk(-6.35,.54,-.1,0xef4444,1.8);mk(6.35,.54,-.1,0x22c55e,1.8);
const tail=mk(0,1.82,4.45,0xf8fafc,1.5),bMat=new BM({color:0xfef08a,transparent:!0,opacity:.14,depthWrite:!1,side:T.DoubleSide}),beam=new M(new T.ConeGeometry(2.6,18,12,1,!0),bMat);
beam.rotation.x=Math.PI/2;beam.position.set(0,-.45,-12.5);g.add(beam);
return{group:g,update(t,gd,md){tail.scale.setScalar(t%1.1<.12?1.7:.4);beam.visible=gd&&md!='golden';bMat.opacity=md=='twilight'?.18:.12;}};
}
