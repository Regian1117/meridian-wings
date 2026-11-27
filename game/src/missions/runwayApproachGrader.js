import{clamp,RAD_TO_DEG}from '../core/mathUtils.js';
const M=Math,R=M.round;
export function evaluatePapiGlideslope(ac){
const ang=M.atan2(M.max(0,ac.y-14.5),M.max(12,ac.x-160))*RAD_TO_DEG;
return{
angleDeg:+ang.toFixed(1),
lamps:[3,3.6,4.4,5].map(t=>ang>=t?'W':'R'),
status:ang>4.6?'HIGH':ang<3.4?'LOW':'ON GLIDE',
};
}
export function gradeLandingOutcome(st,out){
const{mission:m,aircraft:ac}=st,fPct=R(clamp(ac.fuel/ac.maxFuel*100,0,100));
const mk=(grade,score)=>({
grade,cause:out.cause,score,
touchdownFpm:out.touchdownFpm,flareDeg:out.flareDeg,
alignOffsetM:out.alignOffsetM,airframeDelta:-out.strutLoss,fuelLeftPct:fPct,
});
if(out.crashed)return mk('CRASH',R(m.passedRings*140));
const fpm=M.abs(out.touchdownFpm),rR=m.totalRings>0?m.passedRings/m.totalRings:1;
const land=R(clamp(1600-M.max(0,fpm-180)*.45-out.alignOffsetM*18,300,1600));
const sc=R((m.score+land)*(.65+.35*rR));
const g=sc>=2700&&fpm<260&&out.alignOffsetM<4?'S':sc>=2050&&fpm<420?'A':sc>=1350?'B':'C';
return mk(g,sc);
}
