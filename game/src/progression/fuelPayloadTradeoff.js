import { clamp } from '../core/mathUtils.js';
import { getRefitById } from './airframeRefits.js';

export function computeFuelPayloadMetrics(fuelRatio, refitId) {
  const ratio = clamp(fuelRatio, 0.2, 0.9);
  const refit = getRefitById(refitId);
  const maxFuel = 100 * refit.fuelCapMult;
  const fuelUnits = Math.round(ratio * maxFuel);
  const payloadKg = Math.round((1 - ratio) * 420);
  const totalMassKg = Math.round(1480 + fuelUnits * 4.2 + payloadKg);
  const rangeNm = Math.round(fuelUnits * 1.45);
  const climbFpm = Math.round((1350 * refit.thrustMult * 1850) / totalMassKg);
  const cargoBonusPct = Math.round((payloadKg / 336) * 28);
  const stallSpeedKt = Math.round(46 * Math.sqrt(totalMassKg / 1850));
  const enduranceMin = Math.round((fuelUnits / 100) * 34);
  const maxTakeoffWeightKg = 2350;

  return {
    fuelPct: Math.round(ratio * 100),
    fuelUnits,
    payloadKg,
    totalMassKg,
    rangeNm,
    climbFpm,
    cargoBonusPct,
    stallSpeedKt,
    enduranceMin,
    withinMtow: totalMassKg <= maxTakeoffWeightKg,
  };
}
