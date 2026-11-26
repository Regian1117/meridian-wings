import { clamp } from '../core/mathUtils.js';

export function evaluateAirframeDamage(ac, loadout, dt, events) {
  const strutResilience = loadout.refitId === 'struts' ? 0.65 : 1.0;

  if (ac.gLoad > 4.2 || ac.gLoad < -1.8) {
    const excess = ac.gLoad > 4.2 ? ac.gLoad - 4.2 : -1.8 - ac.gLoad;
    const dmg = excess * 7.5 * dt * strutResilience;
    ac.wingHealth = clamp(ac.wingHealth - dmg, 10, 100);
    if (dmg > 0.15) events.emit('damage:gload', { gLoad: ac.gLoad });
  }

  const weighted = ac.strutHealth * 0.38 + ac.wingHealth * 0.38 + ac.engineHealth * 0.24;
  ac.airframe = Math.round(clamp(weighted, 0, 100));
  return ac.airframe;
}

export function applyTouchdownImpactDamage(ac, fpm, gearDown, loadout) {
  const resilience = loadout.refitId === 'struts' ? 0.62 : 1.0;
  let strutLoss = 0;

  if (!gearDown) {
    strutLoss = 45;
  } else if (fpm < -320) {
    const excess = Math.abs(fpm) - 320;
    strutLoss = Math.round(clamp((excess / 22) * resilience, 4, 65));
  }
  ac.strutHealth = clamp(ac.strutHealth - strutLoss, 0, 100);
  ac.airframe = Math.round(clamp(ac.strutHealth * 0.38 + ac.wingHealth * 0.38 + ac.engineHealth * 0.24, 0, 100));
  return strutLoss;
}
