import{clamp,DEG_TO_RAD,RAD_TO_DEG}from '../core/mathUtils.js';

export function computeCoupledAeroAndGroundEffect(ac,w,dt,liftMult=1){
const fX=-Math.sin(ac.yaw)*Math.cos(ac.pitch),fY=Math.sin(ac.pitch),fZ=-Math.cos(ac.yaw)*Math.cos(ac.pitch);
const rX=ac.vx-w.windX,rY=ac.vy,rZ=ac.vz-w.windZ,spd=Math.hypot(rX,rY,rZ);
ac.airspeed=spd;
const rho=clamp(1.225*Math.exp(-Math.max(0,ac.y)/8500),.45,1.225),q=.5*rho*spd*spd*17.4;
ac.aoaDeg=clamp((ac.pitch-Math.atan2(rY,Math.max(.5,Math.hypot(rX,rZ))))*RAD_TO_DEG,-25,35);
const ge=!ac.onGround&&ac.y<22?1+clamp((22-ac.y)/14,0,1)*.14:1,ice=clamp((ac.wingIcePct||0)/100,0,1);
let cl=((ac.aoaDeg+2.2)*.095+(ac.flapsDeg/30)*.48)*liftMult*ge*(1-ice*.18);
const lim=19+(ac.flapsDeg/30)*2.5;
if(Math.abs(ac.aoaDeg)>lim)cl*=Math.max(.28,1-(Math.abs(ac.aoaDeg)-lim)*.075);
cl=clamp(cl,-1.1,1.95);
const cd=.032+ice*.032+(ac.flapsDeg/30)*.042+ac.gearProgress*.018+(cl*cl)/(Math.PI*7.8*.82);
const lM=q*cl,dM=q*cd,wt=ac.massKg*9.81,s=Math.max(1,spd),b=ac.roll;
ac.gLoad=clamp(lM/Math.max(1,wt),-2.5,6.5);
ac.peakG=Math.max(ac.peakG||1,Math.abs(ac.gLoad));
const uX=Math.sin(b)*Math.cos(ac.yaw)-Math.cos(b)*Math.sin(ac.pitch)*Math.sin(ac.yaw);
const uY=Math.cos(b)*Math.cos(ac.pitch);
const uZ=-Math.sin(b)*Math.sin(ac.yaw)-Math.cos(b)*Math.sin(ac.pitch)*Math.cos(ac.yaw);
const authority=clamp(spd/32,.15,1.25)*(.45+.55*(ac.wingHealth/100))*(1-ice*.14);
ac.controlAuthPct=Math.round(clamp(authority/1.15,.25,1)*100);
ac.stallSpeedKt=Math.round(52+Math.max(0,(ac.massKg-1750)*.018)+(ac.wingIcePct||0)*.35);
return{
forwardX:fX,forwardY:fY,forwardZ:fZ,
forceX:uX*lM-(rX/s)*dM,
forceY:uY*lM+w.thermalLift*ac.massKg-(rY/s)*dM-wt,
forceZ:uZ*lM-(rZ/s)*dM,
authority,dt,radCheck:DEG_TO_RAD,
};
}
export{computeCoupledAeroAndGroundEffect as computeAerodynamics};
