export function stepFlightPhysics(state, dt, worldQuery, events) {
return stepFlightImpl(state, dt, worldQuery, events);
}
import { damp, metersToFeet } from '../core/mathUtils.js';
import { getAircraftById } from '../aircraft/aircraftCatalog.js';
import { computeAerodynamics } from './aerodynamics.js';
import { computeThrottleEnergy } from './throttleEnergy.js';
import { stepTurnBankDiscipline } from './turnBankDiscipline.js';
import { stepStallSpinPhysics } from './stallSpinPhysics.js';
import { stepFlapsGearDrag } from './flapsGearDrag.js';
import { stepFuelBurnMixture } from './fuelBurnMixture.js';
import { evaluateAirframeDamage } from './airframeDamage.js';
import { checkTouchdownOrCrash } from './touchdownCrashPhysics.js';
import { stepWindShearThermals } from './windShearThermals.js';
import { stepAutopilotTrim } from './autopilotTrim.js';

function stepFlightImpl(st, dt, wq, ev) {
const ac = st.aircraft, cr = getAircraftById(st.loadout.aircraftId);
stepWindShearThermals(ac, st.weather, st.elapsed, dt);
const { thrustN, brakeDragN } = computeThrottleEnergy(ac, st.controls, st.loadout, dt);
const aero = computeAerodynamics(ac, st.weather, dt, cr.liftMult);
const ctrl = { ...st.controls, roll: st.controls.mouseYokeActive ? st.controls.roll + st.controls.mouseRoll : st.controls.roll };
stepAutopilotTrim(ac, st.controls, aero.authority, dt);
stepTurnBankDiscipline(ac, ctrl, aero.authority, dt);
stepStallSpinPhysics(ac, st.elapsed, dt, ev);
stepFlapsGearDrag(ac, dt, ev);
stepFuelBurnMixture(ac, st.loadout, dt, ev);
evaluateAirframeDamage(ac, st.loadout, dt, ev);
const spd = Math.max(.5, Math.hypot(ac.vx, ac.vy, ac.vz)), br = brakeDragN / spd;
ac.vx += ((aero.forceX + aero.forwardX * thrustN - ac.vx * br) / ac.massKg) * dt;
ac.vy += ((aero.forceY + aero.forwardY * thrustN) / ac.massKg) * dt;
ac.vz += ((aero.forceZ + aero.forwardZ * thrustN - ac.vz * br) / ac.massKg) * dt;
if (!ac.onGround) {
const vSpd = Math.max(16, Math.hypot(ac.vx, ac.vy, ac.vz));
const targetVy = aero.forwardY * vSpd + (ac.flapsDeg / 30) * .9 - Math.max(0, 28 - vSpd) * .22 - (ac.stalling ? 3.2 : 0);
ac.vx = damp(ac.vx, aero.forwardX * vSpd, 4.2, dt);
ac.vz = damp(ac.vz, aero.forwardZ * vSpd + st.weather.windZ * .14, 4.2, dt);
ac.vy = damp(ac.vy, targetVy, 3.6, dt);
}
ac.x += ac.vx * dt; ac.y += ac.vy * dt; ac.z += ac.vz * dt;
const g = wq.sampleGround(ac.x, ac.z), td = checkTouchdownOrCrash(st, g.height, g.onRunway, ev);
if (st.frameCount % 12 === 0 && st.telemetryHistory.length < 180) {
const id = metersToFeet(14 + Math.max(0, ac.x - 320) * Math.tan((4 * Math.PI) / 180));
st.telemetryHistory.push({ t: Number(st.elapsed.toFixed(1)), altFt: Math.round(metersToFeet(ac.y)), idealAltFt: Math.round(id), iasKt: Math.round(ac.airspeed * 1.94384) });
}
return td;
}
