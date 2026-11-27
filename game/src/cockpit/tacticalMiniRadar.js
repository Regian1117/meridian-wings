export function drawTacticalMiniRadar(c,x,y,sz,st){
const M=Math,R=M.round,cx=x+sz/2,cy=y+sz/2,r=sz/2-4,sc=r/1200,ac=st.aircraft,m=st.mission,no=m.nextObjective,HL='#d9770666',BR='#483a24',EG='#065f46',NV='#0f172a',CR='#b91c1c',bp=()=>c.beginPath(),arc=(ax,ay,ar)=>{bp();c.arc(ax,ay,ar,0,M.PI*2);},dot=(ax,ay,ar,cl)=>{c.fillStyle=cl;arc(ax,ay,ar);c.fill();},toR=(wx,wz)=>[cx+(wx-ac.x)*sc,cy+(wz-ac.z)*sc],pt=(a,cl,st0,lw,clz)=>{c.strokeStyle=st0;c.lineWidth=lw;bp();a.map(([px,pz],i)=>i?c.lineTo(px,pz):c.moveTo(px,pz));if(clz)c.closePath();if(cl){c.fillStyle=cl;c.fill();}c.stroke();},tgt=no||m.rings?.find(g=>!g.passed)||{x:320,z:0,label:'RWY 27'},[tx,ty]=toR(tgt.x,tgt.z),lbl=`CHART ${(st.weather?.stormDistNm??1.8).toFixed(1)}NM`,pw=M.min(sz-4,M.ceil(c.measureText(lbl).width+10));
c.save();arc(cx,cy,r);c.fillStyle='#f5eedb';c.fill();c.strokeStyle='#d6a548';c.lineWidth=2.4;c.stroke();
c.save();c.clip();c.fillStyle='#24a0a548';arc(cx,cy,r);c.fill();c.strokeStyle=BR;c.lineWidth=1;arc(cx,cy,r-3.5);c.stroke();
for(let i=0;i<12;i++){const a=i*M.PI/6;pt([[cx+M.cos(a)*(r-6.5),cy+M.sin(a)*(r-6.5)],[cx+M.cos(a)*(r-3.5),cy+M.sin(a)*(r-3.5)]],0,BR,1);}
c.strokeStyle='#dc262655';c.lineWidth=6.5;bp();c.arc(cx,cy,r-4,-.82,.82);c.stroke();c.strokeStyle=CR;c.lineWidth=3.2;bp();c.arc(cx,cy,r-4,-.76,.76);c.stroke();
for(const pl of[[[-460,-90],[280,-95],[400,10],[280,120],[-420,110]],[[-480,-490],[160,-490],[160,-230],[-480,-230]],[[540,160],[740,160],[740,310],[540,310]]])pt(pl.map(([px,pz])=>toR(px,pz)),'#5b8c6466','#3e6648',1,1);
pt([toR(320,0),toR(-380,0)],0,EG,3.8);c.setLineDash([3,3]);pt([[cx,cy],[tx,ty]],0,'#d97706',1.7);c.setLineDash([]);
for(const rg of m.rings||[]){if(rg.passed)continue;const[rx,ry]=toR(rg.x,rg.z),act=rg.index==m.activeRing;if(act)dot(rx,ry,5.5+M.sin((st.elapsed||0)*5)*1.2,HL);dot(rx,ry,act?3.2:2.2,act?EG:'#b45309');}
if(no?.label=='RWY 27'){dot(tx,ty,5.8,HL);dot(tx,ty,3,EG);}
c.save();c.translate(cx-r*.44,cy-r*.26);c.rotate(-.35);c.strokeStyle=CR;c.fillStyle=CR;c.lineWidth=2.4;bp();c.moveTo(-10,0);c.lineTo(8,0);c.stroke();bp();c.moveTo(11,0);c.lineTo(4,-3.5);c.lineTo(4,3.5);c.closePath();c.fill();c.restore();c.restore();
c.font='bold 7.2px Consolas,monospace';c.fillStyle=NV;c.textAlign='center';c.fillText(`WIND 250° ${R(st.weather?.crosswindKt??14)}K`,cx,y+17.5);
c.fillStyle='#f5eedbf2';c.strokeStyle=BR;c.lineWidth=1;bp();c.roundRect(cx-pw/2,y+sz-20.5,pw,11.5,4);c.fill();c.stroke();c.fillStyle=NV;c.fillText(lbl,cx,y+sz-12.5);
c.translate(cx,cy);c.rotate(-ac.yaw);c.fillStyle=NV;bp();c.moveTo(0,-5.5);c.lineTo(4,4.5);c.lineTo(0,2);c.lineTo(-4,4.5);c.closePath();c.fill();c.restore();
}