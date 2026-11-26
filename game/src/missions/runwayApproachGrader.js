import { clamp, RAD_TO_DEG } from '../core/mathUtils.js';

export function evaluatePapiGlideslope(ac) {
  const dx = Math.max(12, ac.x - 240), dy = Math.max(0, ac.y - 14.5);
  const ang = Math.atan2(dy, dx) * RAD_TO_DEG;
  const lamps = [3.0, 3.6, 4.4, 5.0].map((t) => (ang >= t ? 'W' : 'R'));
  return {
    angleDeg: Number(ang.toFixed(1)),
    lamps,
    status: ang > 4.6 ? 'HIGH' : ang < 3.4 ? 'LOW' : 'ON GLIDE',
  };
}

export function gradeLandingOutcome(st, out) {
  const { mission: m, aircraft: ac } = st, fPct = Math.round(clamp((ac.fuel / ac.maxFuel) * 100, 0, 100));
  if (out.crashed) {
    return {
      grade: 'CRASH', cause: out.cause, score: Math.round(m.passedRings * 140),
      touchdownFpm: out.touchdownFpm, flareDeg: out.flareDeg, alignOffsetM: out.alignOffsetM,
      airframeDelta: -out.strutLoss, fuelLeftPct: fPct,
    };
  }
  const rR = m.totalRings > 0 ? m.passedRings / m.totalRings : 1;
  const land = Math.round(clamp(1600 - Math.max(0, Math.abs(out.touchdownFpm) - 180) * .45 - out.alignOffsetM * 18, 300, 1600));
  const sc = Math.round((m.score + land) * (.65 + .35 * rR)), fpm = Math.abs(out.touchdownFpm);
  const grade = sc >= 2700 && fpm < 260 && out.alignOffsetM < 4 ? 'S' : sc >= 2050 && fpm < 420 ? 'A' : sc >= 1350 ? 'B' : 'C';
  return {
    grade, cause: out.cause, score: sc, touchdownFpm: out.touchdownFpm,
    flareDeg: out.flareDeg, alignOffsetM: out.alignOffsetM, airframeDelta: -out.strutLoss, fuelLeftPct: fPct,
  };
}
