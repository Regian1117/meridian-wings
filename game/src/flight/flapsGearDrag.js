import { damp } from '../core/mathUtils.js';

const FLAP_ANGLES = [0, 15, 30];

export function stepFlapsGearDrag(ac, dt, events) {
  const targetFlapDeg = FLAP_ANGLES[ac.flapsStage] ?? 0;
  ac.flapsDeg = damp(ac.flapsDeg, targetFlapDeg, 4.2, dt);

  const targetGear = ac.gearDown ? 1 : 0;
  ac.gearProgress = damp(ac.gearProgress, targetGear, 3.6, dt);

  const iasKnots = ac.airspeed * 1.94384;
  const flapOverspeed = ac.flapsStage === 2 && iasKnots > 118;
  if (flapOverspeed) {
    ac.wingHealth = Math.max(25, ac.wingHealth - 2.2 * dt);
    if (Math.random() < 0.05) {
      events.emit('caution:overspeed', { iasKnots });
    }
  }

  return {
    flapOverspeed,
    gearMoving: Math.abs(ac.gearProgress - targetGear) > 0.03,
  };
}

export function cycleFlaps(ac, events) {
  ac.flapsStage = (ac.flapsStage + 1) % FLAP_ANGLES.length;
  events.emit('aircraft:flaps', { stage: ac.flapsStage, deg: FLAP_ANGLES[ac.flapsStage] });
}

export function toggleGear(ac, events) {
  if (ac.onGround) return;
  ac.gearDown = !ac.gearDown;
  events.emit('aircraft:gear', { gearDown: ac.gearDown });
}
