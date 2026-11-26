import { clamp, DEG_TO_RAD, RAD_TO_DEG } from '../core/mathUtils.js';

export function computeAerodynamics(ac, weather, dt) {
  const forwardX = -Math.sin(ac.yaw) * Math.cos(ac.pitch);
  const forwardY = Math.sin(ac.pitch);
  const forwardZ = -Math.cos(ac.yaw) * Math.cos(ac.pitch);

  const relVx = ac.vx - weather.windX;
  const relVy = ac.vy;
  const relVz = ac.vz - weather.windZ;

  const speed = Math.hypot(relVx, relVy, relVz);
  ac.airspeed = speed;

  const airDensity = clamp(1.225 * Math.exp(-Math.max(0, ac.y) / 8500), 0.45, 1.225);
  const dynamicPressure = 0.5 * airDensity * speed * speed;
  const wingArea = 17.4;

  const horSpeed = Math.max(0.5, Math.hypot(relVx, relVz));
  const flightPathAngle = Math.atan2(relVy, horSpeed);
  const rawAoaDeg = (ac.pitch - flightPathAngle) * RAD_TO_DEG;
  ac.aoaDeg = clamp(rawAoaDeg, -25, 35);

  const flapClBonus = (ac.flapsDeg / 30) * 0.48;
  const effectiveAoa = ac.aoaDeg + 2.2;
  let cl = effectiveAoa * 0.095 + flapClBonus;
  const stallLimit = 15.5 + (ac.flapsDeg / 30) * 2.5;
  if (Math.abs(ac.aoaDeg) > stallLimit) {
    const over = Math.abs(ac.aoaDeg) - stallLimit;
    cl *= Math.max(0.28, 1 - over * 0.075);
  }
  cl = clamp(cl, -1.1, 1.85);

  const cd0 = 0.032 + (ac.flapsDeg / 30) * 0.042 + ac.gearProgress * 0.018;
  const inducedCd = (cl * cl) / (Math.PI * 7.8 * 0.82);
  const cd = cd0 + inducedCd;

  const liftMag = dynamicPressure * wingArea * cl;
  const dragMag = dynamicPressure * wingArea * cd;
  const weightN = ac.massKg * 9.81;
  ac.gLoad = clamp(liftMag / Math.max(1, weightN), -2.5, 6.5);

  const speedSafe = Math.max(1, speed);
  const dragX = -(relVx / speedSafe) * dragMag;
  const dragY = -(relVy / speedSafe) * dragMag;
  const dragZ = -(relVz / speedSafe) * dragMag;

  const bank = ac.roll;
  const upX = Math.sin(bank) * Math.cos(ac.yaw) - Math.cos(bank) * Math.sin(ac.pitch) * Math.sin(ac.yaw);
  const upY = Math.cos(bank) * Math.cos(ac.pitch);
  const upZ = -Math.sin(bank) * Math.sin(ac.yaw) - Math.cos(bank) * Math.sin(ac.pitch) * Math.cos(ac.yaw);

  const liftX = upX * liftMag;
  const liftY = upY * liftMag + weather.thermalLift * ac.massKg;
  const liftZ = upZ * liftMag;

  const authority = clamp(speed / 32, 0.15, 1.25) * (0.45 + 0.55 * (ac.wingHealth / 100));
  return {
    forwardX, forwardY, forwardZ,
    forceX: liftX + dragX,
    forceY: liftY + dragY - weightN,
    forceZ: liftZ + dragZ,
    authority,
    dt,
    radCheck: DEG_TO_RAD,
  };
}
