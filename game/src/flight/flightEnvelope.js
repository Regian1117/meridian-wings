export function stepFlightPhysics(state,dt,worldQuery,events){
return stepFlightImpl(state,dt,worldQuery,events);
}
import{damp,metersToFeet as m2f}from '../core/mathUtils.js';
import{getAircraftById as gA}from '../aircraft/aircraftCatalog.js';
import{computeCoupledAeroAndGroundEffect as cAE}from './aerodynamics.js';
import{computeThrottleEnergy as cTE}from './throttleEnergy.js';
import{stepTurnBankDiscipline as sTB}from './turnBankDiscipline.js';
import{stepDeepStallSpinAndBuffet as sDS}from './stallSpinPhysics.js';
import{stepFlapsGearDrag as sFG}from './flapsGearDrag.js';
import{stepFuelBurnMixture as sFB}from './fuelBurnMixture.js';
import{evaluateAirframeDamage as eAD,getSubsystemModifiers as gSM}from './airframeDamage.js';
import{checkTouchdownOrCrash as cTC}from './touchdownCrashPhysics.js';
import{stepWindShearThermals as sWS}from './windShearThermals.js';
import{stepManualTrimTabs as sMT}from './manualTrimTabs.js';
import{stepAsymmetricThrustAndFeather as sAT}from '../missions/sortieDecisions.js';
const M=Math,H=M.hypot,X=M.max;
function stepFlightImpl(st,dt,wq,ev){
const ac=st.aircraft,c0=st.controls,ld=st.loadout,wt=st.weather,cr=gA(ld.aircraftId),md=gSM(ac);
sWS(ac,wt,st.elapsed,dt);
const{thrustN:t0,brakeDragN:b0}=cTE(ac,c0,ld,dt),tn=t0*md.thrustMult,bn=b0*md.brakeMult,ae=cAE(ac,wt,dt,cr.liftMult);
const ct={...c0,roll:(c0.mouseYokeActive?c0.roll+c0.mouseRoll:c0.roll)+md.rollBias};
sMT(ac,c0,ae.authority,dt);sTB(ac,ct,ae.authority,dt);sDS(ac,st.elapsed,dt,ev);
if(ac.engine1Out)sAT(ac,ct,dt,ev);
sFG(ac,dt,ev);sFB(ac,ld,dt,ev);eAD(ac,ld,dt,ev);
const spd=X(.5,H(ac.vx,ac.vy,ac.vz)),br=bn/spd;
ac.vx+=(ae.forceX+ae.forwardX*tn-ac.vx*br)/ac.massKg*dt;
ac.vy+=(ae.forceY+ae.forwardY*tn)/ac.massKg*dt;
ac.vz+=(ae.forceZ+ae.forwardZ*tn-ac.vz*br)/ac.massKg*dt;
if(!ac.onGround){
const vS=X(16,H(ac.vx,ac.vy,ac.vz)),tv=ae.forwardY*vS+ac.flapsDeg/30*.9-X(0,28-vS)*.22-(ac.stalling?3.2:0);
ac.vx=damp(ac.vx,ae.forwardX*vS,4.2,dt);ac.vz=damp(ac.vz,ae.forwardZ*vS+wt.windZ*.14,4.2,dt);ac.vy=damp(ac.vy,tv,3.6,dt);
}
ac.x+=ac.vx*dt;ac.y+=ac.vy*dt;ac.z+=ac.vz*dt;
const g=wq.sampleGround(ac.x,ac.z),td=cTC(st,g.height,g.onRunway,ev);
if(!(st.frameCount%12)&&st.telemetryHistory.length<180){
const id=m2f(14+X(0,ac.x-320)*M.tan(4*M.PI/180));
st.telemetryHistory.push({t:+st.elapsed.toFixed(1),altFt:M.round(m2f(ac.y)),idealAltFt:M.round(id),iasKt:M.round(ac.airspeed*1.94384)});
}
return td;
}