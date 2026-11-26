import { clamp, damp } from '../core/mathUtils.js';

export function stepTurnBankDiscipline(ac, controls, authority, dt) {
  const targetRollRate = controls.roll * 1.85 * authority - ac.roll * 0.35;
  ac.rollRate = damp(ac.rollRate, targetRollRate, 6.5, dt);
  ac.roll = clamp(ac.roll + ac.rollRate * dt, -1.35, 1.35);

  const bankTurnYaw = -Math.sin(ac.roll) * 0.52 * clamp(ac.airspeed / 45, 0.3, 1.2);
  const rudderYaw = -controls.yaw * 0.72 * authority;
  const targetYawRate = bankTurnYaw + rudderYaw;
  ac.yawRate = damp(ac.yawRate, targetYawRate, 5.0, dt);
  ac.yaw += ac.yawRate * dt;

  const idealRudder = Math.sin(ac.roll) * 0.22;
  const slipRaw = clamp(controls.yaw * 0.85 - idealRudder * 0.5, -1, 1);
  ac.slipBall = damp(ac.slipBall, slipRaw, 7.5, dt);

  const bankDeg = (ac.roll * 180) / Math.PI;
  const overbanked = Math.abs(bankDeg) > 48;
  const loadFactor = 1 / Math.max(0.25, Math.cos(ac.roll));
  const yawDegPerSec = (ac.yawRate * 180) / Math.PI;

  return {
    coordinated: Math.abs(ac.slipBall) < 0.35,
    bankDeg,
    overbanked,
    loadFactor,
    yawDegPerSec,
  };
}
