import { clamp } from '../core/mathUtils.js';
import { getRefitById } from './airframeRefits.js';
import { getAircraftById } from '../aircraft/aircraftCatalog.js';

export function computeFuelPayloadMetrics(fr, refitId, aid = 'heron') {
  const r = clamp(fr, .2, .9);
  const rf = getRefitById(refitId);
  const cr = getAircraftById(aid);
  const mf = 100 * rf.fuelCapMult * cr.fuelMult;
  const fu = Math.round(r * mf);
  const pk = Math.round((1 - r) * 420);
  const tm = Math.round(1480 + fu * 4.2 + pk);
  const climbFpm = Math.round((1350 * rf.thrustMult * cr.thrustMult * 1850) / tm);
  const stallSpeedKt = Math.round(cr.stallKt * Math.sqrt(tm / 1850));
  return {
    fuelPct: Math.round(r * 100),
    fuelUnits: fu,
    payloadKg: pk,
    totalMassKg: tm,
    rangeNm: Math.round(fu * 1.45),
    climbFpm,
    cargoBonusPct: Math.round((pk / 336) * 28),
    stallSpeedKt,
    enduranceMin: Math.round((fu / 100) * 34),
    withinMtow: tm <= 2350,
  };
}
