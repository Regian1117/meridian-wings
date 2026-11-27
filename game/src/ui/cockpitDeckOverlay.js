export function drawCockpitDeckOverlay(ctx,w,h,state,ringInfo){
return renderDeck(ctx,w,h,state,ringInfo);
}
import{HUD_THEME as T,drawParchmentCard as dPC}from './hudThemeTokens.js';
import{drawAirspeedDial as dAS}from '../cockpit/airspeedTape.js';
import{drawAttitudeHorizon as dAH}from '../cockpit/attitudeHorizonGauge.js';
import{drawAltitudeVsiDial as dAL,drawVsiGDial as dVG}from '../cockpit/altitudeVsiTape.js';
import{drawHeadingCompass as dHC}from '../cockpit/headingCompassBug.js';
import{drawFuelRpmDial as dFR}from '../cockpit/engineFuelCluster.js';
function renderDeck(c,w,h,s,rI){
const M=Math,R=M.round,dH=R(M.min(266,h*.42)),dY=h-dH,qY=dY+38,ac=s.aircraft,w2=w/2,stm=(s.weather?.squallIntensity||0)>.3||ac.engine1Out,S='#6e5b43',D=T.bs,B=T.gd,N='#14100c',L='#f4ecda',GN='#106e44',EM='#34d399',DK='#1a140f',BR='#3a2c1e',xw=R(s.weather?.crosswindKt??18),bp=()=>c.beginPath(),qc=(...a)=>c.quadraticCurveTo(...a);
const rR=(x,y,ww,hh,f,st=D,r=7,lw)=>{if(lw)c.lineWidth=lw;c.fillStyle=f;c.strokeStyle=st;bp();c.roundRect(x,y,ww,hh,r);c.fill();c.stroke();},fr=(x,y,ww,hh,cl)=>{c.fillStyle=cl;c.fillRect(x,y,ww,hh);};
const dot=(x,y,r=2.2)=>{bp();c.arc(x,y,r,0,M.PI*2);c.fill();},pt=(a,cl)=>{bp();a.map(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(cl)c.closePath();},tx=(t,x,y,cl,al='center',sz=9,b=0)=>{c.fillStyle=cl;c.font=`bold ${sz}px `+(b?'sans-serif':'Consolas,monospace');c.textAlign=al;c.fillText(t,x,y);};
c.save();
if(stm){c.strokeStyle='#f4ecda38';c.lineWidth=1.1;bp();for(let i=0;i<26;i++){const rx=80+i*137%(w-160),ry=24+i*61%(dY-50);c.moveTo(rx,ry);c.lineTo(rx-10,ry+24);}c.stroke();}
c.fillStyle=DK;[[[0,0],[108,0],[50,dY+6],[0,dY+6]],[[w,0],[w-108,0],[w-50,dY+6],[w,dY+6]]].map(a=>{pt(a,1);c.fill();});
bp();c.moveTo(0,0);c.lineTo(w,0);c.lineTo(w,28);qc(w2,10,0,28);c.closePath();c.fill();
c.strokeStyle=D;c.lineWidth=3.5;bp();c.moveTo(50,dY+6);c.lineTo(108,24);qc(w2,10,w-108,24);c.lineTo(w-50,dY+6);c.stroke();
c.fillStyle=D;for(let i=1;i<5;i++){const t=i/5,py=dY*(1-t)+18*t,lx=26+t*48;dot(lx,py,2.4);dot(w-lx,py,2.4);}
fr(w2-5,10,10,36,N);rR(w2-32,20,64,22,N,D,5,1.4);tx('HDG 270°',w2,34,B);
const bw0=M.min(620,w-384);dPC(c,w2-bw0/2,48,bw0,72);rR(w2-bw0/2+1,49,bw0-2,38,T.es,D,5,1.2);
tx('STORM FINAL · RWY 27',w2,76,B,'center',bw0<500?22:26,1);tx(`ENG-1 OUT · XWIND ${xw} KT · PAPI WWRR`,w2,107,stm?T.rd:T.em,'center',bw0<500?13:15);
const g=c.createLinearGradient(0,dY,0,h);g.addColorStop(0,'#2b2118');g.addColorStop(.32,DK);g.addColorStop(1,'#100c08');
fr(0,dY,w,dH,g);fr(0,dY-10,w,14,T.es);c.strokeStyle=D;c.lineWidth=2.5;pt([[0,dY-10],[w,dY-10]]);c.stroke();
c.fillStyle=S;for(let x0=150;x0<w-140;x0+=88)dot(x0,dY-3);
const bw=M.min(820,w-140),bx=w2-bw/2,pw=(bw-44)/4;rR(bx,dY+4,bw,26,N,D,6,1.5);
[[`GEAR ${ac.gearDown?'DN':'UP'}`,GN],[`FLAPS ${R(ac.flapsDeg||15)}`,'#b46c10'],['PAPI GLIDE',GN],[stm?'ENG-1 OUT':'ALL GREEN',stm?'#b42a24':GN]]
.map(([t,cl],i)=>{const px=bx+10+i*(pw+8);rR(px,dY+8,pw,18,cl,D,4,1.2);tx(t,px+pw/2,dY+20.5,'#f8fafc','center',10.5);});
rR(18,qY,94,dH-50,N,D,7,1.4);
[['THR',ac.throttle,'#ef4444',46],['FLAP',ac.flapsDeg/30,D,84]].map(([l,v,cl,ox])=>{fr(ox-5,qY+14,10,dH-88,'#080604');fr(ox-11,qY+14+(1-v)*(dH-102),22,13,cl);tx(l,ox,qY+dH-58,L);});
const r=M.min(54,M.floor((dH-54)*.47)),cy=dY+36+(dH-42)*.5,sw=M.min(w-256,740),sx=(w-sw)/2,rx=w-118;
[dAS,dAH,dAL,(x,a,b,rd,cr)=>dHC(x,a,b,rd,cr,rI?.bearingDeg??270),dFR,dVG].map((fn,i)=>fn(c,sx+sw*(.08+i*.17),cy,i==1?r+2:r,ac));
rR(rx,qY,98,dH-50,N);fr(rx+12,qY+12,16,dH-82,BR);for(let ty=qY+16;ty<qY+dH-74;ty+=8)fr(rx+12,ty,16,2,B);tx('TRIM',rx+20,qY+dH-58,L);
[['NAV',EM,0],['GEAR',ac.gearDown?EM:D,1],['STRB',B,2]].map(([l,cl,i])=>{const sy=qY+20+i*36;c.fillStyle=cl;dot(rx+54,sy,4);fr(rx+66,sy-5,16,11,L);tx(l,rx+44,sy+14,B,'left');});
c.lineCap=c.lineJoin='round';const yk=h-22,lx=w2-90,rx2=w2+90;
c.strokeStyle=N;c.lineWidth=22;bp();c.moveTo(lx,yk-44);qc(lx-4,yk+6,w2,yk+4);qc(rx2+4,yk+6,rx2,yk-44);c.stroke();
c.strokeStyle=BR;c.lineWidth=14;c.stroke();fr(w2-30,yk-15,60,30,DK);fr(w2-15,yk-10,12,8,D);fr(w2+3,yk-10,12,8,S);
c.restore();
}