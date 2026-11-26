export function applyShotQuery(state, deps) {
  return runShotSetup(state, deps);
}
function runShotSetup(st, { missionDirector: dir, smokeVfx: smk, sparkVfx: spk }) {
  const q = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : ''), shot = q.get('shot');
  st.seed = Number(q.get('seed')) || 1;
  if (!shot) return null;
  const ac = st.aircraft, m = st.mission;
  if (shot === '1') {
    dir.startSortie('canyonRingTrial'); st.mode = 'flying'; st.cameraMode = 'chase'; st.timeOfDay = 'golden';
    Object.assign(ac, { x: 472, y: 34, z: 72, yaw: 1.32, pitch: -.04, roll: -.16, airspeed: 58, throttle: .68, rpm: .78, propAngle: .65, flapsStage: 1, flapsDeg: 20, gearDown: true, gearProgress: 1, airframe: 96, peakG: 1.1 });
    m.waypointOnly = false; m.activeRing = m.passedRings = 6;
    for (let i = 0; i < 6; i++) m.rings[i].passed = true;
    Object.assign(m.rings[6], { x: 355, y: 23, z: 0, radius: 14, passed: false });
    m.rings[7].passed = true;
    st.weather.crosswindKt = 12; st.atc.message = 'Heron-4, RWY 27 clear, 12kt'; st.atc.timer = 10; smk.seedContrails(ac);
  } else if (shot === '2') {
    dir.startSortie('nightHarborApproach'); st.mode = 'flying'; st.cameraMode = 'cockpit'; st.timeOfDay = 'twilight';
    Object.assign(ac, { x: 540, y: 37.5, z: 4, yaw: 1.57, pitch: -.045, roll: 0, airspeed: 44, throttle: .64, rpm: .74, propAngle: .72, flapsStage: 1, flapsDeg: 15, gearDown: true, gearProgress: 1 });
    m.waypointOnly = true; m.activeRing = m.passedRings = 2; for (let i = 0; i < 2; i++) m.rings[i].passed = true;
    st.atc.message = 'Heron-4, corridor clear, RWY 27'; st.atc.timer = 10;
  } else if (shot === '3') {
    dir.startSortie('stormBeaconRescue'); st.mode = 'flying'; st.cameraMode = 'chase'; st.timeOfDay = 'squall';
    Object.assign(ac, { x: 245, y: 58, z: 265, yaw: -.68, pitch: -.04, roll: .3, airspeed: 54, throttle: .76, rpm: .82, propAngle: .52, flapsStage: 1, flapsDeg: 15, gearDown: true, gearProgress: 1, airframe: 92, peakG: 1.3 });
    st.weather.squallIntensity = 1; st.weather.crosswindKt = 18;
    m.waypointOnly = false; m.activeRing = m.passedRings = 2;
    [0, 1, 4, 5].forEach((i) => { if (m.rings[i]) m.rings[i].passed = true; });
    Object.assign(m.rings[2], { x: 395, y: 54, z: 75, radius: 16, passed: false });
    Object.assign(m.rings[3], { x: 505, y: 52, z: -65, radius: 16, passed: false });
    st.atc.message = 'Heron-4, squall 18kt, bay rescue'; st.atc.timer = 10; smk.seedContrails(ac);
  } else if (shot === '4') {
    dir.startSortie('crosswindIslandLanding'); st.mode = 'debrief'; st.cameraMode = 'debrief'; st.timeOfDay = 'golden';
    Object.assign(ac, { x: 225, y: 16.4, z: 1.2, yaw: Math.PI / 2, pitch: .025, roll: 0, airspeed: 26, onGround: true, onRunway: true, gearDown: true, gearProgress: 1, airframe: 84, strutHealth: 58, fuel: 18 });
    m.waypointOnly = true; m.passedRings = m.rings.length; m.rings.forEach((r) => { r.passed = true; });
    st.telemetryHistory = [{ t: 0, altFt: 430, idealAltFt: 410 }, { t: 8, altFt: 265, idealAltFt: 245 }, { t: 16, altFt: 92, idealAltFt: 88 }, { t: 20, altFt: 54, idealAltFt: 54 }];
    st.debrief = { grade: 'A', cause: 'HARD STRUT TOUCHDOWN (-290 FPM)', touchdownFpm: -290, flareDeg: 1.4, alignOffsetM: 1.8, airframeDelta: -16, fuelLeftPct: 18, score: 2540 };
    smk.spawnTireSmoke(238, 14.3, 1.2, 8); smk.seedWearSmoke(ac); spk.emitSparks(228, 14.6, 1.8, 14);
  }
  return shot;
}
