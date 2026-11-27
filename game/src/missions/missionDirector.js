export function createMissionDirector(s,ev){
return makeDir(s,ev);
}
import{evaluateWildfireDropContainment}from './stormBeaconRescue.js';
import{computeCargoPayloadDragAndCg}from './archipelagoCargoRun.js';
import{sampleCrosswindShearGust}from './crosswindIslandLanding.js';
import{measureCalderaThermalLift}from './volcanoThermalSurvey.js';
import{evaluateNightBingoDivertRisk}from './nightHarborApproach.js';
function makeDir(s,ev){
const M=Math,A=Object.assign;let reg=null,trk=null,grd=null,dec=null;
function bindModules({getMissionById,stepRingGateTracker,evaluatePapiGlideslope,gradeLandingOutcome,applySortieDecisions}){
reg=getMissionById;trk=stepRingGateTracker;grd={evaluatePapiGlideslope,gradeLandingOutcome};dec=applySortieDecisions;
}
function syncNext(){
const m=s.mission,ac=s.aircraft,rg=m.rings?.[m.activeRing],t=rg&&!rg.passed?rg:{x:320,z:0,label:'RWY 27'};
m.nextObjective={label:t.label||'RWY 27',distNm:+(M.hypot(t.x-ac.x,t.z-ac.z)/1852).toFixed(2),x:t.x,z:t.z};
}
function startSortie(id=s.loadout.missionId){
s.loadout.missionId=id;const def=reg(id),ac=s.aircraft,sp=def.spawn,m=s.mission;
A(ac,{x:sp.x,y:sp.y,z:sp.z,yaw:sp.yaw,pitch:sp.pitch,roll:sp.roll,vx:-M.sin(sp.yaw)*sp.airspeed,vy:M.sin(sp.pitch)*sp.airspeed,vz:-M.cos(sp.yaw)*sp.airspeed,airspeed:sp.airspeed,throttle:.72,rpm:.76,flapsStage:1,flapsDeg:15,gearDown:true,gearProgress:1,brakes:false,onGround:false});
A(m,{id:def.id,title:def.title,goalType:def.goalType||'slalom',crewCall:def.crewCall||'',rings:def.buildRings(),activeRing:0,passedRings:0,score:0,timer:0,mechanicBonus:0,phase:'approach',completed:false,crashed:false});
m.totalRings=m.rings.length;s.telemetryHistory=[];dec(s);syncNext();
s.atc.message=`TWR: CLEARED RWY 27 · XWIND ${s.weather.crosswindKt}KT`;s.atc.timer=7;ev.emit('mission:started',{mission:def});
}
function updateMission(dt,td){
const m=s.mission,ac=s.aircraft,hm={stormBeaconRescue:()=>evaluateWildfireDropContainment(ac,dt),archipelagoCargoRun:()=>computeCargoPayloadDragAndCg(ac,s.loadout),crosswindIslandLanding:()=>sampleCrosswindShearGust(ac,s.elapsed,s.weather.crosswindKt),volcanoThermalSurvey:()=>measureCalderaThermalLift(ac),nightHarborApproach:()=>evaluateNightBingoDivertRisk(ac,s.weather)};
m.timer+=dt;if(s.atc.timer>0)s.atc.timer=M.max(0,s.atc.timer-dt);
m.mechanicBonus=hm[m.id]?.()?.bonus||0;
const ringInfo=trk(s,ev),papi=grd.evaluatePapiGlideslope(ac);
m.papiLamps=papi.lamps;m.glideslopeDeg=papi.angleDeg;syncNext();
if(td&&!m.completed&&!m.crashed){s.debrief=grd.gradeLandingOutcome(s,td);m.crashed=td.crashed;m.completed=!td.crashed;s.mode=s.cameraMode='debrief';ev.emit('mission:ended',s.debrief);}
return{ringInfo,papi};
}
return{bindModules,startSortie,updateMission};
}
