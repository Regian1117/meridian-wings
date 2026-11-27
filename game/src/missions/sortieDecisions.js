import{clamp}from '../core/mathUtils.js';
import{getMissionById}from './missionRegistry.js';
const M=Math,R=M.round,A=Object.assign;
export function applySortieDecisions(st){
const{loadout:ld,aircraft:ac}=st,m=getMissionById(ld.missionId),tm=ld.timeMode&&ld.timeMode!='auto'?ld.timeMode:m.timeOfDay;
const rt=clamp(ld.fuelRatio??.62,.2,.9),sf=rt*100*(ld.refitId=='auxTanks'?1.35:1);
st.timeOfDay=tm;ac.maxFuel=100*(ld.refitId=='auxTanks'?1.35:1);
ac.fuel=R(m.id=='volcanoThermalSurvey'?M.min(sf,38):sf);
A(ac,{massKg:1480+ac.fuel*4.2+(1-rt)*420,airframe:100,strutHealth:100,wingHealth:100,engineHealth:100,wingIcePct:0,engine1Out:!1,propFeathered:!1,yawTrimDeg:0,divertDecision:null,waterTankPct:0,controlAuthPct:88,thermalFpm:0,shearKt:0});
A(st.weather,{crosswindKt:m.crosswindKt,squallIntensity:tm=='squall'?1:m.squallIntensity,visibility:tm=='squall'||m.squallIntensity>0?.52:1});
if(!st.weather.frontEtaSec)st.weather.frontEtaSec=158;
return m;
}
export function evaluateBingoDivertChoice(ac,wt,c){
const pct=ac.fuel/M.max(1,ac.maxFuel)*100,sd=(v,p,r)=>{ac.divertDecision=v;ac.decisionPayout=p;ac.decisionRepair=r;return v;};
if(c=='commit')return sd('commit',480,0);
if(c=='divert')return sd('divert',220,-90);
if((pct<=28||(ac.airframe??100)<=82)&&!ac.divertDecision)ac.divertDecision='pending';
return ac.divertDecision;
}
export function stepAsymmetricThrustAndFeather(ac,ct,dt,ev){
if(!ac.engine1Out||ac.onGround)return 0;
const n=(ac.propFeathered?.06:.16)-(ac.yawTrimDeg||0)/14*.055-(ct.yaw||0)*.09;
ac.yawRate=clamp((ac.yawRate||0)+n*dt,-.32,.32);ac.slipBall=clamp(n*2.5,-1,1);
if(ac.propFeathered&&!ac._fthEv){ac._fthEv=!0;ev?.emit?.('engine:feathered',{yawTrimDeg:ac.yawTrimDeg});}
return n;
}
export function stepWaterScoopAndDropPipper(ac,fs,w,dt,ev){
const d=fs?M.hypot(ac.x-fs.x,ac.z-fs.z):999;
if(!ac.onGround&&ac.y<8&&ac.airspeed>26)ac.waterTankPct=M.min(100,(ac.waterTankPct||0)+28*dt);
if(fs&&d<95&&(ac.waterTankPct||0)>0){ac.waterTankPct=M.max(0,ac.waterTankPct-32*dt);ev?.emit?.('water:drop',{dist:d,windZ:w?.windZ||0});}
return{distM:R(d),tankPct:R(ac.waterTankPct||0)};
}