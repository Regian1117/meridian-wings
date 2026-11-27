import{clamp}from '../core/mathUtils.js';
import{getMissionById}from './missionRegistry.js';
const M=Math,R=M.round,A=Object.assign;
export function applySortieDecisions(st){
const{loadout:ld,aircraft:ac}=st,m=getMissionById(ld.missionId),tm=ld.timeMode&&ld.timeMode!=='auto'?ld.timeMode:m.timeOfDay;
st.timeOfDay=tm;ac.maxFuel=100*(ld.refitId==='auxTanks'?1.35:1);
const ratio=clamp(ld.fuelRatio??.62,.2,.9),sf=ratio*ac.maxFuel;
ac.fuel=R(m.id==='volcanoThermalSurvey'?M.min(sf,38):sf);
A(ac,{massKg:1480+ac.fuel*4.2+(1-ratio)*420,airframe:100,strutHealth:100,wingHealth:100,engineHealth:100,wingIcePct:0,engine1Out:false,propFeathered:false,yawTrimDeg:0,divertDecision:null,waterTankPct:0,controlAuthPct:88,thermalFpm:0,shearKt:0});
A(st.weather,{crosswindKt:m.crosswindKt,squallIntensity:tm==='squall'?1:m.squallIntensity,visibility:tm==='squall'||m.squallIntensity>0?.52:1});
if(!st.weather.frontEtaSec)st.weather.frontEtaSec=158;
return m;
}
export function evaluateBingoDivertChoice(ac,weather,choice){
const pct=ac.fuel/M.max(1,ac.maxFuel)*100;
if(choice==='commit'){ac.divertDecision='commit';ac.decisionPayout=480;ac.decisionRepair=0;return'commit';}
if(choice==='divert'){ac.divertDecision='divert';ac.decisionPayout=220;ac.decisionRepair=-90;return'divert';}
if((pct<=28||(ac.airframe??100)<=82)&&!ac.divertDecision)ac.divertDecision='pending';
return ac.divertDecision;
}
export function stepAsymmetricThrustAndFeather(ac,controls,dt,ev){
if(!ac.engine1Out||ac.onGround)return 0;
const net=(ac.propFeathered?.06:.16)-(ac.yawTrimDeg||0)/14*.055-(controls.yaw||0)*.09;
ac.yawRate=clamp((ac.yawRate||0)+net*dt,-.32,.32);ac.slipBall=clamp(net*2.5,-1,1);
if(ac.propFeathered&&!ac._fthEv){ac._fthEv=true;ev?.emit?.('engine:feathered',{yawTrimDeg:ac.yawTrimDeg});}
return net;
}
export function stepWaterScoopAndDropPipper(ac,fireSite,wind,dt,ev){
const dist=fireSite?M.hypot(ac.x-fireSite.x,ac.z-fireSite.z):999;
if(!ac.onGround&&ac.y<8&&ac.airspeed>26)ac.waterTankPct=M.min(100,(ac.waterTankPct||0)+28*dt);
if(fireSite&&dist<95&&(ac.waterTankPct||0)>0){ac.waterTankPct=M.max(0,ac.waterTankPct-32*dt);ev?.emit?.('water:drop',{dist,windZ:wind?.windZ||0});}
return{distM:R(dist),tankPct:R(ac.waterTankPct||0)};
}
