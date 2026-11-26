import { clamp } from '../core/mathUtils.js';

export function stepWindShearThermals(ac, w, t, dt) {
  w.gustPhase += dt * 1.4;
  const b = w.crosswindKt || 8;
  const sq = w.squallIntensity > 0 ? 1.45 : 1;
  const gk = Math.sin(w.gustPhase) * 3.5 + Math.cos(w.gustPhase * 2.3) * 1.8;
  const tk = (b + gk) * sq;
  const sh = clamp(ac.y / 220, .35, 1.3);
  w.windX = Math.sin(w.gustPhase * .5) * 1.4 * sq;
  w.windZ = (tk / 1.94384) * sh;
  const dx = ac.x + 980;
  const dz = ac.z + 420;
  const d2 = dx * dx + dz * dz;
  if (d2 < 260 * 260 && ac.y > 60 && ac.y < 520) {
    const rad = 1 - Math.sqrt(d2) / 260;
    w.thermalLift = 5.4 * rad * (.8 + .2 * Math.sin(t * 1.9));
  } else {
    w.thermalLift = 0;
  }
  return {
    windX: w.windX,
    windZ: w.windZ,
    thermalLift: w.thermalLift,
    totalCrossKt: Math.round(tk),
  };
}
