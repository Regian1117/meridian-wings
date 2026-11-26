import { damp } from '../core/mathUtils.js';

const FLAPS = [0, 15, 30];

export function stepFlapsGearDrag(ac, dt, ev) {
  ac.flapsDeg = damp(ac.flapsDeg, FLAPS[ac.flapsStage] ?? 0, 4.2, dt);
  const tg = ac.gearDown ? 1 : 0;
  ac.gearProgress = damp(ac.gearProgress, tg, 3.6, dt);
  const ias = ac.airspeed * 1.94384;
  const over = ac.flapsStage === 2 && ias > 118;
  if (over) {
    ac.wingHealth = Math.max(25, ac.wingHealth - 2.2 * dt);
    if (Math.random() < .05) ev.emit('caution:overspeed', { iasKnots: ias });
  }
  return {
    flapOverspeed: over,
    gearMoving: Math.abs(ac.gearProgress - tg) > .03,
  };
}

export function cycleFlaps(ac, ev) {
  ac.flapsStage = (ac.flapsStage + 1) % FLAPS.length;
  ev.emit('aircraft:flaps', { stage: ac.flapsStage, deg: FLAPS[ac.flapsStage] });
}

export function toggleGear(ac, ev) {
  if (ac.onGround) return;
  ac.gearDown = !ac.gearDown;
  ev.emit('aircraft:gear', { gearDown: ac.gearDown });
}
