export function createMissionDirector(s,ev){
return makeDir(s,ev);
}
import{evaluateWildfireDropContainment as eWD}from './stormBeaconRescue.js';
import{computeCargoPayloadDragAndCg as cCP}from './archipelagoCargoRun.js';
import{sampleCrosswindShearGust as sCG}from './crosswindIslandLanding.js';
import{measureCalderaThermalLift as mCT}from './volcanoThermalSurvey.js';
import{evaluateNightBingoDivertRisk as eNB}from './nightHarborApproach.js';
function makeDir(s,ev){
const M=Math,A=Object.assign;let reg=null,trk=null,pG=null,gL=null,dec=null;
function bindModules({getMissionById:g,stepRingGateTracker:t,evaluatePapiGlideslope:p,gradeLandingOutcome:l,applySortieDecisions:d}){
reg=g;trk=t;pG=p;gL=l;dec=d;
}
function syncNext(){
const m=s.mission,ac=s.aircraft,rg=m.rings?.[m.activeRing],t=rg&&!rg.passed?rg:{x:320,z:0,label:'RWY 27'};
m.nextObjective={label:t.label||'RWY 27',distNm:+(M.hypot(t.x-ac.x,t.z-ac.z)/1852).toFixed(2),x:t.x,z:t.z};
}
function startSortie(id=s.loadout.missionId){
s.loadout.missionId=id;const d=reg(id),ac=s.aircraft,sp=d.spawn,m=s.mission;
A(ac,{x:sp.x,y:sp.y,z:sp.z,yaw:sp.yaw,pitch:sp.pitch,roll:sp.roll,vx:-M.sin(sp.yaw)*sp.airspeed,vy:M.sin(sp.pitch)*sp.airspeed,vz:-M.cos(sp.yaw)*sp.airspeed,airspeed:sp.airspeed,throttle:.72,rpm:.76,flapsStage:1,flapsDeg:15,gearDown:!0,gearProgress:1,brakes:!1,onGround:!1});
A(m,{id:d.id,title:d.title,goalType:d.goalType||'slalom',crewCall:d.crewCall||'',rings:d.buildRings(),activeRing:0,passedRings:0,score:0,timer:0,mechanicBonus:0,phase:'approach',completed:!1,crashed:!1});
m.totalRings=m.rings.length;s.telemetryHistory=[];dec(s);syncNext();
s.atc.message=`TWR: CLEARED RWY 27 · XWIND ${s.weather.crosswindKt}KT`;s.atc.timer=7;ev.emit('mission:started',{mission:d});
}
function updateMission(dt,td){
const m=s.mission,ac=s.aircraft,w=s.weather,hm={stormBeaconRescue:()=>eWD(ac,dt),archipelagoCargoRun:()=>cCP(ac,s.loadout),crosswindIslandLanding:()=>sCG(ac,s.elapsed,w.crosswindKt),volcanoThermalSurvey:()=>mCT(ac),nightHarborApproach:()=>eNB(ac,w)};
m.timer+=dt;if(s.atc.timer>0)s.atc.timer=M.max(0,s.atc.timer-dt);
m.mechanicBonus=hm[m.id]?.()?.bonus||0;
const rI=trk(s,ev),p=pG(ac);
m.papiLamps=p.lamps;m.glideslopeDeg=p.angleDeg;syncNext();
if(td&&!m.completed&&!m.crashed){s.debrief=gL(s,td);m.crashed=td.crashed;m.completed=!td.crashed;s.mode=s.cameraMode='debrief';ev.emit('mission:ended',s.debrief);}
return{ringInfo:rI,papi:p};
}
return{bindModules,startSortie,updateMission};
}