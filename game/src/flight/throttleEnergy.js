import { clamp, damp } from '../core/mathUtils.js';
import { getAircraftById } from '../aircraft/aircraftCatalog.js';

export function computeThrottleEnergy(ac, c, ld, dt) {
  if (Math.abs(c.throttleDelta) > .001) {
    ac.throttle = clamp(ac.throttle + c.throttleDelta * .45 * dt, 0, 1);
  }
  const hasF = ac.fuel > .01;
  ac.rpm = damp(ac.rpm, hasF ? .18 + ac.throttle * .82 : .03, 3.2, dt);
  const cr = getAircraftById(ld.aircraftId);
  const ov = (ld.refitId === 'overdrive' ? 1.18 : 1) * cr.thrustMult;
  const hm = .5 + .5 * (ac.engineHealth / 100);
  const af = clamp(1 - Math.max(0, ac.y) / 6500, .5, 1);
  const sf = clamp(1.12 - ac.airspeed / 145, .42, 1.12);
  const thrustN = hasF
    ? 7600 * ov * hm * Math.pow(ac.rpm, 1.25) * af * sf
    : 0;
  const brakeDragN = ac.brakes
    ? (ac.onGround ? ac.massKg * 5.2 : ac.airspeed * 26)
    : 0;
  ac.propAngle = (ac.propAngle + (12 + ac.rpm * 64) * dt) % (Math.PI * 2);
  return {
    thrustN,
    brakeDragN,
    rpmPct: Math.round(ac.rpm * 100),
  };
}
