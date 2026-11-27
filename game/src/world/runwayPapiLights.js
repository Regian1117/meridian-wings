import*as T from '../../vendor/three.module.min.js';

export function createRunwayPapiLights(scene,tex){
const M=T.Mesh,BM=T.MeshBasicMaterial,W=0xf8fafc,R=0xff3b30,pMs=[],eMs=[],lG=new T.BoxGeometry(2,1.2,2),eG=new T.SphereGeometry(.6,6,6),hl=(c,s)=>{const p=new T.Sprite(new T.SpriteMaterial({map:tex?.halo||null,color:c,transparent:!0,opacity:.72,blending:T.AdditiveBlending,depthWrite:!1}));p.scale.set(s,s,1);return p;};
for(let i=0;i<4;i++){const c=i<2?W:R,l=new M(lG,new BM({color:c})),h=hl(c,6.2);l.position.set(240,14.9,25+i*3.8);l.add(h);scene.add(l);pMs.push({l,h});}
for(let x=-360;x<=310;x+=50)for(const z of[-19.5,19.5]){const c=x>285?0x34d399:0xfbbf24,m=new M(eG,new BM({color:c}));m.position.set(x,14.6,z);m.add(hl(c,4.8));scene.add(m);eMs.push(m);}
return{update(lamps,mode){for(let i=0;i<4;i++){const h=(lamps[i]||'W')=='W'?W:R;pMs[i].l.material.color.setHex(h);pMs[i].h.material.color.setHex(h);}const s=mode=='golden'?.95:1.35;eMs.map(m=>m.scale.setScalar(s));}};
}
