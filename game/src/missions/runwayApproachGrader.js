import { clamp, RAD_TO_DEG } from '../core/mathUtils.js';

export function evaluatePapiGlideslope(ac) {
  const papiX = 240;
  const papiY = 14.5;
  const dx = Math.max(12, ac.x - papiX);
  const dy = Math.max(0, ac.y - papiY);
  const angleDeg = Math.atan2(dy, dx) * RAD_TO_DEG;

  // Ideal 4.0 deg glideslope: [W, W, R, R]
  const thresholds = [3.0, 3.6, 4.4, 5.0];
  const lamps = thresholds.map((t) => (angleDeg >= t ? 'W' : 'R'));
  const status = angleDeg > 4.6 ? 'HIGH' : angleDeg < 3.4 ? 'LOW' : 'ON GLIDE';
  return { angleDeg: Number(angleDeg.toFixed(1)), lamps, status };
}

export function gradeLandingOutcome(state, outcome) {
  const { mission, aircraft: ac } = state;
  const ringRatio = mission.totalRings > 0 ? mission.passedRings / mission.totalRings : 1;

  if (outcome.crashed) {
    return {
      grade: 'CRASH',
      cause: outcome.cause,
      score: Math.round(mission.passedRings * 140),
      touchdownFpm: outcome.touchdownFpm,
      flareDeg: outcome.flareDeg,
      alignOffsetM: outcome.alignOffsetM,
      airframeDelta: -outcome.strutLoss,
      fuelLeftPct: Math.round(clamp((ac.fuel / ac.maxFuel) * 100, 0, 100)),
    };
  }

  const fpmPenalty = Math.max(0, Math.abs(outcome.touchdownFpm) - 180) * 0.45;
  const alignPenalty = outcome.alignOffsetM * 18;
  const landingScore = Math.round(clamp(1600 - fpmPenalty - alignPenalty, 300, 1600));
  const totalScore = Math.round((mission.score + landingScore) * (0.65 + 0.35 * ringRatio));

  const grade = totalScore >= 2700 && Math.abs(outcome.touchdownFpm) < 260 && outcome.alignOffsetM < 4
    ? 'S'
    : totalScore >= 2050 && Math.abs(outcome.touchdownFpm) < 420
      ? 'A'
      : totalScore >= 1350 ? 'B' : 'C';

  return {
    grade,
    cause: outcome.cause,
    score: totalScore,
    touchdownFpm: outcome.touchdownFpm,
    flareDeg: outcome.flareDeg,
    alignOffsetM: outcome.alignOffsetM,
    airframeDelta: -outcome.strutLoss,
    fuelLeftPct: Math.round(clamp((ac.fuel / ac.maxFuel) * 100, 0, 100)),
  };
}
