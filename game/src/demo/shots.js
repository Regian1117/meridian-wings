export function applyShotQuery(state,deps){
return runShotSetup(state,deps);
}
function runShotSetup(st,{missionDirector:dir,smokeVfx:smk,sparkVfx:spk}){
const q=new URLSearchParams(typeof window!=='undefined'?window.location.search:''),shot=q.get('shot');
st.seed=Number(q.get('seed'))||1;
if(!shot)return null;
const ac=st.aircraft,m=st.mission;
if(shot==='1'){
dir.startSortie('canyonRingTrial');st.mode='flying';st.cameraMode='chase';st.timeOfDay='golden';
Object.assign(ac,{x:482,y:38,z:102,yaw:1.10,pitch:-.04,roll:-.24,airspeed:58,throttle:.68,rpm:.78,propAngle:.65,flapsStage:1,flapsDeg:20,gearDown:true,gearProgress:1,airframe:94,fuel:48,peakG:1.1,wingIcePct:0,controlAuthPct:84,stallSpeedKt:54,thermalFpm:320,shearKt:-11,crabDeg:6,flareDeg:2.4,estGrade:'A',estScore:94});
m.waypointOnly=false;m.activeRing=m.passedRings=6;
for(let i=0;i<6;i++)m.rings[i].passed=true;
Object.assign(m.rings[6],{x:355,y:25.5,z:2,radius:11,passed:false});
Object.assign(m.rings[7],{x:240,y:15,z:0,passed:true});st.weather.frontEtaSec=158;
st.weather.crosswindKt=12;st.atc.message='Heron-4, RWY 27 clear, 12kt';st.atc.timer=10;smk.seedContrails(ac);
}else if(shot==='2'){
dir.startSortie('nightHarborApproach');st.mode='flying';st.cameraMode='cockpit';st.timeOfDay='twilight';
Object.assign(ac,{x:540,y:37.5,z:4,yaw:1.57,pitch:-.045,roll:0,airspeed:44,throttle:.64,rpm:.74,propAngle:.72,flapsStage:1,flapsDeg:15,gearDown:true,gearProgress:1,fuel:ac.maxFuel*.14,divertDecision:'pending'});
m.waypointOnly=true;m.activeRing=m.passedRings=2;for(let i=0;i<2;i++)m.rings[i].passed=true;
st.weather.frontEtaSec=102;st.weather.crosswindKt=18;
st.atc.message='Heron-4, BINGO 4 MIN, squall closing RWY 27';st.atc.timer=10;
}else if(shot==='3'){
dir.startSortie('stormBeaconRescue');st.mode='flying';st.cameraMode='chase';st.timeOfDay='squall';st.loadout.aircraftId='albatross';
Object.assign(ac,{x:275,y:56,z:235,yaw:-.58,pitch:-.05,roll:.26,airspeed:54,throttle:.76,rpm:.82,propAngle:.52,flapsStage:1,flapsDeg:15,gearDown:true,gearProgress:1,airframe:86,engine1Out:true,propFeathered:true,yawTrimDeg:14,waterTankPct:80,peakG:1.3});
st.weather.squallIntensity=1;st.weather.crosswindKt=18;st.weather.frontEtaSec=72;
m.waypointOnly=false;m.activeRing=m.passedRings=2;
[0,1,4,5].forEach((i)=>{if(m.rings[i])m.rings[i].passed=true;});
Object.assign(m.rings[2],{x:395,y:54,z:75,radius:16,passed:false});
Object.assign(m.rings[3],{x:505,y:52,z:-65,radius:16,passed:false});
st.atc.message='Albatross-8, ENG-1 feathered, ridge fire drop';st.atc.timer=10;smk.seedContrails(ac);smk.seedWearSmoke(ac);
}else if(shot==='4'){
dir.startSortie('crosswindIslandLanding');st.mode='debrief';st.cameraMode='debrief';st.timeOfDay='golden';st.loadout.aircraftId='heron';
Object.assign(ac,{x:225,y:16.4,z:1.2,yaw:Math.PI/2,pitch:.028,roll:0,airspeed:26,onGround:true,onRunway:true,gearDown:true,gearProgress:1,airframe:94,strutHealth:90,fuel:18});
m.waypointOnly=true;m.passedRings=m.rings.length;m.rings.forEach((r)=>{r.passed=true;});
st.telemetryHistory=[{t:0,altFt:430,idealAltFt:410},{t:8,altFt:265,idealAltFt:245},{t:16,altFt:92,idealAltFt:88},{t:20,altFt:54,idealAltFt:54}];
st.debrief={grade:'A',cause:'ON-CENTER TOUCHDOWN (-145 FPM · 0.4M OFFSET)',touchdownFpm:-145,flareDeg:2.4,alignOffsetM:.4,airframeDelta:-6,fuelLeftPct:18,score:94};
smk.spawnTireSmoke(238,14.3,1.2,8);smk.seedWearSmoke(ac);spk.emitSparks(228,14.6,1.8,14);
}
return shot;
}