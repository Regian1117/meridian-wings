import { clamp } from '../core/mathUtils.js';
import { getMissionById } from './missionRegistry.js';

export function applySortieDecisions(state) {
  const { loadout, aircraft: ac } = state;
  const mission = getMissionById(loadout.missionId);

  const timeOverride = loadout.timeMode && loadout.timeMode !== 'auto'
    ? loadout.timeMode
    : mission.timeOfDay;
  state.timeOfDay = timeOverride;

  const auxBonus = loadout.refitId === 'auxTanks' ? 1.35 : 1.0;
  ac.maxFuel = 100 * auxBonus;

  const sliderFuel = clamp(loadout.fuelRatio ?? 0.62, 0.2, 0.9) * ac.maxFuel;
  const missionCap = mission.id === 'volcanoThermalSurvey' ? Math.min(sliderFuel, 38) : sliderFuel;
  ac.fuel = Math.round(missionCap);

  const payloadKg = (1 - clamp(loadout.fuelRatio ?? 0.62, 0.2, 0.9)) * 420;
  ac.massKg = 1480 + ac.fuel * 4.2 + payloadKg;

  ac.airframe = 100;
  ac.strutHealth = 100;
  ac.wingHealth = 100;
  ac.engineHealth = 100;

  state.weather.crosswindKt = mission.crosswindKt;
  state.weather.squallIntensity = timeOverride === 'squall' ? 1 : mission.squallIntensity;
  state.weather.visibility = state.weather.squallIntensity > 0 ? 0.52 : 1.0;
}
