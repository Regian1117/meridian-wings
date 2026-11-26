import { clamp } from '../core/mathUtils.js';
import { getAircraftById } from '../aircraft/aircraftCatalog.js';

export function stepFuelBurnMixture(ac, loadout, dt, events) {
  const craft = getAircraftById(loadout.aircraftId);
  const auxBonus = (loadout.refitId === 'auxTanks' ? 1.35 : 1.0) * craft.fuelMult;
  ac.maxFuel = 100 * auxBonus;

  const mixtureEfficiency = clamp(1 - Math.max(0, ac.y) / 9000, 0.72, 1.0);
  const burnPerSec = (0.08 + Math.pow(ac.rpm, 1.3) * 0.34) * mixtureEfficiency;
  const prevFuel = ac.fuel;
  ac.fuel = Math.max(0, ac.fuel - burnPerSec * dt);

  const payloadKg = (1 - clamp(loadout.fuelRatio ?? 0.6, 0.2, 0.9)) * 420;
  ac.massKg = 1480 + ac.fuel * 4.2 + payloadKg;

  if (prevFuel > 15 && ac.fuel <= 15) events.emit('caution:lowFuel', { fuel: ac.fuel });
  if (prevFuel > 0 && ac.fuel <= 0) events.emit('engine:flameout', {});

  return {
    fuelPct: clamp((ac.fuel / ac.maxFuel) * 100, 0, 100),
    flameout: ac.fuel <= 0.01,
    burnRate: burnPerSec,
    massKg: ac.massKg,
  };
}
