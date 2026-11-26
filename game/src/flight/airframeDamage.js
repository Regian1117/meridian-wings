import { clamp } from '../core/mathUtils.js';

export function evaluateAirframeDamage(ac, ld, dt, ev) {
  const res = ld.refitId === 'struts' ? .65 : 1;
  if (ac.gLoad > 4.2 || ac.gLoad < -1.8) {
    const ex = ac.gLoad > 4.2 ? ac.gLoad - 4.2 : -1.8 - ac.gLoad;
    const dmg = ex * 7.5 * dt * res;
    ac.wingHealth = clamp(ac.wingHealth - dmg, 10, 100);
    if (dmg > .15) ev.emit('damage:gload', { gLoad: ac.gLoad });
  }
  ac.airframe = Math.round(clamp(ac.strutHealth * .38 + ac.wingHealth * .38 + ac.engineHealth * .24, 0, 100));
  return ac.airframe;
}

export function applyTouchdownImpactDamage(ac, fpm, gd, ld) {
  const res = ld.refitId === 'struts' ? .62 : 1;
  let loss = 0;
  if (!gd) {
    loss = 45;
  } else if (fpm < -320) {
    loss = Math.round(clamp(((Math.abs(fpm) - 320) / 22) * res, 4, 65));
  }
  ac.strutHealth = clamp(ac.strutHealth - loss, 0, 100);
  ac.airframe = Math.round(clamp(ac.strutHealth * .38 + ac.wingHealth * .38 + ac.engineHealth * .24, 0, 100));
  return loss;
}
