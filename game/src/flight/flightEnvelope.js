export function stepFlightPhysics(state, dt, worldQuery, events) {
  return stepFlightImpl(state, dt, worldQuery, events);
}
import { metersToFeet } from '../core/mathUtils.js';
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

function stepFlightImpl(state, dt, worldQuery, events) {
  const ac = state.aircraft;
  stepWindShearThermals(ac, state.weather, state.elapsed, dt);
  const { thrustN, brakeDragN } = computeThrottleEnergy(ac, state.controls, state.loadout, dt);
  const aero = computeAerodynamics(ac, state.weather, dt);

  const effectiveControls = {
    ...state.controls,
    roll: state.controls.mouseYokeActive ? state.controls.roll + state.controls.mouseRoll : state.controls.roll,
  };
  stepAutopilotTrim(ac, state.controls, aero.authority, dt);
  stepTurnBankDiscipline(ac, effectiveControls, aero.authority, dt);
  stepStallSpinPhysics(ac, state.elapsed, dt, events);
  stepFlapsGearDrag(ac, dt, events);
  stepFuelBurnMixture(ac, state.loadout, dt, events);
  evaluateAirframeDamage(ac, state.loadout, dt, events);

  const spdSafe = Math.max(0.5, Math.hypot(ac.vx, ac.vy, ac.vz));
  const netFx = aero.forceX + aero.forwardX * thrustN - (ac.vx / spdSafe) * brakeDragN;
  const netFy = aero.forceY + aero.forwardY * thrustN;
  const netFz = aero.forceZ + aero.forwardZ * thrustN - (ac.vz / spdSafe) * brakeDragN;

  ac.vx += (netFx / ac.massKg) * dt;
  ac.vy += (netFy / ac.massKg) * dt;
  ac.vz += (netFz / ac.massKg) * dt;

  ac.x += ac.vx * dt;
  ac.y += ac.vy * dt;
  ac.z += ac.vz * dt;

  const ground = worldQuery.sampleGround(ac.x, ac.z);
  const touchdown = checkTouchdownOrCrash(state, ground.height, ground.onRunway, events);

  if (state.frameCount % 12 === 0 && state.telemetryHistory.length < 180) {
    const distToRwy = Math.max(0, ac.x - 320);
    const idealAltFt = metersToFeet(14 + Math.max(0, distToRwy) * Math.tan((4 * Math.PI) / 180));
    state.telemetryHistory.push({
      t: Number(state.elapsed.toFixed(1)),
      altFt: Math.round(metersToFeet(ac.y)),
      idealAltFt: Math.round(idealAltFt),
      iasKt: Math.round(ac.airspeed * 1.94384),
    });
  }
  return touchdown;
}
