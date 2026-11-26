export function createMissionDirector(state, events) {
  let reg = null, trk = null, grd = null, dec = null;
  function bindModules({ getMissionById, stepRingGateTracker, evaluatePapiGlideslope, gradeLandingOutcome, applySortieDecisions }) {
    reg = getMissionById; trk = stepRingGateTracker; grd = { evaluatePapiGlideslope, gradeLandingOutcome }; dec = applySortieDecisions;
  }
  function startSortie(missionId = state.loadout.missionId) {
    state.loadout.missionId = missionId;
    const def = reg(missionId), ac = state.aircraft, sp = def.spawn;
    ac.x = sp.x; ac.y = sp.y; ac.z = sp.z; ac.yaw = sp.yaw; ac.pitch = sp.pitch; ac.roll = sp.roll;
    ac.vx = -Math.sin(ac.yaw) * sp.airspeed; ac.vy = Math.sin(ac.pitch) * sp.airspeed; ac.vz = -Math.cos(ac.yaw) * sp.airspeed;
    ac.airspeed = sp.airspeed; ac.throttle = .72; ac.rpm = .76; ac.flapsStage = 1; ac.flapsDeg = 15;
    ac.gearDown = true; ac.gearProgress = 1; ac.brakes = false; ac.onGround = false;
    const m = state.mission;
    m.id = def.id; m.title = def.title; m.rings = def.buildRings(); m.activeRing = 0; m.passedRings = 0;
    m.totalRings = m.rings.length; m.score = 0; m.timer = 0; m.phase = 'approach'; m.completed = false; m.crashed = false;
    state.telemetryHistory = []; dec(state);
    state.atc.message = `TWR: CLEARED RWY 27 · XWIND ${state.weather.crosswindKt}KT`; state.atc.timer = 7;
    events.emit('mission:started', { mission: def });
  }
  function updateMission(dt, td) {
    const m = state.mission; m.timer += dt;
    if (state.atc.timer > 0) state.atc.timer = Math.max(0, state.atc.timer - dt);
    const ringInfo = trk(state, events), papi = grd.evaluatePapiGlideslope(state.aircraft);
    m.papiLamps = papi.lamps; m.glideslopeDeg = papi.angleDeg;
    if (td && !m.completed && !m.crashed) {
      state.debrief = grd.gradeLandingOutcome(state, td);
      m.crashed = td.crashed; m.completed = !td.crashed;
      state.mode = 'debrief'; state.cameraMode = 'debrief';
      events.emit('mission:ended', state.debrief);
    }
    return { ringInfo, papi };
  }
  return { bindModules, startSortie, updateMission };
}
