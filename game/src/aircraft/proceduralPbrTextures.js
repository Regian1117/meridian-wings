import * as THREE from '../../vendor/three.module.min.js';

export function createProceduralPbrTextures(){
const mk=(w,h,fn,rep=0)=>{
const cv=document.createElement('canvas');cv.width=w;cv.height=h;fn(cv.getContext('2d'),w,h);
const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;
if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rep>1)t.repeat.set(rep,rep);}
return t;
};
const rc=(c,x,y,w,h,f)=>{if(f)c.fillStyle=f;c.fillRect(x,y,w,h);},rg=(r,g,b,a)=>`rgba(${r},${g},${b},${a})`,sl='248,250,252',eg='226,232,240',or='240,78,35';
const rad=(st)=>mk(128,128,(c,w)=>{const g=c.createRadialGradient(w/2,w/2,2,w/2,w/2,w/2);st.forEach(([o,cl])=>g.addColorStop(o,cl));rc(c,0,0,w,w,g);});
const fac=(bg,sp,pal,mod,thr)=>mk(256,256,(c,w,h)=>{
rc(c,0,0,w,h,bg);for(let x=0;x<w;x+=8)rc(c,x,0,1,h,sp);
for(let y=12;y<h;y+=14){rc(c,0,y-3,w,3,sp);for(let x=2;x<w;x+=8)if(((x*13+y*29)%mod)<thr){
const cl=pal[(x+y)%pal.length],len=2+((x*7+y*11)%4);for(let k=0;k<len&&x+k*8<w;k++)rc(c,x+k*8+1,y,6,7,cl);x+=len*8;
}}rc(c,0,6,w,7,pal[1]);rc(c,0,118,w,6,pal[0]);rc(c,0,238,w,14,pal[1]);
},1);
const decal=(bg,band,txt,tc,acc)=>mk(256,64,(c,w,h)=>{
rc(c,0,0,w,h,bg);rc(c,0,h-14,w,14,band);if(acc)rc(c,0,h-18,w,4,acc);
c.fillStyle=tc;c.font='bold 38px Consolas,monospace';c.textAlign='center';c.fillText(txt,w/2,38);
});
return{
runway:mk(1024,256,(c,w,h)=>{
rc(c,0,0,w,h,'#262e3a');for(let i=0;i<900;i++)rc(c,(i*1993)%w,(i*3181)%h,3,2,i%2?rg(255,255,255,.04):rg(9,13,20,.08));
rc(c,0,10,w,5,'#f8fafc');rc(c,0,h-15,w,5);for(let x=70;x<w-165;x+=56)rc(c,x,h/2-3,32,6);
for(let y=26;y<h-26;y+=26)rc(c,w-58,y,42,14);rc(c,w-230,h/2-46,54,20);rc(c,w-230,h/2+26,54,20);
c.save();c.translate(w-92,h/2);c.rotate(-Math.PI/2);c.font='bold 46px Consolas,monospace';c.textAlign='center';c.textBaseline='middle';c.fillText('27',0,0);c.restore();
for(let k=0;k<4;k++){c.fillStyle=rg(10,14,20,.22+k*.13);rc(c,w-310+k*28,h/2-22,52,11);rc(c,w-310+k*28,h/2+11,52,11);}
}),
skylineNight:fac('#0b1424','#162338',['#ffd97d','#fff4d2','#fdba74'],13,6),
skylineCool:fac('#0a1a2e','#172c47',['#e6f6ff','#fde68a','#bae6fd'],13,5),
skylineDay:fac('#a4b0be','#cfc3ae',['#f7dda9','#ffe8a6','#cfe3f5'],11,4),
terrain:mk(256,256,(c,w,h)=>{
rc(c,0,0,w,h,'#dde4dc');const cl=[rg(68,118,58,.09),rg(110,148,74,.08),rg(138,114,82,.1),rg(74,64,56,.11)];
for(let i=0;i<1600;i++){const k=i%4;rc(c,(i*1973+17)%w,(i*3571+43)%h,k<2?6:3,k<2?4:2,cl[k]);}
for(let y=8;y<h;y+=16)rc(c,0,y,w,2,y%32?rg(255,255,255,.06):rg(34,52,44,.07));
},14),
fuselageSkin:mk(256,128,(c,w,h)=>{
rc(c,0,0,w,h,'#eef2f6');for(let y=4;y<h;y+=6)rc(c,0,y,w,2,y%12?rg(255,255,255,.07):rg(30,41,59,.04));
c.fillStyle=rg(30,41,59,.14);for(let y=32;y<h;y+=32)rc(c,0,y,w,1);
for(let x=12;x<w;x+=16){rc(c,x,34,2,2);rc(c,x,98,2,2);}rc(c,0,62,w,4,`rgba(${or},.32)`);
}),
propDisc:rad([[0,`rgba(${sl},.45)`],[.75,`rgba(203,213,225,.22)`],[.93,`rgba(${or},.52)`],[1,`rgba(${or},0)`]]),
smoke:rad([[0,`rgba(${sl},.85)`],[.45,`rgba(${eg},.45)`],[1,`rgba(${eg},0)`]]),
halo:rad([[0,'rgba(255,255,255,.95)'],[.35,'rgba(255,255,255,.45)'],[1,'rgba(255,255,255,0)']]),
decalMW04:decal('#f4f6f8','#f04e23','MW-04','#1b2b48'),
decalMW08:decal('#f1f5f9','#0284c7','MW-08','#0f294a','#f59e0b'),
};
}
