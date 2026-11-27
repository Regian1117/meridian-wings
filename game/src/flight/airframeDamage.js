import{clamp}from '../core/mathUtils.js';
const M=Math,af=a=>M.round(clamp(a.strutHealth*.38+a.wingHealth*.38+a.engineHealth*.24,0,100));
export function evaluateAirframeDamage(ac,ld,dt,ev){
const res=ld.refitId==='struts'?.65:1;
if(ac.gLoad>4.2||ac.gLoad<-1.8){
const ex=ac.gLoad>4.2?ac.gLoad-4.2:-1.8-ac.gLoad,dmg=ex*7.5*dt*res;
ac.wingHealth=clamp(ac.wingHealth-dmg,10,100);
if(dmg>.15)ev.emit('damage:gload',{gLoad:ac.gLoad});
}
ac.airframe=af(ac);
return ac.airframe;
}
export function applyTouchdownImpactDamage(ac,fpm,gd,ld){
const res=ld.refitId==='struts'?.62:1;
let loss=0;
if(!gd)loss=45;
else if(fpm<-320)loss=M.round(clamp((M.abs(fpm)-320)/22*res,4,65));
ac.strutHealth=clamp(ac.strutHealth-loss,0,100);
ac.airframe=af(ac);
return loss;
}
export function getSubsystemModifiers(ac){
const eng=ac.engineHealth??100,wng=ac.wingHealth??100,str=ac.strutHealth??100;
return{
thrustMult:eng>=95?1:clamp(.42+.58*(eng/100),.55,1),
rollBias:wng>=95?0:clamp((100-wng)*.0022,0,.09),
brakeMult:str>=95?1:clamp(str/100,.5,1),
};
}
