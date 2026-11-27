export const CROSSWIND_ISLAND_LANDING={
id:'crosswindIslandLanding',
code:'SORTIE 04',
title:'Beacon Shoal Crosswind',
timeOfDay:'golden',
crosswindKt:16,
squallIntensity:0,
fuelStart:62,
brief:'16 kt crosswind crab onto PAPI slope.',
spawn:{x:1120,y:146,z:255,yaw:1.38,pitch:-.02,roll:-.08,airspeed:56},
rings:[
[940,124,230,22,'LIGHTHOUSE BEAM'],
[760,102,175,21,'SHOAL STRAIT'],
[640,82,95,20,'CRAB INTERCEPT'],
[540,56,24,19,'CROSSWIND FINAL'],
[445,38,0,18,'PAPI 2W/2R'],
[365,25,0,16,'RWY 27 CENTER'],
].map(([x,y,z,radius,label])=>({x,y,z,radius,label})),
};
export function buildCrosswindRings(){
const rs=CROSSWIND_ISLAND_LANDING.rings;
return rs.map((r,index)=>({...r,index,passed:false,missed:false,isFinal:index===rs.length-1}));
}
export function sampleCrosswindShearGust(ac,t,baseKt=16){
const gustKt=Math.round(baseKt+Math.sin(t*1.1)*4.5);
ac.shearKt=Math.round(Math.cos(t*.85)*gustKt*.35);
const crabMarginDeg=Math.max(0,+(Math.abs(ac.crabDeg||0)-gustKt*.35).toFixed(1));
return{gustKt,crabMarginDeg,bonus:Math.round(Math.max(0,220-Math.abs(ac.z)*8))};
}
