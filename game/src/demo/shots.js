export function loadFlightScenarioPreset(state,deps){
return runShotSetup(state,deps);
}
export const applyShotQuery=loadFlightScenarioPreset;
function runShotSetup(st,{missionDirector:dir,smokeVfx:smk,sparkVfx:spk}){
const q=new URLSearchParams(typeof window!=='undefined'?window.location.search:''),shot=q.get('scenario')||q.get('shot');
st.seed=+q.get('seed')||1;if(!shot)return null;
const A=Object.assign,ac=st.aircraft,m=st.mission,atc=t=>{st.atc.message=t;st.atc.timer=10;};
const set=(id,md,cm,td,aid)=>{dir.startSortie(id);st.mode=md;st.cameraMode=cm;st.timeOfDay=td;if(aid)st.loadout.aircraftId=aid;};
const pass=ls=>ls.forEach(i=>{if(m.rings[i])m.rings[i].passed=true;});
if(shot==='1'){
set('canyonRingTrial','flying','chase','golden');
A(ac,{x:482,y:38,z:102,yaw:1.10,pitch:-.04,roll:-.24,airspeed:58,throttle:.68,rpm:.78,propAngle:.65,flapsStage:1,flapsDeg:20,gearDown:true,gearProgress:1,airframe:82,engineHealth:76,wingHealth:78,strutHealth:90,divertDecision:'pending',fuel:48,peakG:1.1,wingIcePct:0,controlAuthPct:84,stallSpeedKt:54,thermalFpm:320,shearKt:-11,crabDeg:6,flareDeg:2.4,estGrade:'A',estScore:94});
m.waypointOnly=false;m.activeRing=m.passedRings=6;pass([0,1,2,3,4,5]);
A(m.rings[6],{x:350,y:25.5,z:30,radius:11.5,passed:false});A(m.rings[7],{x:240,y:15,z:0,passed:true});
st.weather.frontEtaSec=158;st.weather.crosswindKt=12;atc('RWY 27 CLEAR 14KT · PAPI WWRR');smk.seedContrails(ac);
}else if(shot==='2'){
set('stormBeaconRescue','flying','cockpit','squall');
A(ac,{x:540,y:37.5,z:4,yaw:1.57,pitch:-.045,roll:0,airspeed:44,throttle:.64,rpm:.74,propAngle:.72,flapsStage:1,flapsDeg:15,gearDown:true,gearProgress:1,fuel:ac.maxFuel*.14,engine1Out:true,propFeathered:true,divertDecision:'pending'});
A(st.weather,{squallIntensity:1,frontEtaSec:102,crosswindKt:18});
m.waypointOnly=false;m.activeRing=m.passedRings=5;pass([0,1,2,3,4]);
m.rings[5]=A(m.rings[5]||{index:5},{x:405,y:24.5,z:0,radius:12.5,passed:false});
m.rings[6]=A(m.rings[6]||{index:6},{x:300,y:15,z:0,radius:14,passed:true});
m.totalRings=Math.max(m.totalRings,7);atc('Heron-4, STORM FINAL RWY 27, ENG-1 OUT');
}else if(shot==='3'){
set('canyonRingTrial','hangar','hangar','golden','heron');
}else if(shot==='4'){
set('crosswindIslandLanding','debrief','debrief','golden','heron');
A(ac,{x:225,y:16.4,z:1.2,yaw:Math.PI/2,pitch:.028,roll:0,airspeed:26,onGround:true,onRunway:true,gearDown:true,gearProgress:1,airframe:94,strutHealth:90,fuel:52});
m.waypointOnly=true;m.passedRings=m.rings.length;m.rings.forEach(r=>{r.passed=true;});
st.telemetryHistory=[{t:0,altFt:430,idealAltFt:410},{t:8,altFt:265,idealAltFt:245},{t:16,altFt:92,idealAltFt:88},{t:20,altFt:54,idealAltFt:54}];
st.debrief={grade:'A',cause:'ON-CENTER TOUCHDOWN (-145 FPM · 0.4M OFFSET)',touchdownFpm:-145,flareDeg:2.4,alignOffsetM:.4,airframeDelta:-6,fuelLeftPct:52,score:3696};
smk.spawnTireSmoke(238,14.3,1.2,8);smk.seedWearSmoke(ac);spk.emitSparks(228,14.6,1.8,14);
}
return shot;
}
