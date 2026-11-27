export function stepFlightPhysics(state,dt,worldQuery,events){
return stepFlightImpl(state,dt,worldQuery,events);
}
import{damp,metersToFeet}from '../core/mathUtils.js';
import{getAircraftById}from '../aircraft/aircraftCatalog.js';
import{computeCoupledAeroAndGroundEffect}from './aerodynamics.js';
import{computeThrottleEnergy}from './throttleEnergy.js';
import{stepTurnBankDiscipline}from './turnBankDiscipline.js';
import{stepDeepStallSpinAndBuffet}from './stallSpinPhysics.js';
import{stepFlapsGearDrag}from './flapsGearDrag.js';
import{stepFuelBurnMixture}from './fuelBurnMixture.js';
import{evaluateAirframeDamage,getSubsystemModifiers}from './airframeDamage.js';
import{checkTouchdownOrCrash}from './touchdownCrashPhysics.js';
import{stepWindShearThermals}from './windShearThermals.js';
import{stepManualTrimTabs}from './manualTrimTabs.js';
import{stepAsymmetricThrustAndFeather}from '../missions/sortieDecisions.js';
const M=Math,H=M.hypot,X=M.max;
function stepFlightImpl(st,dt,wq,ev){
const ac=st.aircraft,cr=getAircraftById(st.loadout.aircraftId),mod=getSubsystemModifiers(ac);
stepWindShearThermals(ac,st.weather,st.elapsed,dt);
const{thrustN:t0,brakeDragN:b0}=computeThrottleEnergy(ac,st.controls,st.loadout,dt);
const thrustN=t0*mod.thrustMult,brakeDragN=b0*mod.brakeMult;
const ae=computeCoupledAeroAndGroundEffect(ac,st.weather,dt,cr.liftMult);
const ct={...st.controls,roll:(st.controls.mouseYokeActive?st.controls.roll+st.controls.mouseRoll:st.controls.roll)+mod.rollBias};
stepManualTrimTabs(ac,st.controls,ae.authority,dt);
stepTurnBankDiscipline(ac,ct,ae.authority,dt);
stepDeepStallSpinAndBuffet(ac,st.elapsed,dt,ev);
if(ac.engine1Out)stepAsymmetricThrustAndFeather(ac,ct,dt,ev);
stepFlapsGearDrag(ac,dt,ev);stepFuelBurnMixture(ac,st.loadout,dt,ev);evaluateAirframeDamage(ac,st.loadout,dt,ev);
const spd=X(.5,H(ac.vx,ac.vy,ac.vz)),br=brakeDragN/spd;
ac.vx+=(ae.forceX+ae.forwardX*thrustN-ac.vx*br)/ac.massKg*dt;
ac.vy+=(ae.forceY+ae.forwardY*thrustN)/ac.massKg*dt;
ac.vz+=(ae.forceZ+ae.forwardZ*thrustN-ac.vz*br)/ac.massKg*dt;
if(!ac.onGround){
const vS=X(16,H(ac.vx,ac.vy,ac.vz));
const tv=ae.forwardY*vS+ac.flapsDeg/30*.9-X(0,28-vS)*.22-(ac.stalling?3.2:0);
ac.vx=damp(ac.vx,ae.forwardX*vS,4.2,dt);ac.vz=damp(ac.vz,ae.forwardZ*vS+st.weather.windZ*.14,4.2,dt);ac.vy=damp(ac.vy,tv,3.6,dt);
}
ac.x+=ac.vx*dt;ac.y+=ac.vy*dt;ac.z+=ac.vz*dt;
const g=wq.sampleGround(ac.x,ac.z),td=checkTouchdownOrCrash(st,g.height,g.onRunway,ev);
if(!(st.frameCount%12)&&st.telemetryHistory.length<180){
const id=metersToFeet(14+X(0,ac.x-320)*M.tan(4*M.PI/180));
st.telemetryHistory.push({t:+st.elapsed.toFixed(1),altFt:M.round(metersToFeet(ac.y)),idealAltFt:M.round(id),iasKt:M.round(ac.airspeed*1.94384)});
}
return td;
}
