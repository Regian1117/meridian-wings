import{clamp,RAD_TO_DEG,MPS_TO_FPM}from '../core/mathUtils.js';
import{applyTouchdownImpactDamage}from './airframeDamage.js';
const M=Math,R=M.round,A=M.abs;
export function checkTouchdownOrCrash(st,gY,onRwy,ev){
const ac=st.aircraft,off=ac.gearProgress>.6?2.15:1.05;
if(ac.y-off-gY>.12){ac.onGround=ac.onRunway=false;return null;}
ac.y=gY+off;
const fpm=R(ac.vy*MPS_TO_FPM),fl=+(ac.pitch*RAD_TO_DEG).toFixed(1),al=+A(ac.z).toFixed(1);
const wat=gY<=.25,bnk=A(ac.roll)>.55,hard=fpm<-950||!ac.gearDown&&!onRwy||wat||bnk;
if(!ac.onGround&&ac.vy<=.2){
ac.onGround=true;ac.onRunway=onRwy;
const loss=applyTouchdownImpactDamage(ac,fpm,ac.gearDown&&onRwy,st.loadout);
if(onRwy&&!hard&&ac.gearDown){
const o={crashed:false,cause:loss>0?`HARD STRUT TOUCHDOWN (${fpm} FPM)`:'RUNWAY 27 CLEAN TOUCHDOWN',touchdownFpm:fpm,flareDeg:fl,alignOffsetM:al,strutLoss:loss};
ev.emit('flight:touchdown',o);return o;
}
const why=wat?'WATER DITCHING IMPACT':!ac.gearDown?'GEAR-UP BELLY IMPACT':bnk?'WINGTIP STRIKE ON IMPACT':!onRwy?'OFF-RUNWAY TERRAIN IMPACT':`EXCESSIVE SINK RATE (${fpm} FPM)`;
const cr={crashed:true,cause:why,touchdownFpm:fpm,flareDeg:fl,alignOffsetM:al,strutLoss:M.max(loss,38)};
ev.emit('flight:crash',cr);return cr;
}
ac.onGround=true;ac.onRunway=onRwy;
ac.vy=M.max(0,ac.vy);ac.roll*=.84;ac.pitch=clamp(ac.pitch,-.02,.16);
const f=ac.brakes?.962:onRwy?.992:.94;
ac.vx*=f;ac.vz*=f;
return null;
}
