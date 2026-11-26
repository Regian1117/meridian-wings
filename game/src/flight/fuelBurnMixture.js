import { clamp } from '../core/mathUtils.js';
import { getAircraftById } from '../aircraft/aircraftCatalog.js';

export function stepFuelBurnMixture(ac, ld, dt, ev) {
  const cr = getAircraftById(ld.aircraftId);
  const aux = (ld.refitId === 'auxTanks' ? 1.35 : 1) * cr.fuelMult;
  ac.maxFuel = 100 * aux;
  const mix = clamp(1 - Math.max(0, ac.y) / 9000, .72, 1);
  const rate = (.08 + Math.pow(ac.rpm, 1.3) * .34) * mix;
  const prev = ac.fuel;
  ac.fuel = Math.max(0, ac.fuel - rate * dt);
  const pkg = (1 - clamp(ld.fuelRatio ?? .6, .2, .9)) * 420;
  ac.massKg = 1480 + ac.fuel * 4.2 + pkg;
  if (prev > 15 && ac.fuel <= 15) {
    ev.emit('caution:lowFuel', { fuel: ac.fuel });
  }
  if (prev > 0 && ac.fuel <= 0) {
    ev.emit('engine:flameout', {});
  }
  return {
    fuelPct: clamp((ac.fuel / ac.maxFuel) * 100, 0, 100),
    flameout: ac.fuel <= .01,
    burnRate: rate,
    massKg: ac.massKg,
  };
}
