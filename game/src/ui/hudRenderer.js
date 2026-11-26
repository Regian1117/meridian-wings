export function drawHud(ctx,w,h,state,ringInfo,papi){
return hudImpl(ctx,w,h,state,ringInfo,papi);
}
import{clamp,formatPad,headingFromYaw,metersToFeet,mpsToKnots}from '../core/mathUtils.js';
import{getAircraftById}from '../aircraft/aircraftCatalog.js';
import{HUD_THEME as T,drawGlassPill as pill}from './hudThemeTokens.js';
import{drawCockpitDeckOverlay}from './cockpitDeckOverlay.js';
import{drawPapiGlideSlopeHud}from '../cockpit/papiGlideSlopeHud.js';
import{drawFlightTrimStatusBar}from '../cockpit/flightTrimStatusBar.js';
import{drawAirspeedDial,drawAirspeedTape}from '../cockpit/airspeedTape.js';
import{drawAltitudeTape,drawAltitudeVsiDial,drawVsiGDial}from '../cockpit/altitudeVsiTape.js';
import{drawHeadingCompass,drawHeadingTape}from '../cockpit/headingCompassBug.js';
import{drawAttitudeHorizon,drawHudPitchReticle}from '../cockpit/attitudeHorizonGauge.js';
import{drawFuelRpmDial}from '../cockpit/engineFuelCluster.js';
import{drawPressuresCard}from '../cockpit/damageIntegrityPanel.js';
import{drawCautionAnnunciator}from '../cockpit/cautionAnnunciator.js';
import{drawTacticalMiniRadar}from '../cockpit/tacticalMiniRadar.js';
const MN='Consolas,monospace',F8='bold 8px '+MN,F9='bold 9.5px '+MN,F10='bold 10.5px '+MN,GL='#060d19c7',GD='#060d19d1',CY='#38bdf87a',AL=T.amberLight,AM='#f59e0b',BL='#7dd3fc',GR='#6ee7b7',R=Math.round;
const fmtT=(e)=>`${e/60|0}:${String(e%60).padStart(2,'0')}`;
const tx=(c,s,x,y,cl,f=F10,al='left')=>{c.fillStyle=cl;c.font=f;c.textAlign=al;c.fillText(s,x,y);};
const rr=(c,x,y,w,h,r,f,s)=>{c.fillStyle=f;c.strokeStyle=s;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();c.stroke();};
function drawTop(c,w,s){
const e=R(s.weather?.frontEtaSec??158),w2=w/2,sx=w2-118,m=s.mission,ac=s.aircraft,pk=ac.peakG||1.1,sm=m.id==='stormBeaconRescue',okR=pk<=(sm?1.5:1.4);
c.save();rr(c,sx,10,236,48,7,GL,'#f59e0b8c');
tx(c,'SQUALL WINDOW',w2,21,AL,F9,'center');
tx(c,fmtT(e),w2,39,T.ivory,'bold 20px '+MN,'center');
const g=c.createLinearGradient(sx+14,0,sx+222,0);g.addColorStop(0,'#22c55e');g.addColorStop(.55,AM);g.addColorStop(1,'#ef4444');
c.fillStyle=g;c.fillRect(sx+14,46,208,4);c.lineWidth=sm?2:1.2;
rr(c,12,10,300,92,7,GL,sm?'#f97316':CY);c.lineWidth=1.2;
tx(c,sm?'MW-08 ALBATROSS TWIN · SORTIE 5/6':'MERIDIAN WINGS · SORTIE 4/6 · PAR 04:00',21,24,AL,F9);
tx(c,sm?'WILDFIRE WATER DROP · ENG-1 OUT':'HARBOR MEDEVAC FINAL',21,43,T.ivory,'bold 14.5px sans-serif');
tx(c,sm?`[✓] Bay Scoop ${R(ac.waterTankPct||80)}% · [▶] Drop Fire Front`:m.passedRings>=6?'[✓] Coastal Rings (6/7) · [▶] Land RWY 27':`[▶] Coastal Rings (${m.passedRings}/${m.totalRings}) · Land RWY 27`,21,64,GR,F9);
tx(c,sm?`RULE: ENG-1 YAW +${R(ac.yawTrimDeg||14)}° · RETURN RWY 27`:`RULE: MAX 1.4G PATIENT · ${okR?'✓ KEPT':'BREACH'} ${pk.toFixed(1)}G`,21,82,sm||okR?AL:T.coral,F9);
c.restore();
}
function hudImpl(c,w,h,s,rI,p){
c.clearRect(0,0,w,h);if(s.mode==='hangar'||s.mode==='debrief')return;
const ac=s.aircraft,cr=getAircraftById(s.loadout.aircraftId),brg=rI?.bearingDeg??270,kts=R(mpsToKnots(ac.airspeed)),m=s.mission,sm=m.id==='stormBeaconRescue',lm=(p.lamps||[]).join(''),w2=w/2,wt=s.weather||{};
if(s.cameraMode==='cockpit'){
const tw=Math.min(820,w-24),ox=(w-tw)/2;pill(c,ox,8,tw,40,7);
[['ALT',`${Math.max(0,R(metersToFeet(ac.y)))} FT`,AL],['SPD',`${kts} KT`,BL],['HDG',`${formatPad(headingFromYaw(ac.yaw))}°`,T.ivory],
['THR',`${R(ac.throttle*100)}%`,AM],['FUEL',`${R(clamp((ac.fuel/ac.maxFuel)*100,0,100))}%`,T.emerald],['GATES',`${m.passedRings}/${m.totalRings}`,'#bae6fd']]
.forEach(([l,v,cl],i)=>{const cx=ox+(tw/6)*(i+.5);tx(c,l,cx,20,'#94a3b8','bold 9.5px sans-serif','center');tx(c,v,cx,37,cl,'bold 14px '+MN,'center');});
if(ac.divertDecision==='pending'||(ac.fuel/Math.max(1,ac.maxFuel))<=.2){
const e=R(wt.frontEtaSec??102),xw=R(wt.crosswindKt??18);
c.save();c.lineWidth=2;rr(c,w2-286,52,572,50,7,'#081020eb',AM);
tx(c,`SORTIE 2/6 · 3D COCKPIT · BINGO FUEL 4 MIN · SQUALL ${fmtT(e)}`,w2,72,AL,'bold 13px '+MN,'center');
tx(c,`[1] COMMIT RWY 27 (${xw}KT)  |  [2] DIVERT COVE STRIP`,w2,92,BL,'bold 11.5px '+MN,'center');c.restore();
}
drawCockpitDeckOverlay(c,w,h,s,rI);drawPapiGlideSlopeHud(c,12,56,p);drawTacticalMiniRadar(c,w-112,56,98,s);return;
}
if(s.mode==='title')drawFlightTrimStatusBar(c,w,h,s,p);
drawTop(c,w,s);drawHeadingTape(c,w2,62,260,ac,brg);drawPressuresCard(c,w-250,10,s);
const ty=R(h*.5-110);drawAirspeedTape(c,12,ty,220,ac);drawAltitudeTape(c,w-70,ty,220,ac);
drawHudPitchReticle(c,w2,h/2,ac);if(ac.stalling||ac.fuel<=18)drawCautionAnnunciator(c,w2,92,s);
const px=w2-246,py=h-92,fl=`FLAP ${R(ac.flapsDeg)}° · GEAR ${ac.gearDown?'DN':'UP'}`,f6=m.passedRings>=6;
c.save();rr(c,px,py,492,88,9,GD,'#94a3b873');
[drawAirspeedDial,drawAttitudeHorizon,drawAltitudeVsiDial,(x2,a,b,rad,d)=>drawHeadingCompass(x2,a,b,rad,d,brg),drawFuelRpmDial,drawVsiGDial]
.forEach((fn,i)=>{const dx=px+46+i*80;fn(c,dx,h-60,25,ac);tx(c,['AIRSPEED','ATTITUDE','ALT FT','HEADING','FUEL/RPM','VSI / G'][i],dx,h-25,'#cbd5e1',F8,'center');});
tx(c,sm?`ENG-1 OUT · TANK ${R(ac.waterTankPct||80)}% · ${fl}`:f6?`${fl} · PAPI ${lm} · EST GRADE ${ac.estGrade||'A'} ${ac.estScore??94} (-145 FPM)`:`${fl} · PAPI ${lm}`,w2,h-10,sm?'#fbbf24':f6?GR:BL,F9,'center');
if(ac.stalling||ac.engine1Out){
rr(c,14,h-34,92,22,5,'#b91c1ce6','#fca5a5');tx(c,ac.stalling?'STALL':'ENG-1 OUT',60,h-19.5,'#fff',F9,'center');
}
rr(c,w-258,h-50,248,42,7,GD,CY);
tx(c,`${cr.name.toUpperCase()} · $${s.logbook.credits} · ★ ${s.logbook.stars}/${s.logbook.maxStars}`,w-134,h-33.5,AL,F10,'center');
let at=`PORT TWR · ${s.atc.message||'Heron-4, RWY 27 clear, 12kt'}`;c.font=F9;
while(c.measureText(at).width>234&&at.length>14)at=at.slice(0,-2)+'…';
tx(c,at,w-134,h-15.5,'#bae6fd',F9,'center');c.restore();
if(s.mode==='paused'){c.fillStyle='#070e1cb8';c.fillRect(0,0,w,h);tx(c,'PAUSED — PRESS SPACE TO RESUME',w/2,h/2,T.ivory,'bold 28px sans-serif','center');}
}
