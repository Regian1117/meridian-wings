import{clamp as cl}from '../core/mathUtils.js';
const M=Math,af=a=>M.round(cl(a.strutHealth*.38+a.wingHealth*.38+a.engineHealth*.24,0,100));
export function evaluateAirframeDamage(ac,ld,dt,ev){
const res=ld.refitId=='struts'?.65:1;
if(ac.gLoad>4.2||ac.gLoad<-1.8){
const ex=ac.gLoad>4.2?ac.gLoad-4.2:-1.8-ac.gLoad,dmg=ex*7.5*dt*res;
ac.wingHealth=cl(ac.wingHealth-dmg,10,100);if(dmg>.15)ev.emit('damage:gload',{gLoad:ac.gLoad});
}
return ac.airframe=af(ac);
}
export function applyTouchdownImpactDamage(ac,fpm,gd,ld){
const res=ld.refitId=='struts'?.62:1,loss=!gd?45:fpm<-320?M.round(cl((M.abs(fpm)-320)/22*res,4,65)):0;
ac.strutHealth=cl(ac.strutHealth-loss,0,100);ac.airframe=af(ac);return loss;
}
export function getSubsystemModifiers(ac){
const eng=ac.engineHealth??100,wng=ac.wingHealth??100,str=ac.strutHealth??100;
return{thrustMult:eng>=95?1:cl(.42+.58*(eng/100),.55,1),rollBias:wng>=95?0:cl((100-wng)*.0022,0,.09),brakeMult:str>=95?1:cl(str/100,.5,1)};
}
