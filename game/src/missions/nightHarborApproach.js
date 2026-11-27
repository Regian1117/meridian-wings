export const NIGHT_HARBOR_APPROACH={
id:'nightHarborApproach',
code:'SORTIE 02',
title:'Port Meridian Night Lights',
timeOfDay:'twilight',
parSec:210,
weatherNote:'Luminous dusk harbor approach with crosswind gusts',
crosswindKt:11,
squallIntensity:0,
fuelStart:64,
brief:'Blue-hour bridge and harbor city approach.',
spawn:{x:880,y:156,z:-430,yaw:.72,pitch:-.02,roll:-.1,airspeed:55},
rings:[
[740,136,-365,22,'HARBOR ENTRY'],
[640,104,-275,21,'BRIDGE APPROACH'],
[495,58,-188,21,'SKYLINE TURN'],
[410,46,-120,20,'BAY BASE LEG'],
[540,46,-36,19,'LOCALIZER JOIN'],
[470,36,0,18,'PAPI GLIDE'],
[370,24,0,16,'RWY 27 FLARE'],
].map(([x,y,z,radius,label])=>({x,y,z,radius,label})),
};
export function buildNightHarborRings(){
const rs=NIGHT_HARBOR_APPROACH.rings;
return rs.map((r,index)=>({...r,index,passed:false,missed:false,isFinal:index===rs.length-1}));
}
export function evaluateNightBingoDivertRisk(ac,wt){
const resMin=+(ac.fuel/Math.max(1,ac.maxFuel)*29).toFixed(1),etaMin=+((wt?.frontEtaSec??120)/60).toFixed(1);
const risk=resMin<etaMin?'HIGH':resMin<etaMin+2?'MED':'LOW';
return{resMin,etaMin,risk,bonus:risk==='LOW'?180:90};
}
