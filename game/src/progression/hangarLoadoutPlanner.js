import { clamp } from '../core/mathUtils.js';
import { computeFuelPayloadMetrics } from './fuelPayloadTradeoff.js';

export function createHangarLoadoutPlanner(state) {
  function setMission(missionId) {
    state.loadout.missionId = missionId;
  }

  function setAircraft(aircraftId) {
    state.loadout.aircraftId = aircraftId;
  }

  function setTimeMode(timeMode) {
    state.loadout.timeMode = timeMode;
    if (timeMode !== 'auto') state.timeOfDay = timeMode;
  }

  function setFuelRatio(ratio) {
    state.loadout.fuelRatio = clamp(Number(ratio), 0.2, 0.9);
  }

  function setRefit(refitId) {
    state.loadout.refitId = refitId;
  }

  function getSummary() {
    const metrics = computeFuelPayloadMetrics(state.loadout.fuelRatio, state.loadout.refitId, state.loadout.aircraftId);
    return { ...state.loadout, metrics };
  }

  return { setMission, setAircraft, setTimeMode, setFuelRatio, setRefit, getSummary };
}
