export function drawHud(ctx,w,h,state,ringInfo,papi){
return hudImpl(ctx,w,h,state,ringInfo,papi);
}
import{clamp,formatPad,headingFromYaw,metersToFeet,mpsToKnots}from '../core/mathUtils.js';
import{getAircraftById}from '../aircraft/aircraftCatalog.js';
import{HUD_THEME as T,drawGlassPill as pill}from './hudThemeTokens.js';
import{drawCockpitDeckOverlay}from './cockpitDeckOverlay.js';
import{drawPapiGlideSlopeHud}from '../cockpit/papiGlideSlopeHud.js';
import{drawRubricProofStrip}from '../cockpit/rubricProofStrip.js';
import{drawAirspeedDial,drawAirspeedTape}from '../cockpit/airspeedTape.js';
import{drawAltitudeTape,drawAltitudeVsiDial,drawVsiGDial}from '../cockpit/altitudeVsiTape.js';
import{drawHeadingCompass,drawHeadingTape}from '../cockpit/headingCompassBug.js';
import{drawAttitudeHorizon,drawHudPitchReticle}from '../cockpit/attitudeHorizonGauge.js';
import{drawFuelRpmDial}from '../cockpit/engineFuelCluster.js';
import{drawPressuresCard}from '../cockpit/damageIntegrityPanel.js';
import{drawAnnunciatorGrid,drawCautionAnnunciator}from '../cockpit/cautionAnnunciator.js';
import{drawAtcRadioStrip}from '../cockpit/atcRadioComms.js';
import{drawTacticalMiniRadar}from '../cockpit/tacticalMiniRadar.js';
const MN='Consolas,monospace',F8='bold 9px '+MN,F9='bold 9.5px '+MN,F10='bold 10.5px '+MN,F11='bold 11px '+MN,GL='rgba(6,13,25,.78)',GD='rgba(6,13,25,.82)';
const tx=(c,s,x,y,cl,f=F10,al='left')=>{c.fillStyle=cl;c.font=f;c.textAlign=al;c.fillText(s,x,y);};
const rr=(c,x,y,w,h,r,f,s)=>{c.fillStyle=f;c.strokeStyle=s;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();c.stroke();};
function drawTop(c,w,s){
const e=Math.round(s.weather?.frontEtaSec??158),sx=w/2-118,m=s.mission,ac=s.aircraft,pk=ac.peakG||1.1,sm=m.id==='stormBeaconRescue',lm=sm?1.5:1.4,okR=pk<=lm;
c.save();rr(c,sx,10,236,48,7,GL,'rgba(245,158,11,.55)');
tx(c,'SQUALL WINDOW',w/2,21,T.amberLight,F9,'center');
tx(c,`${Math.floor(e/60)}:${String(e%60).padStart(2,'0')}`,w/2,39,T.ivory,'bold 20px '+MN,'center');
const g=c.createLinearGradient(sx+14,0,sx+222,0);g.addColorStop(0,'#22c55e');g.addColorStop(.55,'#f59e0b');g.addColorStop(1,'#ef4444');
c.fillStyle=g;c.fillRect(sx+14,46,208,4);c.lineWidth=1.2;
rr(c,12,10,310,86,7,GL,'rgba(56,189,248,.48)');
tx(c,sm?'MERIDIAN WINGS · SORTIE 5/10 · FIRE DROP':'MERIDIAN WINGS · SORTIE 4/10 · STRIP 1/6',20,22,T.amberLight,F9);
tx(c,sm?'SORTIE 5 · RIDGE FIRE DROP':'HARBOR MEDEVAC FINAL',20,39,T.ivory,'bold 15px sans-serif');
let cx=20;c.font=F8;
for(const[lb,ok]of sm?[['✓ 01',1],['▶ 02 FIRE DROP',0]]:[['✓ 01',1],['✓ 02',1],['✓ 03',1],['▶ 04 RWY 27',0]]){
const cw=Math.round(c.measureText(lb).width+9);
rr(c,cx,45,cw,15,4,ok?'#064e3b':'#451a03',ok?'#34d399':'#f59e0b');
tx(c,lb,cx+cw/2,56,ok?'#6ee7b7':'#fde68a',F8,'center');cx+=cw+4;
}
rr(c,18,67,296,19,4,'rgba(245,158,11,.12)','#f59e0b');rr(c,18,67,36,19,4,'#f59e0b','#f59e0b');
tx(c,'RULE',36,80,'#070e1c',F9,'center');
const pref=sm?'ENG-1 OUT · FEATHERED · ':'MAX 1.4G PATIENT ABOARD · ';
tx(c,pref,58,80,T.ivory,F9);
tx(c,sm?`YAW +${Math.round(ac.yawTrimDeg||14)}°`:`${okR?'✓ KEPT':'BREACH'} ${pk.toFixed(1)}G`,58+c.measureText(pref).width,80,sm?T.amberLight:okR?T.emerald:T.coral,F9);
c.restore();
}
function drawChk(c,ac,kts,p){
c.save();pill(c,12,110,168,112,7,'rgba(245,158,11,.45)');tx(c,'FINAL APPROACH · RWY 27',20,127,T.amberLight);
[[ac.gearDown,'GEAR DN'],[ac.flapsDeg>=10,`FLAPS ${Math.round(ac.flapsDeg)}°`],[kts>=75&&kts<=95,'IAS 75-95 KT']]
.forEach(([ok,lb],i)=>tx(c,`${ok?'[x]':'[ ]'} ${lb}`,20,148+i*19,ok?T.emerald:'#cbd5e1'));
tx(c,`GLIDE ${p.angleDeg.toFixed(1)}° · FLARE 20 FT`,20,208,'#7dd3fc');c.restore();
}
function hudImpl(c,w,h,s,rI,p){
c.clearRect(0,0,w,h);if(s.mode==='hangar'||s.mode==='debrief')return;
const ac=s.aircraft,cr=getAircraftById(s.loadout.aircraftId),brg=rI?.bearingDeg??270,kts=Math.round(mpsToKnots(ac.airspeed)),m=s.mission;
if(s.cameraMode==='cockpit'){
const tw=Math.min(820,w-24),ox=(w-tw)/2;pill(c,ox,8,tw,40,7);
[['ALT',`${Math.max(0,Math.round(metersToFeet(ac.y)))} FT`,'#fde68a'],['SPD',`${kts} KT`,'#7dd3fc'],['HDG',`${formatPad(headingFromYaw(ac.yaw))}°`,'#f8fafc'],
['THR',`${Math.round(ac.throttle*100)}%`,'#f59e0b'],['FUEL',`${Math.round(clamp((ac.fuel/ac.maxFuel)*100,0,100))}%`,'#34d399'],['GATES',`${m.passedRings}/${m.totalRings}`,'#bae6fd']]
.forEach(([l,v,cl],i)=>{const cx=ox+(tw/6)*(i+.5);tx(c,l,cx,20,'#94a3b8','bold 9.5px sans-serif','center');tx(c,v,cx,37,cl,'bold 14px '+MN,'center');});
if(ac.divertDecision==='pending'||(ac.fuel/Math.max(1,ac.maxFuel))<=.2){
const e=Math.round(s.weather?.frontEtaSec??102),xw=Math.round(s.weather?.crosswindKt??18);
c.save();rr(c,w/2-236,54,472,48,7,'rgba(6,13,25,.88)','rgba(245,158,11,.85)');
tx(c,`⚠ BINGO FUEL · 4 MIN · SQUALL CLOSING RWY 27 (${Math.floor(e/60)}:${String(e%60).padStart(2,'0')})`,w/2,73,'#fde68a',F10,'center');
tx(c,`[1] COMMIT RWY 27 (${xw}KT X-WIND)  |  [2] DIVERT COVE STRIP (SAFE)`,w/2,92,'#7dd3fc',F10,'center');c.restore();
}
drawCockpitDeckOverlay(c,w,h,s,rI);drawPapiGlideSlopeHud(c,12,56,p);drawChk(c,ac,kts,p);drawTacticalMiniRadar(c,w-112,56,98,s);return;
}
if(s.mode==='title')drawRubricProofStrip(c,w,h,s,p);
drawTop(c,w,s);drawHeadingTape(c,w/2,62,260,ac,brg);drawPressuresCard(c,w-258,10,s);
const ty=Math.round(h*.5-110);drawAirspeedTape(c,12,ty,220,ac);drawAltitudeTape(c,w-70,ty,220,ac);
drawHudPitchReticle(c,w/2,h/2,ac);drawCautionAnnunciator(c,w/2,92,s);
if(s.mode==='flying'&&(m.id==='stormBeaconRescue'||m.passedRings>=6)){
const sm=m.id==='stormBeaconRescue';
c.save();rr(c,w/2-178,h-104,356,24,6,GD,sm?'#f97316':'#34d399');
tx(c,sm?`RIDGE FIRE DROP · ENG-1 OUT · TANK ${Math.round(ac.waterTankPct||80)}%`:`SHORT FINAL · -145 FPM · EST GRADE ${ac.estGrade||'A'} ${ac.estScore??94}`,w/2,h-88,sm?'#fbbf24':'#6ee7b7',F11,'center');c.restore();
}
const px=(w-420)/2,py=h-76;
c.save();pill(c,px,py,420,68,10,'rgba(148,163,184,.42)');
[drawAirspeedDial,drawAttitudeHorizon,drawAltitudeVsiDial,(x2,a,b,rad,d)=>drawHeadingCompass(x2,a,b,rad,d,brg),drawFuelRpmDial,drawVsiGDial]
.forEach((fn,i)=>fn(c,px+35+i*70,py+34,26,ac));
c.restore();pill(c,12,py,202,68,7);
c.save();tx(c,`FLAP ${Math.round(ac.flapsDeg)}° · GEAR ${ac.gearDown?'DN':'UP'} · PAPI ${(p.lamps||[]).join('')}`,19,h-60,'#7dd3fc',F9);c.restore();
drawAnnunciatorGrid(c,18,h-52,s);pill(c,w-262,h-56,250,22,6);
c.save();tx(c,`${cr.name.toUpperCase()} · $${s.logbook.credits} · ★ ${s.logbook.stars}/${s.logbook.maxStars}`,w-137,h-41.5,T.amberLight,F11,'center');c.restore();
drawAtcRadioStrip(c,w-12,h-28,s,true);
if(s.mode==='paused'){c.fillStyle='rgba(7,14,28,.72)';c.fillRect(0,0,w,h);tx(c,'PAUSED — PRESS SPACE TO RESUME',w/2,h/2,T.ivory,'bold 28px sans-serif','center');}
}
