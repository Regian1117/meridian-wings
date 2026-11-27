import*as T from '../../vendor/three.module.min.js';

export function createWeatherSquallSystem(scene){
const{BufferGeometry:BG,BufferAttribute:BA,MeshBasicMaterial:BM,LineBasicMaterial:LM,SphereGeometry:SG,CylinderGeometry:CG,BoxGeometry:BX,Group:G,DoubleSide:DS}=T,A=Math,P=A.PI,F=Float32Array,f3=n=>new F(n),ps=(o,x,y,z)=>o.position.set(x,y,z);
let t=null;if(typeof document!='undefined'){const v=document.createElement('canvas'),x=v.getContext('2d'),d=x.createRadialGradient(32,32,2,32,32,32);v.width=v.height=64;d.addColorStop(0,'#fff');d.addColorStop(.4,'#ffffff8c');d.addColorStop(1,'#fff0');x.fillStyle=d;x.fillRect(0,0,64,64);t=new T.CanvasTexture(v);}
const N=260,p=f3(N*6),tr=(o,x)=>({transparent:!0,opacity:o,...x}),bg=a=>new BG().setAttribute('position',new BA(a,3)),bm=(c,o,x)=>new BM(o?{color:c,...tr(o,x)}:{color:c,...x});
const ls=(a,c,o)=>new T.LineSegments(a instanceof F?bg(a):a,new LM(o?{color:c,...tr(o)}:{color:c})),gp=(x,y,z)=>{const g=new G();ps(g,x,y,z);return g;};
const ad=(r,g,m,x=0,y=0,z=0,rx=0)=>{const o=new T.Mesh(g,m);ps(o,x,y,z);if(rx)o.rotation.x=rx;r.add(o);return o;};
const sp=(r,c,o,s,x,y,z)=>{const q=new T.Sprite(new T.SpriteMaterial({map:t,color:c,...tr(o,{depthWrite:!1})}));ps(q,x,y,z);q.scale.set(s,s,1);r.add(q);};
for(let i=0;i<N;i++){const x=(A.random()-.5)*95,y=(A.random()-.5)*60,z=(A.random()-.5)*95;p.set([x,y,z,x-1.1,y-3.4,z-1.4],i*6);}
const g=bg(p),rn=ls(g,0xcbd5e1,.3),lt=new T.Line(bg(new F([225,215,-105,238,168,-98,220,126,-94,244,86,-90,226,48,-88,242,14,-86])),new LM({color:0xf8fafc,...tr(.98)}));
const dG=gp(335,0,150),dR=new G(),sW=gp(240,85,-260),cG=new SG(8.5,12,6,0,P*2,0,P*.55),cP=cG.attributes.position,cC=f3(cP.count*3);
for(let i=0;i<cP.count;i++){const s=(A.atan2(cP.getZ(i),cP.getX(i))+P)/P*4&1;cC.set(s?[.98,.99,1]:[.98,.45,.09],i*3);}
cG.setAttribute('color',new BA(cC,3));
const[gw]=
[[scene,new CG(2,.8,240,6),bm(0xe0f2fe,.55),232,115,-95],[dR,cG,new BM({vertexColors:!0,side:DS}),0,42],[dR,new BX(3.8,2.6,3.8),bm(0xf59e0b),0,29],
[dR,new BX(4,.6,4),bm(0xf8fafc),0,29],[dG,new CG(2.6,3.2,3,12),bm(0xf97316),0,1.5],[dG,new SG(1.4,8,8),bm(0xfef08a),0,3.4],
[dG,new T.RingGeometry(5.5,8.5,20),bm(0xfef08a,.72,{side:DS}),0,.8,0,-P/2],[sW,new BX(260,150,24),bm(0x1e324a,.24,{depthWrite:!1,side:DS})]].map(q=>ad(...q));
dR.add(ls(new F([6,42,0,0,30.3,0,-6,42,0,0,30.3,0,0,42,6,0,30.3,0,0,42,-6,0,30.3,0]),0xe2e8f0));dG.add(dR);
for(let i=0;i<5;i++)sp(dG,0xfb923c,.48-i*.07,8+i*2,i*2.2,2.5+i*3.4,-i*1.4);
rn.visible=lt.visible=gw.visible=dG.visible=!1;
const sq=f3(432);for(let i=0;i<72;i++){const x=(i%12-5.5)*21,y=(i/12|0)*22-55,z=(i%3-1)*10;sq.set([x,y,z,x-3,y-14,z+2],i*6);}sW.add(ls(sq,0x94a3b8,.42));
const fG=gp(445,26,45);
for(const[x,y,z,s]of[[-55,0,38,1.15],[-28,2,22,1.28],[0,3,6,1.35],[26,4,-12,1.22],[52,2,-28,1.1],[74,1,-44,.95]]){
const q=(c,o,r,a,b,k)=>sp(fG,c,o,r*s,x+a,y+b,z+k);
q(0xff5a1f,.92,38,0,5,0);q(0xfacc15,.96,20,1.5,4.5,-1);q(0xfb923c,.58,28,2,10,-2);
for(let i=0;i<4;i++)q(i?0x475569:0x7c2d12,.34-i*.06,20+i*8,5+i*6,15+i*14,-2-i*4);
}
const mG=new G(),th=new G(),tP=f3(48);
for(let i=0;i<8;i++){sp(mG,0x7dd3fc,.42-i*.04,7+i*2.2,-i*4.4,-1-i*1.3,0);if(i<6)sp(mG,0xf0f9ff,.36-i*.04,5.5+i*1.9,-i*4.1-1.5,-1.5-i*1.25,.8);}
for(let i=0;i<8;i++){const x=220+i*28,z=-165+i%3*32;tP.set([x,26,z,x+2,88,z-4],i*6);}
th.add(ls(tP,0xfde68a,.32));scene.add(rn,lt,dG,sW,fG,mG,th);
return{
update(a,q,d,s){
const o=q>.1,td=s?.timeOfDay||'golden',w=s?.weather;
rn.visible=dG.visible=o;fG.visible=o&&s?.cameraMode!='cockpit';sW.visible=td=='twilight';th.visible=td=='golden';
mG.visible=o&&(a.waterTankPct||0)>0;
if(mG.visible){ps(mG,a.x,a.y-1.6,a.z);mG.rotation.y=a.yaw+P/2;}
if(w?.frontEtaSec>0)w.frontEtaSec=A.max(0,w.frontEtaSec-d);
if(!o){lt.visible=gw.visible=!1;return;}
ps(rn,a.x,a.y,a.z);const t=s?.elapsed||0;
for(let i=0;i<N*6;i+=6){let y=p[i+1]-62*d;if(y<-30)y+=60;p[i+1]=y;p[i+4]=y-3.4;}
g.attributes.position.needsUpdate=!0;dR.position.y=A.sin(t*1.4)*1.2;dR.rotation.z=A.sin(t*1.1)*.08;
lt.visible=gw.visible=s?s.frameCount<4||t%4.5<.35:!0;
},
};
}
