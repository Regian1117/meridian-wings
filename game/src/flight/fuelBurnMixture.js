import{clamp}from '../core/mathUtils.js';
import{getAircraftById}from '../aircraft/aircraftCatalog.js';
const M=Math;
export function stepFuelBurnMixture(ac,ld,dt,ev){
const cr=getAircraftById(ld.aircraftId),aux=(ld.refitId==='auxTanks'?1.35:1)*cr.fuelMult;
ac.maxFuel=100*aux;
const mixtureRatio=clamp(1-M.max(0,ac.y)/9000,.72,1);
const rate=(.08+M.pow(ac.rpm,1.3)*.34)*mixtureRatio,prev=ac.fuel;
ac.fuel=M.max(0,ac.fuel-rate*dt);ac.mixtureRatio=mixtureRatio;
const enduranceSec=M.round(ac.fuel/M.max(.05,rate));
ac.enduranceSec=enduranceSec;
ac.massKg=1480+ac.fuel*4.2+(1-clamp(ld.fuelRatio??.6,.2,.9))*420;
if(prev>15&&ac.fuel<=15)ev.emit('caution:lowFuel',{fuel:ac.fuel});
if(prev>0&&ac.fuel<=0)ev.emit('engine:flameout',{});
return{
fuelPct:clamp(ac.fuel/ac.maxFuel*100,0,100),
flameout:ac.fuel<=.01,
burnRate:rate,
mixtureRatio,
enduranceSec,
massKg:ac.massKg,
};
}
