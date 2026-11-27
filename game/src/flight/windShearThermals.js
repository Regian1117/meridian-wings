import{clamp}from '../core/mathUtils.js';
const M=Math,S=M.sin;
export function stepWindShearThermals(ac,w,t,dt){
w.gustPhase+=dt*1.4;
const b=w.crosswindKt||8,sq=w.squallIntensity>0?1.45:1;
const gk=S(w.gustPhase)*3.5+M.cos(w.gustPhase*2.3)*1.8,tk=(b+gk)*sq;
const shearBand=clamp((ac.y-18)/180,0,1);
const sh=clamp(ac.y/220,.35,1.3),gustFrontSec=M.max(0,R_eta(w,dt));
w.windX=S(w.gustPhase*.5)*1.4*sq;w.windZ=tk/1.94384*sh;
w.windShear=M.abs(gk)*(sq>1?1.35:1)*shearBand;
const dx=ac.x+980,dz=ac.z+420,d2=dx*dx+dz*dz;
if(d2<67600&&ac.y>60&&ac.y<520){
const rad=1-M.sqrt(d2)/260;
w.thermalLift=5.4*rad*(.8+.2*S(t*1.9));
}else w.thermalLift=0;
return{
windX:w.windX,windZ:w.windZ,thermalLift:w.thermalLift,
totalCrossKt:M.round(tk),shearBand:+shearBand.toFixed(2),gustFrontSec,
};
}
function R_eta(w,dt){
const v=w.frontEtaSec??120;
return M.round(M.max(0,v-dt*.25));
}
