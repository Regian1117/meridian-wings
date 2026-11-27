export function drawHud(ctx,w,h,state,ringInfo,papi){
return hudImpl(ctx,w,h,state,ringInfo,papi);
}
import{clamp,metersToFeet,mpsToFpm,mpsToKnots}from '../core/mathUtils.js';
import{drawCockpitDeckOverlay}from './cockpitDeckOverlay.js';
import{drawPapiGlideSlopeHud}from '../cockpit/papiGlideSlopeHud.js';
import{drawFlightTrimStatusBar}from '../cockpit/flightTrimStatusBar.js';
import{drawAirspeedDial,drawAirspeedTape}from '../cockpit/airspeedTape.js';
import{drawAltitudeTape,drawAltitudeVsiDial}from '../cockpit/altitudeVsiTape.js';
import{drawHeadingCompass,drawHeadingTape}from '../cockpit/headingCompassBug.js';
import{drawAttitudeHorizon,drawHudPitchReticle}from '../cockpit/attitudeHorizonGauge.js';
import{drawFuelRpmDial}from '../cockpit/engineFuelCluster.js';
import{drawPressuresCard}from '../cockpit/damageIntegrityPanel.js';
import{drawCautionAnnunciator}from '../cockpit/cautionAnnunciator.js';
import{drawTacticalMiniRadar}from '../cockpit/tacticalMiniRadar.js';
const MN='Consolas,monospace',F=(z,b=0)=>`bold ${z}px `+(b?'sans-serif':MN),GL='#070f1de0',CY='#38bdf87a',AM='#f59e0b',IV='#f8fafc',YL='#fde68a',GR='#6ee7b7',BL='#7dd3fc',SL='#94a3b8',EM='#34d399',GN='#22c55e',BR='#451a03',DK='#1e293b',M=Math,R=M.round;
const fmt=e=>`${e/60|0}:${(''+e%60).padStart(2,'0')}`,DL=['AIRSPEED','ATTITUDE','ALT FT','HEADING','FUEL/RPM'];
function hudImpl(c,w,h,s,rI,p){
c.clearRect(0,0,w,h);if(s.mode==='hangar'||s.mode==='debrief')return;
const tx=(t,x,y,cl,f=F(11),al='left')=>{c.fillStyle=cl;c.font=f;c.textAlign=al;c.fillText(t,x,y);};
const rr=(x,y,ww,hh,r,f,st)=>{c.fillStyle=f;c.strokeStyle=st;c.beginPath();c.roundRect(x,y,ww,hh,r);c.fill();c.stroke();};
const fr=(x,y,ww,hh,cl)=>{c.fillStyle=cl;c.fillRect(x,y,ww,hh);};
const hb=(x,y,ww,hh,f,cl)=>{fr(x,y,ww,hh,DK);fr(x,y,ww*f,hh,cl);};
const ac=s.aircraft,brg=rI?.bearingDeg??270,kts=R(mpsToKnots(ac.airspeed)),vsi=R(mpsToFpm(ac.vy)),m=s.mission,sm=m.id==='stormBeaconRescue',w2=w/2,pr=m.passedRings,hull=R(ac.airframe??96);
const alt=M.max(0,R(metersToFeet(ac.y))),fP=R(clamp(ac.fuel/M.max(1,ac.maxFuel)*100,0,100)),e=R(s.weather?.frontEtaSec??(sm?72:158)),ps=p.status||'ON GLIDE',lp=(p.lamps||['W','W','R','R']).join(''),gn=ac.gearDown,fl=R(ac.flapsDeg),th=clamp(ac.throttle??.68,0,1),hdg=(R(-ac.yaw*180/M.PI)%360+360)%360;
if(s.cameraMode==='cockpit'){drawCockpitDeckOverlay(c,w,h,s,rI);drawPapiGlideSlopeHud(c,14,48,p);drawTacticalMiniRadar(c,w-110,48,94,s);drawHudPitchReticle(c,w2,h*.34,ac);return;}
const ban=sm?'FIRE DROP ZONE · ENG-1 FEATHERED · RELEASE [SPACE]':`✓ GATE ${pr} CLEAN +250 · TWR: RWY 27 CLEAR 12KT · PAPI ${lp}`;
if(s.hudMinimal){
drawHeadingTape(c,w2,12,256,ac,brg);drawTacticalMiniRadar(c,w-108,12,94,s);
drawAirspeedTape(c,12,R(h*.5-110),220,ac);drawAltitudeTape(c,w-70,R(h*.5-110),220,ac);drawHudPitchReticle(c,w2,h/2,ac);
c.save();rr(w2-248,h-60,496,26,6,GL,GR);tx(ban,w2,h-43,GR,F(10.5),'center');c.restore();return;
}
if(s.mode==='title')drawFlightTrimStatusBar(c,w,h,s,p);
c.save();rr(18,12,336,128,8,GL,sm?AM:CY);fr(32,12,308,2.5,AM);
[[sm?'WILDFIRE DROP · SORTIE 6/6':'SORTIE 4/6 · HARBOR MEDEVAC',32,AM,F(12)],
[`✓ Gates ${pr}/8   ${hull>=70?'✓':'!'} Hull ${hull}%`,52,hull>=70?GR:'#fca5a5',F(12)],
[`${e>0?'✓':'•'} Par <4:00 (+$200) · ETA ${fmt(e)}`,74,YL,F(11.5)],
[`${fP>=25?'✓':'•'} Fuel >=25% (+$150) · RWY 27`,94,'#bae6fd',F(11.5)]].forEach(([t,y,cl,f])=>tx(t,30,y,cl,f));
hb(30,114,124,8,clamp(pr/8,.15,1),AM);tx(`EST GRADE ${ac.estGrade||'A'} · [V] HUD`,342,122,EM,F(10),'right');
rr(w2-176,12,352,44,8,GL,CY);
[-30,-15,15,30].forEach(o=>tx((''+(hdg+o+360)%360).padStart(3,'0'),w2+o*4.4,39,SL,F(12),'center'));
c.lineWidth=1.5;rr(w2-44,17,88,34,6,'#040b16',AM);tx((''+hdg).padStart(3,'0')+'°',w2,41,YL,F(20),'center');
c.restore();
drawPressuresCard(c,w-342,12,s);drawHudPitchReticle(c,w2,h*.48,ac);
if(ac.stalling||ac.fuel<=18)drawCautionAnnunciator(c,w2,64,s);
c.save();c.lineWidth=1.2;const sy=R(h*.31),dv=ac.divertDecision;
rr(18,sy,126,112,8,GL,CY);tx('SPD',28,sy+20,BL);tx('KT',134,sy+20,SL,F(11),'right');
tx(''+kts,81,sy+68,IV,F(36,1),'center');hb(28,sy+82,106,8,th,GN);tx(`THR ${R(th*100)}%`,81,sy+104,GR,F(11),'center');
if(dv==='pending'||dv==='commit'||dv==='divert'){
rr(18,374,238,136,8,GL,AM);fr(30,374,214,2.5,AM);
tx('IN-FLIGHT DECISION',28,392,AM,F(10.5));tx(dv==='pending'?'KEY [1/2]':dv.toUpperCase(),246,392,YL,F(10),'right');
const pl=(py,on,bc,bg,t1,t2,c2)=>{rr(28,py,218,44,6,on?bg:'#091322',on?bc:CY);tx(t1,38,py+17,IV,F(11));tx(t2,38,py+34,on?c2:SL,F(9.5));};
pl(402,dv!=='divert',EM,'#041812eb','[1] COMMIT RWY 27','+$480 FULL · HIGH RISK',GR);
pl(454,dv==='divert','#38bdf8','#061a2eeb','[2] DIVERT COVE','+$220 SAFE · -$90 REP',BL);
}
rr(w-154,sy,136,126,8,GL,CY);tx('ALT',w-144,sy+20,YL);tx('FT',w-28,sy+20,SL,F(11),'right');
tx(''+alt,w-86,sy+66,IV,F(36,1),'center');tx(`VS ${vsi} FPM`,w-86,sy+84,vsi<-450?'#fca5a5':BL,F(11),'center');
(p.lamps||['W','W','R','R']).forEach((v,i)=>{c.fillStyle=v==='W'?IV:'#ef4444';c.beginPath();c.arc(w-140+i*14,sy+100,4.5,0,M.PI*2);c.fill();});
tx(ps,w-26,sy+104,GR,F(10.5),'right');tx(`PAPI ${lp}`,w-86,sy+119,YL,F(10.5),'center');
rr(w2-254,h-152,508,36,6,sm?'#1e1204eb':'#041812eb',sm?AM:EM);
tx(sm?'CREW: WATER DROP ARMED · ENG-1 FEATHERED':(ac.engineHealth<95||ac.wingHealth<95?'CREW: ENG-1 OIL DROP (-14% PWR) · L-WING BIAS':'CREW: ALL SYSTEMS NOMINAL · APPROACH STABLE'),w2,h-137,YL,F(10.5),'center');
tx(sm?'TWR: RELEASE [SPACE] · RWY 27 CLEAR':'TWR: '+(s.atc.message||`GATE ${pr} CLEAN · RWY 27 12KT · PAPI ${lp}`),w2,h-122,GR,F(10.5),'center');
const bw=M.min(690,w-300),bx=w2-bw/2;rr(bx,h-112,bw,102,9,GL,CY);fr(bx+18,h-112,bw-36,2,AM);
const vb=(vx,pct,cl,lb,vl)=>{const fh=R(56*pct/100);fr(vx,h-98,12,56,DK);fr(vx,h-42-fh,12,fh,cl);tx(lb,vx+6,h-30,SL,F(8.5),'center');tx(vl,vx+6,h-18,IV,F(8.5),'center');};
vb(bx+16,th*100,GN,'THR',R(th*100)+'%');
rr(bx+38,h-96,58,24,4,gn?'#064e3b':BR,gn?EM:AM);tx(`GEAR ${gn?'DN':'UP'}`,bx+67,h-80,gn?GR:YL,F(9.5),'center');
rr(bx+38,h-64,58,24,4,BR,AM);tx(`FLAP ${fl}°`,bx+67,h-48,YL,F(9.5),'center');
const r=M.min(35,R((bw-210)/11)),dx0=bx+108,dw=(bw-210)/5;
[drawAirspeedDial,drawAttitudeHorizon,drawAltitudeVsiDial,(x2,a,b,rd,d)=>drawHeadingCompass(x2,a,b,rd,d,brg),drawFuelRpmDial]
.forEach((fn,i)=>{const dx=dx0+dw*(i+.5);fn(c,dx,h-66,r,ac);tx(DL[i],dx,h-18,'#e2e8f0',F(9),'center');});
vb(bx+bw-56,fP,BL,'FUEL',fP+'%');vb(bx+bw-30,hull,AM,'HULL',hull+'%');
c.restore();drawTacticalMiniRadar(c,w-116,h-112,98,s);
if(s.mode==='paused'){fr(0,0,w,h,'#070e1cb8');tx('PAUSED — PRESS SPACE TO RESUME',w2,h/2,IV,F(28,1),'center');}
}
