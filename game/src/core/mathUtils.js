export const DEG_TO_RAD = Math.PI / 180;
export const RAD_TO_DEG = 180 / Math.PI;
export const METERS_TO_FEET = 3.28084;
export const MPS_TO_KNOTS = 1.94384;
export const MPS_TO_FPM = 196.8504;

export function clamp(v, mn, mx) {
  return v < mn ? mn : v > mx ? mx : v;
}
export function lerp(a, b, t) {
  return a + (b - a) * t;
}
export function damp(c, t, l, dt) {
  return lerp(c, t, 1 - Math.exp(-l * dt));
}
export function smoothstep(e0, e1, x) {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}
export function wrapAngle(r) {
  let a = (r + Math.PI) % (Math.PI * 2);
  return (a < 0 ? a + Math.PI * 2 : a) - Math.PI;
}
export function headingFromYaw(y) {
  const d = ((-y * RAD_TO_DEG) % 360 + 360) % 360;
  return d === 360 ? 0 : d;
}
export function yawFromHeading(d) { return -d * DEG_TO_RAD; }
export function metersToFeet(m) { return m * METERS_TO_FEET; }
export function mpsToKnots(m) { return m * MPS_TO_KNOTS; }
export function mpsToFpm(m) { return m * MPS_TO_FPM; }
export function formatPad(n, w = 3) { return String(Math.round(n)).padStart(w, '0'); }
