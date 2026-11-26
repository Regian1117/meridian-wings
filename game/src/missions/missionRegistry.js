export function getMissionById(id) {
  return MISSIONS.find((m) => m.id === id) || MISSIONS[0];
}
export function getNextMissionId(cur) {
  const i = MISSIONS.findIndex((m) => m.id === cur);
  return MISSIONS[(i + 1) % MISSIONS.length].id;
}
import { CANYON_RING_TRIAL, buildCanyonRings } from './canyonRingTrial.js';
import { NIGHT_HARBOR_APPROACH, buildNightHarborRings } from './nightHarborApproach.js';
import { ARCHIPELAGO_CARGO_RUN, buildCargoRunRings } from './archipelagoCargoRun.js';
import { CROSSWIND_ISLAND_LANDING, buildCrosswindRings } from './crosswindIslandLanding.js';
import { VOLCANO_THERMAL_SURVEY, buildVolcanoRings } from './volcanoThermalSurvey.js';
import { STORM_BEACON_RESCUE, buildStormRescueRings } from './stormBeaconRescue.js';

export const MISSIONS = [
  { ...CANYON_RING_TRIAL, buildRings: buildCanyonRings },
  { ...NIGHT_HARBOR_APPROACH, buildRings: buildNightHarborRings },
  { ...ARCHIPELAGO_CARGO_RUN, buildRings: buildCargoRunRings },
  { ...CROSSWIND_ISLAND_LANDING, buildRings: buildCrosswindRings },
  { ...VOLCANO_THERMAL_SURVEY, buildRings: buildVolcanoRings },
  { ...STORM_BEACON_RESCUE, buildRings: buildStormRescueRings },
];

export function listMissionSummaries() {
  return MISSIONS.map(({ id, code, title, timeOfDay, crosswindKt, rings }) => ({
    id, code, title, timeOfDay, crosswindKt, ringsCount: rings.length,
  }));
}
