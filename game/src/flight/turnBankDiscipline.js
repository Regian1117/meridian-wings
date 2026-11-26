import { clamp, damp } from '../core/mathUtils.js';

export function stepTurnBankDiscipline(ac, c, auth, dt) {
  const tr = c.roll * 1.85 * auth - ac.roll * .35;
  ac.rollRate = damp(ac.rollRate, tr, 6.5, dt);
  ac.roll = clamp(ac.roll + ac.rollRate * dt, -1.35, 1.35);
  const bYaw = -Math.sin(ac.roll) * .52 * clamp(ac.airspeed / 45, .3, 1.2);
  const rYaw = -c.yaw * .72 * auth;
  ac.yawRate = damp(ac.yawRate, bYaw + rYaw, 5, dt);
  ac.yaw += ac.yawRate * dt;
  const sr = clamp(c.yaw * .85 - Math.sin(ac.roll) * .11, -1, 1);
  ac.slipBall = damp(ac.slipBall, sr, 7.5, dt);
  const bankDeg = (ac.roll * 180) / Math.PI;
  const overbanked = Math.abs(bankDeg) > 48;
  const loadFactor = 1 / Math.max(.25, Math.cos(ac.roll));
  const yawDegPerSec = (ac.yawRate * 180) / Math.PI;
  return {
    coordinated: Math.abs(ac.slipBall) < .35,
    bankDeg,
    overbanked,
    loadFactor,
    yawDegPerSec,
  };
}
