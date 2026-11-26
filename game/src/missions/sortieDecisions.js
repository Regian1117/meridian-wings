import { clamp } from '../core/mathUtils.js';
import { getMissionById } from './missionRegistry.js';

export function applySortieDecisions(st) {
  const { loadout: ld, aircraft: ac } = st;
  const m = getMissionById(ld.missionId);
  const tm = ld.timeMode && ld.timeMode !== 'auto' ? ld.timeMode : m.timeOfDay;
  st.timeOfDay = tm;
  ac.maxFuel = 100 * (ld.refitId === 'auxTanks' ? 1.35 : 1);
  const sf = clamp(ld.fuelRatio ?? .62, .2, .9) * ac.maxFuel;
  ac.fuel = Math.round(m.id === 'volcanoThermalSurvey' ? Math.min(sf, 38) : sf);
  const pkg = (1 - clamp(ld.fuelRatio ?? .62, .2, .9)) * 420;
  ac.massKg = 1480 + ac.fuel * 4.2 + pkg;
  ac.airframe = 100;
  ac.strutHealth = 100;
  ac.wingHealth = 100;
  ac.engineHealth = 100;
  st.weather.crosswindKt = m.crosswindKt;
  st.weather.squallIntensity = tm === 'squall' ? 1 : m.squallIntensity;
  st.weather.visibility = st.weather.squallIntensity > 0 ? .52 : 1;
  if (!st.weather.frontEtaSec) {
    st.weather.frontEtaSec = 158;
  }
  return m;
}
