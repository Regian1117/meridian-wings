export function drawCockpitDeckOverlay(ctx,w,h,state,ringInfo){
return renderDeck(ctx,w,h,state,ringInfo);
}
import{drawAirspeedDial}from '../cockpit/airspeedTape.js';
import{drawAttitudeHorizon}from '../cockpit/attitudeHorizonGauge.js';
import{drawAltitudeVsiDial,drawVsiGDial}from '../cockpit/altitudeVsiTape.js';
import{drawHeadingCompass}from '../cockpit/headingCompassBug.js';
import{drawFuelRpmDial}from '../cockpit/engineFuelCluster.js';
function renderDeck(c,w,h,s,rI){
const R=Math.round,dH=R(Math.min(234,h*.37)),dY=h-dH,ac=s.aircraft,qY=dY+34,S='#64748b',D='#475569',B='#94a3b8',N='#09111e',AM='#f59e0b',L='#cbd5e1',CY='#38bdf8',w2=w/2;
const rR=(x,y,ww,hh,f,st,r=7)=>{c.fillStyle=f;c.strokeStyle=st;c.beginPath();c.roundRect(x,y,ww,hh,r);c.fill();c.stroke();};
const fr=(x,y,ww,hh,cl)=>{c.fillStyle=cl;c.fillRect(x,y,ww,hh);};
const dot=(x,y,r=2.2)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();};
const ply=(pts)=>{c.beginPath();pts.forEach(([x,y],i)=>(i?c.lineTo(x,y):c.moveTo(x,y)));c.closePath();c.fill();};
const txt=(t,x,y,cl,al='center',sz=9)=>{c.fillStyle=cl;c.font=`bold ${sz}px Consolas,monospace`;c.textAlign=al;c.fillText(t,x,y);};
const ln=(pts,cl,lw)=>{c.strokeStyle=cl;c.lineWidth=lw;c.beginPath();pts.forEach(([x,y],i)=>(i?c.lineTo(x,y):c.moveTo(x,y)));c.stroke();};
c.save();c.fillStyle='#0b1220';
ply([[0,0],[66,0],[28,dY+4],[0,dY+4]]);ply([[w,0],[w-66,0],[w-28,dY+4],[w,dY+4]]);
c.beginPath();c.moveTo(0,0);c.lineTo(w,0);c.lineTo(w-58,16);c.quadraticCurveTo(w2,4,58,16);c.closePath();c.fill();
c.strokeStyle=S;c.lineWidth=3;c.beginPath();c.moveTo(28,dY+4);c.lineTo(58,16);c.quadraticCurveTo(w2,4,w-58,16);c.lineTo(w-28,dY+4);c.stroke();
fr(w2-3,8,6,28,D);rR(w2-18,16,36,16,'#08111f',B);txt('270°',w2,27,'#fde68a','center',8);
c.fillStyle=S;
for(let i=1;i<=4;i++){const t=i/5,py=dY*(1-t)+12*t,lx=18+t*28;dot(lx,py);dot(w-lx,py);}
const g=c.createLinearGradient(0,dY,0,h);
g.addColorStop(0,'#31445c');g.addColorStop(.32,'#1a2940');g.addColorStop(1,'#0d1626');
fr(0,dY,w,dH,g);fr(0,dY-6,w,10,'#334155');
ln([[0,dY-6],[w,dY-6]],B,2.2);
c.fillStyle=S;for(let rx0=160;rx0<w-150;rx0+=92)dot(rx0,dY-1);
c.lineWidth=1.2;
['CITY CORRIDOR',`FLAPS ${R(ac.flapsDeg)}°`,'PORT TWR · CLEAR',`FUEL ${R((ac.fuel/ac.maxFuel)*100)}%`].forEach((p,i)=>{
const px=w2-230+i*118;rR(px,dY+7,110,19,'#040b16',i?AM:CY,4);txt(p,px+55,dY+20,i?'#fde68a':'#7dd3fc','center',10);
});
c.lineWidth=1.4;rR(20,qY,88,dH-46,N,D);
[['THR',ac.throttle,'#ef4444',45],['FLAP',ac.flapsDeg/30,AM,82]].forEach(([l,v,col,ox])=>{
fr(ox-5,qY+14,10,dH-84,'#020617');fr(ox-11,qY+14+(1-v)*(dH-98),22,13,col);txt(l,ox,qY+dH-54,L);
});
const r=Math.min(52,Math.floor((dH-48)*.48)),cy=dY+32+(dH-38)*.5,sw=Math.min(w-244,720),sx=(w-sw)/2;
[drawAirspeedDial,drawAttitudeHorizon,drawAltitudeVsiDial,(x,a,b,rad,cr)=>drawHeadingCompass(x,a,b,rad,cr,rI?.bearingDeg??270),drawFuelRpmDial,drawVsiGDial]
.forEach((fn,i)=>fn(c,sx+sw*(.08+i*.17),cy,i===1?r+2:r,ac));
const rx=w-114;
rR(rx,qY,94,dH-46,N,D);fr(rx+12,qY+12,16,dH-78,'#334155');
for(let ty=qY+16;ty<qY+dH-70;ty+=8)fr(rx+12,ty,16,2,B);
txt('TRIM',rx+20,qY+dH-54,L);
[['NAV','#34d399',0],['GEAR',ac.gearDown?'#34d399':AM,1],['STRB',CY,2]].forEach(([l,col,i])=>{
const sy=qY+18+i*34;c.fillStyle=col;dot(rx+52,sy,3.8);fr(rx+62,sy-5,16,11,L);txt(l,rx+42,sy+14,'#e2e8f0','left');
});
c.lineCap='round';c.lineJoin='round';const ykY=h-24,lx=w2-84,rx2=w2+84;
c.strokeStyle='#0f172a';c.lineWidth=18;c.beginPath();c.moveTo(lx,ykY-42);c.quadraticCurveTo(lx-4,ykY+6,w2,ykY+4);c.quadraticCurveTo(rx2+4,ykY+6,rx2,ykY-42);c.stroke();
c.strokeStyle='#334155';c.lineWidth=12;c.stroke();fr(w2-28,ykY-14,56,28,'#1e293b');fr(w2-14,ykY-10,12,8,AM);fr(w2+2,ykY-10,12,8,S);
c.restore();
}