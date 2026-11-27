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
const r=CROSSWIND_ISLAND_LANDING.rings;
return r.map((g,i)=>({...g,index:i,passed:!1,missed:!1,isFinal:i==r.length-1}));
}
export function sampleCrosswindShearGust(ac,t,b=16){
const M=Math,g=M.round(b+M.sin(t*1.1)*4.5);ac.shearKt=M.round(M.cos(t*.85)*g*.35);
return{gustKt:g,crabMarginDeg:M.max(0,+(M.abs(ac.crabDeg||0)-g*.35).toFixed(1)),bonus:M.round(M.max(0,220-M.abs(ac.z)*8))};
}
