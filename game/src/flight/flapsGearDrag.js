import{clamp as cl,damp}from '../core/mathUtils.js';
const FL=[0,15,30],M=Math;
export function stepFlapsGearDrag(ac,dt,ev){
ac.flapsDeg=damp(ac.flapsDeg,FL[ac.flapsStage]??0,4.2,dt);
const tg=ac.gearDown?1:0;ac.gearProgress=damp(ac.gearProgress,tg,3.6,dt);
const ias=ac.airspeed*1.94384,gm=M.abs(ac.gearProgress-tg)>.03,ov=ac.flapsStage==2&&ias>118;
ac.hydPsi=M.round(cl((gm?2350:2850)-(ov?220:0),1800,3000));
if(ov){ac.wingHealth=M.max(25,ac.wingHealth-2.2*dt);if(M.random()<.05)ev.emit('caution:overspeed',{iasKnots:ias});}
return{flapOverspeed:ov,gearMoving:gm,flapLiftCoeff:cl(ac.flapsDeg/30,0,1)*.48,gearDragCoeff:ac.gearProgress*.018,gearBuffet:gm?cl(ias/120,0,1)*.18:0};
}
export function cycleFlaps(ac,ev){ac.flapsStage=(ac.flapsStage+1)%FL.length;ev.emit('aircraft:flaps',{stage:ac.flapsStage,deg:FL[ac.flapsStage]});}
export function toggleGear(ac,ev){if(ac.onGround)return;ac.gearDown=!ac.gearDown;ev.emit('aircraft:gear',{gearDown:ac.gearDown});}
