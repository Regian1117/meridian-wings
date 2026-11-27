import{clamp,damp}from '../core/mathUtils.js';

const FLAPS=[0,15,30];

export function stepFlapsGearDrag(ac,dt,ev){
ac.flapsDeg=damp(ac.flapsDeg,FLAPS[ac.flapsStage]??0,4.2,dt);
const tg=ac.gearDown?1:0,M=Math;
ac.gearProgress=damp(ac.gearProgress,tg,3.6,dt);
const ias=ac.airspeed*1.94384,gearMoving=M.abs(ac.gearProgress-tg)>.03;
const over=ac.flapsStage===2&&ias>118,fFrac=clamp(ac.flapsDeg/30,0,1);
const flapLiftCoeff=fFrac*.48,gearDragCoeff=ac.gearProgress*.018;
const gearBuffet=gearMoving?clamp(ias/120,0,1)*.18:0;
ac.hydPsi=M.round(clamp((gearMoving?2350:2850)-(over?220:0),1800,3000));
if(over){
ac.wingHealth=M.max(25,ac.wingHealth-2.2*dt);
if(M.random()<.05)ev.emit('caution:overspeed',{iasKnots:ias});
}
return{
flapOverspeed:over,
gearMoving,
flapLiftCoeff,
gearDragCoeff,
gearBuffet,
};
}

export function cycleFlaps(ac,ev){
ac.flapsStage=(ac.flapsStage+1)%FLAPS.length;
ev.emit('aircraft:flaps',{stage:ac.flapsStage,deg:FLAPS[ac.flapsStage]});
}

export function toggleGear(ac,ev){
if(ac.onGround)return;
ac.gearDown=!ac.gearDown;
ev.emit('aircraft:gear',{gearDown:ac.gearDown});
}
