export function drawTacticalMiniRadar(c,x,y,sz,st){
const M=Math,R=M.round,cx=x+sz/2,cy=y+sz/2,r=sz/2-4,sc=r/1200,ac=st.aircraft,m=st.mission,no=m.nextObjective,PI2=M.PI*2;
const HL='#fbbf2473',CY='#38bdf8',arc=(ax,ay,ar)=>{c.beginPath();c.arc(ax,ay,ar,0,PI2);};
const dot=(ax,ay,ar,cl)=>{c.fillStyle=cl;arc(ax,ay,ar);c.fill();},toR=(wx,wz)=>[cx+(wx-ac.x)*sc,cy+(wz-ac.z)*sc];
const pt=(a,cl,st0,lw,clz)=>{c.strokeStyle=st0;c.lineWidth=lw;c.beginPath();a.forEach(([px,pz],i)=>i?c.lineTo(px,pz):c.moveTo(px,pz));if(clz)c.closePath();if(cl){c.fillStyle=cl;c.fill();}c.stroke();};
const tgt=no||(m.rings?.find(g=>!g.passed))||{x:320,z:0,label:'RWY 27'};
const distNm=no?no.distNm:M.hypot(tgt.x-ac.x,tgt.z-ac.z)/1852;
c.save();arc(cx,cy,r);c.fillStyle='#081222e6';c.fill();c.strokeStyle='#38bdf8b8';c.lineWidth=1.5;c.stroke();
c.save();c.clip();c.strokeStyle='#38bdf838';c.lineWidth=1;arc(cx,cy,r*.52);c.stroke();
for(const pl of[[[-460,-90],[280,-95],[400,10],[280,120],[-420,110]],[[-480,-490],[160,-490],[160,-230],[-480,-230]],[[540,160],[740,160],[740,310],[540,310]]])
pt(pl.map(([px,pz])=>toR(px,pz)),'#22c55e3d','#34d39980',1,1);
const[tx,ty]=toR(tgt.x,tgt.z);
pt([toR(320,0),toR(-380,0)],0,'#f8fafc',3.2);
c.setLineDash([3,3]);pt([[cx,cy],[tx,ty]],0,'#38bdf8cc',1.3);c.setLineDash([]);
for(const rg of m.rings||[]){
if(rg.passed)continue;
const[rx,ry]=toR(rg.x,rg.z),act=rg.index===m.activeRing;
if(act)dot(rx,ry,5.5+M.sin((st.elapsed||0)*5)*1.2,HL);
dot(rx,ry,act?3.2:2.2,act?CY:'#f59e0b');
}
if(no?.label==='RWY 27'){dot(tx,ty,5.8,HL);dot(tx,ty,3,CY);}
c.restore();
c.font='bold 7.5px Consolas,monospace';c.fillStyle='#94a3b8';c.textAlign='center';c.fillText('NAV RADAR',cx,y+15);
const lbl=`${distNm.toFixed(1)} NM · ${R(st.weather?.crosswindKt??12)}KT`,pw=M.min(sz-4,M.ceil(c.measureText(lbl).width+10));
c.fillStyle='#071122f2';c.strokeStyle='#38bdf888';c.lineWidth=1;c.beginPath();c.roundRect(cx-pw/2,y+sz-20.5,pw,11.5,4);c.fill();c.stroke();
c.fillStyle='#e0f2fe';c.fillText(lbl,cx,y+sz-12.5);
c.translate(cx,cy);c.rotate(-ac.yaw);c.fillStyle='#f8fafc';c.beginPath();
c.moveTo(0,-5.5);c.lineTo(4,4.5);c.lineTo(0,2);c.lineTo(-4,4.5);c.closePath();c.fill();c.restore();
}
