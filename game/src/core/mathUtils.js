export const DEG_TO_RAD = Math.PI / 180;
export const RAD_TO_DEG = 180 / Math.PI;
export const METERS_TO_FEET = 3.28084;
export const MPS_TO_KNOTS = 1.94384;
export const MPS_TO_FPM = 196.8504;

export function clamp(val, min, max) {
  return val < min ? min : val > max ? max : val;
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function damp(current, target, lambda, dt) {
  return lerp(current, target, 1 - Math.exp(-lambda * dt));
}

export function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export function wrapAngle(rad) {
  let a = (rad + Math.PI) % (Math.PI * 2);
  if (a < 0) a += Math.PI * 2;
  return a - Math.PI;
}

export function headingFromYaw(yawRad) {
  const deg = ((-yawRad * RAD_TO_DEG) % 360 + 360) % 360;
  return deg === 360 ? 0 : deg;
}

export function yawFromHeading(headingDeg) {
  return -headingDeg * DEG_TO_RAD;
}

export function metersToFeet(meters) {
  return meters * METERS_TO_FEET;
}

export function mpsToKnots(mps) {
  return mps * MPS_TO_KNOTS;
}

export function mpsToFpm(mps) {
  return mps * MPS_TO_FPM;
}

export function formatPad(num, width = 3) {
  return String(Math.round(num)).padStart(width, '0');
}
