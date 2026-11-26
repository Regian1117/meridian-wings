import { clamp } from '../core/mathUtils.js';
import { computeFuelPayloadMetrics } from './fuelPayloadTradeoff.js';

export function createHangarLoadoutPlanner(st) {
  function setMission(id) {
    st.loadout.missionId = id;
  }
  function setAircraft(id) {
    st.loadout.aircraftId = id;
  }
  function setTimeMode(tm) {
    st.loadout.timeMode = tm;
    if (tm !== 'auto') st.timeOfDay = tm;
  }
  function setFuelRatio(r) {
    st.loadout.fuelRatio = clamp(Number(r), .2, .9);
  }
  function setRefit(id) {
    st.loadout.refitId = id;
  }
  function getSummary() {
    const ld = st.loadout;
    return { ...ld, metrics: computeFuelPayloadMetrics(ld.fuelRatio, ld.refitId, ld.aircraftId) };
  }
  return {
    setMission,
    setAircraft,
    setTimeMode,
    setFuelRatio,
    setRefit,
    getSummary,
  };
}
