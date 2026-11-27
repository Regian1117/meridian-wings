export const ARCHIPELAGO_CARGO_RUN={
id:'archipelagoCargoRun',
code:'SORTIE 03',
title:'Meridian Heavy Cargo',
timeOfDay:'golden',
crosswindKt:8,
squallIntensity:0,
fuelStart:54,
heavyPayloadBonus:1.28,
brief:'Heavy freight haul and short-field stop.',
spawn:{x:1180,y:168,z:-260,yaw:1.28,pitch:-.01,roll:.04,airspeed:52},
rings:[
[1020,148,-210,23,'NORTH SHOAL'],
[860,126,-145,22,'CHANNEL GATE'],
[720,98,-72,21,'FREIGHT CORRIDOR'],
[580,68,-16,20,'SHORT FINAL'],
[460,40,0,18,'PAPI CHECK'],
[365,25,0,16,'RWY 27 TOUCHDOWN'],
].map(([x,y,z,radius,label])=>({x,y,z,radius,label})),
};
export function buildCargoRunRings(){
const rs=ARCHIPELAGO_CARGO_RUN.rings;
return rs.map((r,index)=>({...r,index,passed:false,missed:false,isFinal:index===rs.length-1}));
}
export function computeCargoPayloadDragAndCg(ac,ld){
const kg=Math.round((1-Math.min(.9,Math.max(.2,ld?.fuelRatio??.62)))*420),climbFactor=+(1-kg/1800).toFixed(2);
const brakeInertia=+(1+kg/1400).toFixed(2);
ac.cargoCgShift=+(kg/420*.04).toFixed(3);
return{climbFactor,brakeInertia,bonus:Math.round(kg*.65)};
}
