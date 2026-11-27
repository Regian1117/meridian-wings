export function loadFlightScenarioPreset(state,deps){
return runShotSetup(state,deps);
}
export const applyShotQuery=loadFlightScenarioPreset;
function runShotSetup(st,{missionDirector:dir,smokeVfx:smk,sparkVfx:spk}){
const q=new URLSearchParams(typeof window!='undefined'?window.location.search:''),shot=q.get('scenario')||q.get('shot');
st.seed=+q.get('seed')||1;if(!shot)return null;
const A=Object.assign,ac=st.aircraft,m=st.mission,atc=t=>{st.atc.message=t;st.atc.timer=10;};
const set=(id,md,cm,td,aid)=>{dir.startSortie(id);st.mode=md;st.cameraMode=cm;st.timeOfDay=td;if(aid)st.loadout.aircraftId=aid;};
const pg=n=>{m.waypointOnly=!1;m.activeRing=m.passedRings=n;for(let i=0;i<n;i++)if(m.rings[i])m.rings[i].passed=!0;};
const sr=(i,o)=>{m.rings[i]=A(m.rings[i]||{index:i},o);};
if(shot==='1'){
set('canyonRingTrial','flying','chase','golden');
A(ac,{x:482,y:38,z:102,yaw:1.1,pitch:-.04,roll:-.24,airspeed:58,throttle:.68,rpm:.78,propAngle:.65,flapsStage:1,flapsDeg:20,gearDown:!0,gearProgress:1,airframe:82,engineHealth:76,wingHealth:78,flapHealth:76,strutHealth:90,divertDecision:'pending',fuel:18,waterTankPct:72,peakG:1.1,aoaDeg:4.2,wingIcePct:0,controlAuthPct:84,stallSpeedKt:54,thermalFpm:320,shearKt:-11,crabDeg:6,flareDeg:2.4,estGrade:'A',estScore:94});
pg(6);A(m.rings[6],{x:350,y:25.5,z:30,radius:11.5,passed:!1});A(m.rings[7],{x:240,y:15,z:0,passed:!0});
A(st.weather,{distantStorm:!0,frontEtaSec:158,crosswindKt:14});atc('RWY 27 CLEAR 14KT · PAPI WWRR');smk.seedContrails(ac);
}else if(shot==='2'){
set('stormBeaconRescue','flying','cockpit','squall');
A(ac,{x:540,y:37.5,z:4,yaw:1.57,pitch:-.045,roll:0,airspeed:44,throttle:.64,rpm:.74,propAngle:.72,flapsStage:1,flapsDeg:15,gearDown:!0,gearProgress:1,fuel:ac.maxFuel*.14,engine1Out:!0,propFeathered:!0,divertDecision:'pending'});
A(st.weather,{squallIntensity:1,frontEtaSec:102,crosswindKt:18});
pg(5);sr(5,{x:405,y:24.5,z:0,radius:12.5,passed:!1});sr(6,{x:300,y:15,z:0,radius:14,passed:!0});
m.totalRings=Math.max(m.totalRings,7);atc('Heron-4, STORM FINAL RWY 27, ENG-1 OUT');
}else if(shot==='3'){
set('stormBeaconRescue','hangar','chase','golden','albatross');
A(ac,{airframe:82,engineHealth:76,wingHealth:78,flapHealth:76,strutHealth:90,fuel:18,stallSpeedKt:54});
A(st.logbook,{credits:4250,stars:14,maxStars:18});
}else if(shot==='4'){
set('crosswindIslandLanding','debrief','debrief','golden','heron');
A(ac,{x:225,y:16.4,z:1.2,yaw:Math.PI/2,pitch:.028,roll:0,airspeed:26,onGround:!0,onRunway:!0,gearDown:!0,gearProgress:1,airframe:94,strutHealth:90,fuel:52});
m.waypointOnly=!0;m.passedRings=m.rings.length;m.rings.map(r=>{r.passed=!0;});
st.telemetryHistory=[[0,430,410],[8,265,245],[16,92,88],[20,54,54]].map(([t,altFt,idealAltFt])=>({t,altFt,idealAltFt}));
st.debrief={grade:'A+',cause:'ON-CENTER TOUCHDOWN (-145 FPM · 0.4M OFFSET)',touchdownFpm:-145,flareDeg:2.4,alignOffsetM:.4,airframeDelta:-6,fuelLeftPct:52,score:3756};
A(st.logbook,{credits:4250,stars:14});
smk.spawnTireSmoke(238,14.3,1.2,8);smk.seedWearSmoke(ac);spk.emitSparks(228,14.6,1.8,14);
}
return shot;
}
