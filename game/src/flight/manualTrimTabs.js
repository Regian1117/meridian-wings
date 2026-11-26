import{clamp,damp}from '../core/mathUtils.js';

export function stepManualTrimTabs(ac,c,auth,dt){
const act=c.mouseYokeActive;
const p=act?clamp(c.pitch + c.mousePitch,-1,1):c.pitch;
const r=act?clamp(c.roll + c.mouseRoll,-1,1):c.roll;
if(c.trimDelta){
ac.trimPitch=clamp((ac.trimPitch||0)+ c.trimDelta * .09 * dt,-.22,.22);
}
const tp=ac.trimPitch||0;
const tpr=-p * .48 * auth +(tp - ac.pitch * .36);
ac.pitchRate=damp(ac.pitchRate,tpr,5.4,dt);
ac.pitch=clamp(ac.pitch + ac.pitchRate * dt,-.42,.42);
if(Math.abs(r)<.04&&!ac.stalling&&Math.abs(ac.roll)<.85){
ac.roll=damp(ac.roll,0,2.2,dt);
}
if(Math.abs(p)<.04&&!ac.stalling&&!ac.onGround){
ac.pitch=damp(ac.pitch,tp,2,dt);
}
if(ac.onGround&&ac.airspeed<22){
ac.pitch=damp(ac.pitch,.015,4,dt);
}
if(ac.engine1Out&&!ac.onGround){
const yt=((ac.yawTrimDeg||0)* Math.PI)/ 180;
ac.yaw +=yt * .06 * dt;
}
const trimDeg=Number(((tp * 180)/ Math.PI).toFixed(1));
return{
pitchInput:p,
rollInput:r,
trimDeg,
yawTrimDeg:ac.yawTrimDeg||0,
onGround:ac.onGround,
};
}