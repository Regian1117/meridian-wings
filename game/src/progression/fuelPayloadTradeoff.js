import{clamp}from '../core/mathUtils.js';
import{getRefitById}from './airframeRefits.js';
import{getAircraftById}from '../aircraft/aircraftCatalog.js';
const M=Math,R=M.round;
export function computeFuelPayloadMetrics(fr,refitId,aircraftId){
const r=clamp(fr,.2,.9);
const rf=getRefitById(refitId);
const cr=getAircraftById(aircraftId);
const fu=R(r*100*rf.fuelCapMult*cr.fuelMult),pk=R((1-r)*420),tm=R(1480+fu*4.2+pk);
const climbFpm=R(1350*rf.thrustMult*cr.thrustMult*1850/tm);
const stallSpeedKt=R(cr.stallKt*M.sqrt(tm/1850));
return{
fuelPct:R(r*100),
fuelUnits:fu,
payloadKg:pk,
totalMassKg:tm,
rangeNm:R(fu*1.45),
climbFpm,
cargoBonusPct:R(pk/336*28),
stallSpeedKt,
enduranceMin:R(fu*.34),
withinMtow:tm<=2350,
};
}
