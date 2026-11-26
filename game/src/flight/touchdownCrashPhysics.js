import { clamp, RAD_TO_DEG, MPS_TO_FPM } from '../core/mathUtils.js';
import { applyTouchdownImpactDamage } from './airframeDamage.js';

export function checkTouchdownOrCrash(state, groundY, onRunway, events) {
  const ac = state.aircraft;
  const gearOffset = ac.gearProgress > 0.6 ? 2.15 : 1.05;
  const clearance = ac.y - gearOffset - groundY;

  if (clearance > 0.12) {
    ac.onGround = false;
    ac.onRunway = false;
    return null;
  }

  ac.y = groundY + gearOffset;
  const fpm = Math.round(ac.vy * MPS_TO_FPM);
  const flareDeg = Number((ac.pitch * RAD_TO_DEG).toFixed(1));
  const alignOffsetM = Number(Math.abs(ac.z).toFixed(1));
  const overWater = groundY <= 0.25;
  const steepBank = Math.abs(ac.roll) > 0.42;
  const hardImpact = fpm < -680 || (!ac.gearDown && !onRunway) || overWater || steepBank;

  if (!ac.onGround && ac.vy < -0.8) {
    ac.onGround = true;
    ac.onRunway = onRunway;
    const strutLoss = applyTouchdownImpactDamage(ac, fpm, ac.gearDown && onRunway, state.loadout);

    if (onRunway && !hardImpact && ac.gearDown) {
      const outcome = {
        crashed: false,
        cause: strutLoss > 0 ? `HARD STRUT TOUCHDOWN (${fpm} FPM)` : 'RUNWAY 27 CLEAN TOUCHDOWN',
        touchdownFpm: fpm, flareDeg, alignOffsetM, strutLoss,
      };
      events.emit('flight:touchdown', outcome);
      return outcome;
    }
    const crashReason = overWater ? 'WATER DITCHING IMPACT'
      : !ac.gearDown ? 'GEAR-UP BELLY IMPACT'
      : steepBank ? 'WINGTIP STRIKE ON IMPACT'
      : !onRunway ? 'OFF-RUNWAY TERRAIN IMPACT'
      : `EXCESSIVE SINK RATE (${fpm} FPM)`;
    const crash = {
      crashed: true, cause: crashReason,
      touchdownFpm: fpm, flareDeg, alignOffsetM, strutLoss: Math.max(strutLoss, 38),
    };
    events.emit('flight:crash', crash);
    return crash;
  }

  ac.onGround = true;
  ac.onRunway = onRunway;
  ac.vy = Math.max(0, ac.vy);
  ac.roll *= 0.84;
  ac.pitch = clamp(ac.pitch, -0.02, 0.16);
  const friction = ac.brakes ? 0.962 : onRunway ? 0.992 : 0.94;
  ac.vx *= friction;
  ac.vz *= friction;
  return null;
}
