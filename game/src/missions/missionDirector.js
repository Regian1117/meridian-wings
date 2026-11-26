export function createMissionDirector(state, events) {
  let registryRef = null;
  let trackerRef = null;
  let graderRef = null;
  let decisionsRef = null;

  function bindModules({ getMissionById, stepRingGateTracker, evaluatePapiGlideslope, gradeLandingOutcome, applySortieDecisions }) {
    registryRef = getMissionById;
    trackerRef = stepRingGateTracker;
    graderRef = { evaluatePapiGlideslope, gradeLandingOutcome };
    decisionsRef = applySortieDecisions;
  }

  function startSortie(missionId = state.loadout.missionId) {
    state.loadout.missionId = missionId;
    const def = registryRef(missionId);
    const ac = state.aircraft;

    ac.x = def.spawn.x; ac.y = def.spawn.y; ac.z = def.spawn.z;
    ac.yaw = def.spawn.yaw; ac.pitch = def.spawn.pitch; ac.roll = def.spawn.roll;
    ac.vx = -Math.sin(ac.yaw) * def.spawn.airspeed;
    ac.vy = Math.sin(ac.pitch) * def.spawn.airspeed;
    ac.vz = -Math.cos(ac.yaw) * def.spawn.airspeed;
    ac.airspeed = def.spawn.airspeed;
    ac.throttle = 0.72; ac.rpm = 0.76; ac.flapsStage = 1; ac.flapsDeg = 15;
    ac.gearDown = true; ac.gearProgress = 1; ac.brakes = false; ac.onGround = false;

    state.mission.id = def.id;
    state.mission.title = def.title;
    state.mission.rings = def.buildRings();
    state.mission.activeRing = 0;
    state.mission.passedRings = 0;
    state.mission.totalRings = state.mission.rings.length;
    state.mission.score = 0;
    state.mission.timer = 0;
    state.mission.phase = 'approach';
    state.mission.completed = false;
    state.mission.crashed = false;
    state.telemetryHistory = [];

    decisionsRef(state);
    state.atc.message = `TWR: CLEARED RWY 27 · XWIND ${state.weather.crosswindKt}KT`;
    state.atc.timer = 7;
    events.emit('mission:started', { mission: def });
  }

  function updateMission(dt, touchdownOutcome) {
    state.mission.timer += dt;
    if (state.atc.timer > 0) state.atc.timer = Math.max(0, state.atc.timer - dt);
    const ringInfo = trackerRef(state, events);
    const papi = graderRef.evaluatePapiGlideslope(state.aircraft);
    state.mission.papiLamps = papi.lamps;
    state.mission.glideslopeDeg = papi.angleDeg;

    if (touchdownOutcome && !state.mission.completed && !state.mission.crashed) {
      state.debrief = graderRef.gradeLandingOutcome(state, touchdownOutcome);
      state.mission.crashed = touchdownOutcome.crashed;
      state.mission.completed = !touchdownOutcome.crashed;
      state.mode = 'debrief';
      state.cameraMode = 'debrief';
      events.emit('mission:ended', state.debrief);
    }
    return { ringInfo, papi };
  }

  return { bindModules, startSortie, updateMission };
}
