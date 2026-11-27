export function drawCockpitDeckOverlay(ctx,w,h,state,ringInfo){
return renderDeck(ctx,w,h,state,ringInfo);
}
import{drawAirspeedDial}from '../cockpit/airspeedTape.js';
import{drawAttitudeHorizon}from '../cockpit/attitudeHorizonGauge.js';
import{drawAltitudeVsiDial,drawVsiGDial}from '../cockpit/altitudeVsiTape.js';
import{drawHeadingCompass}from '../cockpit/headingCompassBug.js';
import{drawFuelRpmDial}from '../cockpit/engineFuelCluster.js';
function renderDeck(c,w,h,s,rI){
const M=Math,R=M.round,dH=R(M.min(266,h*.42)),dY=h-dH,qY=dY+38,ac=s.aircraft,w2=w/2,stm=(s.weather?.squallIntensity||0)>.3||ac.engine1Out;
const S='#64748b',D='#475569',B='#94a3b8',N='#09111e',AM='#f59e0b',L='#cbd5e1',CY='#38bdf8',xw=R(s.weather?.crosswindKt??18);
const rR=(x,y,ww,hh,f,st,r=7,lw)=>{if(lw)c.lineWidth=lw;c.fillStyle=f;c.strokeStyle=st;c.beginPath();c.roundRect(x,y,ww,hh,r);c.fill();c.stroke();};
const fr=(x,y,ww,hh,cl)=>{c.fillStyle=cl;c.fillRect(x,y,ww,hh);};
const dot=(x,y,r=2.2)=>{c.beginPath();c.arc(x,y,r,0,M.PI*2);c.fill();};
const pt=(a,cl)=>{c.beginPath();a.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(cl)c.closePath();};
const tx=(t,x,y,cl,al='center',sz=9)=>{c.fillStyle=cl;c.font=`bold ${sz}px Consolas,monospace`;c.textAlign=al;c.fillText(t,x,y);};
c.save();
if(stm){c.strokeStyle='#cbd5e138';c.lineWidth=1.1;c.beginPath();for(let i=0;i<26;i++){const rx=80+i*137%(w-160),ry=24+i*61%(dY-50);c.moveTo(rx,ry);c.lineTo(rx-10,ry+24);}c.stroke();}
c.fillStyle='#141e2e';
[[[0,0],[108,0],[50,dY+6],[0,dY+6]],[[w,0],[w-108,0],[w-50,dY+6],[w,dY+6]]].forEach(a=>{pt(a,1);c.fill();});
c.beginPath();c.moveTo(0,0);c.lineTo(w,0);c.lineTo(w,28);c.quadraticCurveTo(w2,10,0,28);c.closePath();c.fill();
c.strokeStyle=D;c.lineWidth=4.5;c.beginPath();c.moveTo(50,dY+6);c.lineTo(108,24);c.quadraticCurveTo(w2,10,w-108,24);c.lineTo(w-50,dY+6);c.stroke();
c.fillStyle=S;for(let i=1;i<5;i++){const t=i/5,py=dY*(1-t)+18*t,lx=26+t*48;dot(lx,py,2.4);dot(w-lx,py,2.4);}
fr(w2-5,10,10,36,'#1e293b');rR(w2-32,20,64,22,'#08111f',B,5);tx('HDG 270°',w2,34,'#fde68a');
rR(w2-198,48,396,28,'#060d19d9',AM,6,1.5);
tx(stm?'STORM FINAL · ENG-1 OUT · YAW +14° · RWY 27':'FINAL APPROACH · BINGO FUEL',w2,67.5,'#fde68a','center',stm?13.5:16);c.lineWidth=1;
const g=c.createLinearGradient(0,dY,0,h);g.addColorStop(0,'#2c3f58');g.addColorStop(.32,'#19283e');g.addColorStop(1,'#0b1422');
fr(0,dY,w,dH,g);fr(0,dY-10,w,14,'#1e293b');c.strokeStyle=L;c.lineWidth=2.5;pt([[0,dY-10],[w,dY-10]]);c.stroke();
c.fillStyle=S;for(let x0=150;x0<w-140;x0+=88)dot(x0,dY-3);
const bw=M.min(820,w-140),bx=w2-bw/2;rR(bx,dY+4,bw,26,'#040b16',AM,6,1.5);
tx(stm?'SORTIE 5/6 · ENG-1 OUT · MIX LEAN · YAW +14°':'SORTIE 2/6 · NIGHT HARBOR',bx+14,dY+20.5,'#bae6fd','left',10.5);
tx(`SQUALL ${xw}KT · [1] COMMIT RWY 27 | [2] DIVERT COVE`,bx+bw-14,dY+20.5,'#fbbf24','right',10.5);
rR(18,qY,94,dH-50,N,D,7,1.4);
[['THR',ac.throttle,'#ef4444',46],['FLAP',ac.flapsDeg/30,AM,84]].forEach(([l,v,cl,ox])=>{fr(ox-5,qY+14,10,dH-88,'#020617');fr(ox-11,qY+14+(1-v)*(dH-102),22,13,cl);tx(l,ox,qY+dH-58,L);});
const r=M.min(54,M.floor((dH-54)*.47)),cy=dY+36+(dH-42)*.5,sw=M.min(w-256,740),sx=(w-sw)/2;
[drawAirspeedDial,drawAttitudeHorizon,drawAltitudeVsiDial,(x,a,b,rd,cr)=>drawHeadingCompass(x,a,b,rd,cr,rI?.bearingDeg??270),drawFuelRpmDial,drawVsiGDial]
.forEach((fn,i)=>fn(c,sx+sw*(.08+i*.17),cy,i===1?r+2:r,ac));
const rx=w-118;rR(rx,qY,98,dH-50,N,D);fr(rx+12,qY+12,16,dH-82,'#334155');
for(let ty=qY+16;ty<qY+dH-74;ty+=8)fr(rx+12,ty,16,2,B);tx('TRIM',rx+20,qY+dH-58,L);
[['NAV','#34d399',0],['GEAR',ac.gearDown?'#34d399':AM,1],['STRB',CY,2]].forEach(([l,cl,i])=>{const sy=qY+20+i*36;c.fillStyle=cl;dot(rx+54,sy,4);fr(rx+66,sy-5,16,11,L);tx(l,rx+44,sy+14,'#e2e8f0','left');});
c.lineCap=c.lineJoin='round';const yk=h-22,lx=w2-90,rx2=w2+90;
c.strokeStyle='#0f172a';c.lineWidth=22;c.beginPath();c.moveTo(lx,yk-44);c.quadraticCurveTo(lx-4,yk+6,w2,yk+4);c.quadraticCurveTo(rx2+4,yk+6,rx2,yk-44);c.stroke();
c.strokeStyle='#334155';c.lineWidth=14;c.stroke();fr(w2-30,yk-15,60,30,'#1e293b');fr(w2-15,yk-10,12,8,AM);fr(w2+3,yk-10,12,8,S);
c.restore();
}
