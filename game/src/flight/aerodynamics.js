import{clamp,DEG_TO_RAD,RAD_TO_DEG}from '../core/mathUtils.js';

export function computeCoupledAeroAndGroundEffect(ac,w,dt,liftMult=1){
const M=Math,S=M.sin,C=M.cos,H=M.hypot,X=M.max,A=M.abs,R=M.round;
const sy=S(ac.yaw),cy=C(ac.yaw),sp=S(ac.pitch),cp=C(ac.pitch),sb=S(ac.roll),cb=C(ac.roll);
const fX=-sy*cp,fY=sp,fZ=-cy*cp,rX=ac.vx-w.windX,rY=ac.vy,rZ=ac.vz-w.windZ,spd=H(rX,rY,rZ);
ac.airspeed=spd;
const rho=clamp(1.225*M.exp(-X(0,ac.y)/8500),.45,1.225),q=.5*rho*spd*spd*17.4;
ac.aoaDeg=clamp((ac.pitch-M.atan2(rY,X(.5,H(rX,rZ))))*RAD_TO_DEG,-25,35);
const ge=!ac.onGround&&ac.y<22?1+clamp((22-ac.y)/14,0,1)*.14:1,ice=clamp((ac.wingIcePct||0)/100,0,1);
let cl=((ac.aoaDeg+2.2)*.095+ac.flapsDeg/30*.48)*liftMult*ge*(1-ice*.18);
const lim=19+ac.flapsDeg/30*2.5;
if(A(ac.aoaDeg)>lim)cl*=X(.28,1-(A(ac.aoaDeg)-lim)*.075);
cl=clamp(cl,-1.1,1.95);
const cd=.032+ice*.032+ac.flapsDeg/30*.042+ac.gearProgress*.018+cl*cl/(M.PI*7.8*.82);
const lM=q*cl,dM=q*cd,wt=ac.massKg*9.81,s=X(1,spd);
ac.gLoad=clamp(lM/X(1,wt),-2.5,6.5);ac.peakG=X(ac.peakG||1,A(ac.gLoad));
const uX=sb*cy-cb*sp*sy,uY=cb*cp,uZ=-sb*sy-cb*sp*cy;
const authority=clamp(spd/32,.15,1.25)*(.45+.55*ac.wingHealth/100)*(1-ice*.14);
ac.controlAuthPct=R(clamp(authority/1.15,.25,1)*100);
ac.stallSpeedKt=R(52+X(0,(ac.massKg-1750)*.018)+(ac.wingIcePct||0)*.35);
return{
forwardX:fX,forwardY:fY,forwardZ:fZ,
forceX:uX*lM-rX/s*dM,forceY:uY*lM+w.thermalLift*ac.massKg-rY/s*dM-wt,forceZ:uZ*lM-rZ/s*dM,
authority,dt,radCheck:DEG_TO_RAD,
};
}
export{computeCoupledAeroAndGroundEffect as computeAerodynamics};
