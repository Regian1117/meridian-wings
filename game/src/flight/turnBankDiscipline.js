import{clamp,damp,RAD_TO_DEG as R2D}from '../core/mathUtils.js';

export function stepTurnBankDiscipline(ac,c,auth,dt){
const M=Math,tr=c.roll*.78*auth-ac.roll*.52;
ac.rollRate=damp(ac.rollRate,tr,5.2,dt);
ac.roll=clamp(ac.roll+ac.rollRate*dt,-.82,.82);
const lf=clamp(1/M.max(.28,M.cos(ac.roll)),1,3.6);
ac.loadFactor=lf;
const adv=-c.roll*.09*clamp(1-ac.airspeed/90,.1,1);
const by=-M.sin(ac.roll)*.58*clamp(ac.airspeed/45,.3,1.15);
const ry=-c.yaw*.44*auth;
ac.yawRate=damp(ac.yawRate,by+ry+adv,4.6,dt);
ac.yaw+=ac.yawRate*dt;
ac.slipBall=damp(ac.slipBall,clamp(c.yaw*.7-M.sin(ac.roll)*.11+adv*.4,-1,1),7.5,dt);
const bankDeg=ac.roll*R2D;
return{
coordinated:M.abs(ac.slipBall)<.35,
bankDeg,
overbanked:M.abs(bankDeg)>48,
loadFactor:lf,
stallBankFactor:M.sqrt(lf),
rollRateDeg:ac.rollRate*R2D,
turnRadiusM:M.round(ac.airspeed/M.max(.02,M.abs(ac.yawRate))),
yawDegPerSec:ac.yawRate*R2D,
};
}
