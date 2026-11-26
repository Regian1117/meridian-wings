import{clamp}from '../core/mathUtils.js';
import{getMissionById}from './missionRegistry.js';

export function applySortieDecisions(st){
const{loadout:ld,aircraft:ac}=st,m=getMissionById(ld.missionId),tm=ld.timeMode&&ld.timeMode!=='auto'?ld.timeMode:m.timeOfDay;
st.timeOfDay=tm;ac.maxFuel=100*(ld.refitId==='auxTanks'?1.35:1);
const sf=clamp(ld.fuelRatio??.62,.2,.9)*ac.maxFuel;
ac.fuel=Math.round(m.id==='volcanoThermalSurvey'?Math.min(sf,38):sf);
const pkg=(1-clamp(ld.fuelRatio??.62,.2,.9))*420;
Object.assign(ac,{massKg:1480+ac.fuel*4.2+pkg,airframe:100,strutHealth:100,wingHealth:100,engineHealth:100,wingIcePct:0,engine1Out:false,propFeathered:false,yawTrimDeg:0,divertDecision:null,waterTankPct:0,controlAuthPct:88,thermalFpm:0,shearKt:0});
st.weather.crosswindKt=m.crosswindKt;st.weather.squallIntensity=tm==='squall'?1:m.squallIntensity;
st.weather.visibility=st.weather.squallIntensity>0?.52:1;
if(!st.weather.frontEtaSec)st.weather.frontEtaSec=158;
return m;
}
export function evaluateBingoDivertChoice(ac,weather,choice){
const pct=(ac.fuel/Math.max(1,ac.maxFuel))*100;
if(choice==='commit'||choice==='divert'){ac.divertDecision=choice;return choice;}
if(pct<=20&&!ac.divertDecision)ac.divertDecision='pending';
return ac.divertDecision;
}
export function stepAsymmetricThrustAndFeather(ac,controls,dt,ev){
if(!ac.engine1Out||ac.onGround)return 0;
const netPull=(ac.propFeathered?.06:.16)-((ac.yawTrimDeg||0)/14)*.055-(controls.yaw||0)*.09;
ac.yawRate=clamp((ac.yawRate||0)+netPull*dt,-.32,.32);
ac.slipBall=clamp(netPull*2.5,-1,1);
if(ac.propFeathered&&!ac._fthEv){ac._fthEv=true;ev?.emit?.('engine:feathered',{yawTrimDeg:ac.yawTrimDeg});}
return netPull;
}
export function stepWaterScoopAndDropPipper(ac,fireSite,wind,dt,ev){
const dist=fireSite?Math.hypot(ac.x-fireSite.x,ac.z-fireSite.z):999;
if(!ac.onGround&&ac.y<8&&ac.airspeed>26)ac.waterTankPct=Math.min(100,(ac.waterTankPct||0)+28*dt);
if(fireSite&&dist<95&&(ac.waterTankPct||0)>0){ac.waterTankPct=Math.max(0,ac.waterTankPct-32*dt);ev?.emit?.('water:drop',{dist,windZ:wind?.windZ||0});}
return{distM:Math.round(dist),tankPct:Math.round(ac.waterTankPct||0)};
}