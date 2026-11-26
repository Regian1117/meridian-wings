import { clamp, damp } from '../core/mathUtils.js';

export function computeThrottleEnergy(ac, controls, loadout, dt) {
  if (Math.abs(controls.throttleDelta) > 0.001) {
    ac.throttle = clamp(ac.throttle + controls.throttleDelta * 0.45 * dt, 0, 1);
  }
  const hasFuel = ac.fuel > 0.01;
  const targetRpm = hasFuel ? 0.18 + ac.throttle * 0.82 : 0.03;
  ac.rpm = damp(ac.rpm, targetRpm, 3.2, dt);

  const overdriveMult = loadout.refitId === 'overdrive' ? 1.18 : 1.0;
  const healthMult = 0.5 + 0.5 * (ac.engineHealth / 100);
  const altFactor = clamp(1 - Math.max(0, ac.y) / 6500, 0.5, 1.0);
  const speedFade = clamp(1.12 - ac.airspeed / 145, 0.42, 1.12);

  const maxStaticThrustN = 7600 * overdriveMult * healthMult;
  const thrustN = hasFuel ? maxStaticThrustN * Math.pow(ac.rpm, 1.25) * altFactor * speedFade : 0;

  let brakeDragN = 0;
  if (ac.brakes) {
    brakeDragN = ac.onGround ? ac.massKg * 5.2 : ac.airspeed * 26;
  }

  ac.propAngle = (ac.propAngle + (12 + ac.rpm * 64) * dt) % (Math.PI * 2);
  return {
    thrustN,
    brakeDragN,
    rpmPct: Math.round(ac.rpm * 100),
  };
}
