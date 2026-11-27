export const STORM_BEACON_RESCUE={
id:'stormBeaconRescue',
code:'SORTIE 06',
title:'Squall Line Rescue',
timeOfDay:'squall',
crosswindKt:15,
squallIntensity:1,
fuelStart:56,
brief:'Twilight squall beacons and emergency recovery.',
spawn:{x:1050,y:148,z:-310,yaw:1.05,pitch:-.02,roll:-.08,airspeed:57},
rings:[
[890,132,-245,22,'SQUALL WALL'],
[740,112,-170,22,'BUOY BEACON'],
[640,88,-78,21,'HARBOR APPROACH'],
[540,58,-18,19,'INSTRUMENT FINAL'],
[440,38,0,18,'PAPI BREAKOUT'],
[365,25,0,16,'RWY 27 RECOVERY'],
].map(([x,y,z,radius,label])=>({x,y,z,radius,label})),
};
export function buildStormRescueRings(){
const rs=STORM_BEACON_RESCUE.rings;
return rs.map((r,index)=>({...r,index,passed:false,missed:false,isFinal:index===rs.length-1}));
}
export function evaluateWildfireDropContainment(ac,dt){
const inZone=Math.hypot(ac.x-445,ac.z-45)<115&&ac.y>=20&&ac.y<=70;
const gain=inZone&&(ac.waterTankPct||0)>0?Math.min(100,18*dt):0;
ac.fireContainmentPct=Math.min(100,(ac.fireContainmentPct||0)+gain);
return{inZone,containmentPct:Math.round(ac.fireContainmentPct),bonus:Math.round(ac.fireContainmentPct*4)};
}
