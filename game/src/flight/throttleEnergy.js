import { clamp, damp } from '../core/mathUtils.js';
import { getAircraftById } from '../aircraft/aircraftCatalog.js';

export function computeThrottleEnergy(ac, controls, loadout, dt) {
  if (Math.abs(controls.throttleDelta) > 0.001) {
    ac.throttle = clamp(ac.throttle + controls.throttleDelta * 0.45 * dt, 0, 1);
  }
  const hasFuel = ac.fuel > 0.01;
  ac.rpm = damp(ac.rpm, hasFuel ? 0.18 + ac.throttle * 0.82 : 0.03, 3.2, dt);

  const craft = getAircraftById(loadout.aircraftId);
  const overdriveMult = (loadout.refitId === 'overdrive' ? 1.18 : 1.0) * craft.thrustMult;
  const healthMult = 0.5 + 0.5 * (ac.engineHealth / 100);
  const altFactor = clamp(1 - Math.max(0, ac.y) / 6500, 0.5, 1.0);
  const speedFade = clamp(1.12 - ac.airspeed / 145, 0.42, 1.12);

  const thrustN = hasFuel ? 7600 * overdriveMult * healthMult * Math.pow(ac.rpm, 1.25) * altFactor * speedFade : 0;
  const brakeDragN = ac.brakes ? (ac.onGround ? ac.massKg * 5.2 : ac.airspeed * 26) : 0;

  ac.propAngle = (ac.propAngle + (12 + ac.rpm * 64) * dt) % (Math.PI * 2);
  return {
    thrustN,
    brakeDragN,
    rpmPct: Math.round(ac.rpm * 100),
  };
}
