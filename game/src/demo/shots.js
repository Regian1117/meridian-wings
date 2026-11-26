export function applyShotQuery(state, deps) {
  return runShotSetup(state, deps);
}
import { getMissionById } from '../missions/missionRegistry.js';

function runShotSetup(state, { missionDirector, smokeVfx, sparkVfx }) {
  const params = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '');
  const shot = params.get('shot');
  const seed = Number(params.get('seed')) || 1;
  state.seed = seed;
  if (!shot) return null;

  if (shot === '1') {
    missionDirector.startSortie('canyonRingTrial');
    state.mode = 'flying';
    state.cameraMode = 'chase';
    state.timeOfDay = 'golden';
    const ac = state.aircraft;
    ac.x = 735; ac.y = 49; ac.z = 16;
    ac.yaw = 1.48; ac.pitch = -0.03; ac.roll = 0.22;
    ac.airspeed = 58; ac.throttle = 0.78; ac.rpm = 0.82; ac.propAngle = 0.65;
    ac.flapsStage = 1; ac.flapsDeg = 15; ac.gearDown = true; ac.gearProgress = 1;
    state.mission.activeRing = 5; state.mission.passedRings = 5;
    for (let i = 0; i < 5; i++) state.mission.rings[i].passed = true;
    state.atc.message = 'TWR: CLEARED RWY 27 · XWIND 12KT';
    state.atc.timer = 10;
  } else if (shot === '2') {
    missionDirector.startSortie('nightHarborApproach');
    state.mode = 'flying';
    state.cameraMode = 'cockpit';
    state.timeOfDay = 'twilight';
    const ac = state.aircraft;
    ac.x = 610; ac.y = 88; ac.z = -318;
    ac.yaw = 1.24; ac.pitch = -0.03; ac.roll = -0.09;
    ac.airspeed = 55; ac.throttle = 0.72; ac.rpm = 0.78; ac.propAngle = 0.72;
    ac.flapsStage = 1; ac.flapsDeg = 15; ac.gearDown = true; ac.gearProgress = 1;
    state.mission.activeRing = 2; state.mission.passedRings = 2;
    for (let i = 0; i < 2; i++) state.mission.rings[i].passed = true;
    state.atc.message = 'APP: PORT MERIDIAN VIS 10 · INTERCEPT RWY 27';
    state.atc.timer = 10;
  } else if (shot === '3') {
    const def = getMissionById('canyonRingTrial');
    state.mode = 'hangar';
    state.cameraMode = 'hangar';
    state.timeOfDay = 'golden';
    state.mission.title = def.title;
    const ac = state.aircraft;
    ac.x = -95; ac.y = 16.4; ac.z = -36;
    ac.yaw = 0.65; ac.pitch = 0.02; ac.roll = 0;
    ac.gearDown = true; ac.gearProgress = 1; ac.rpm = 0.1;
  } else if (shot === '4') {
    missionDirector.startSortie('crosswindIslandLanding');
    state.mode = 'debrief';
    state.cameraMode = 'debrief';
    state.timeOfDay = 'golden';
    const ac = state.aircraft;
    ac.x = 148; ac.y = 16.4; ac.z = 1.8;
    ac.yaw = Math.PI / 2; ac.pitch = 0.025; ac.roll = 0;
    ac.airspeed = 26; ac.onGround = true; ac.onRunway = true;
    ac.gearDown = true; ac.gearProgress = 1; ac.airframe = 84; ac.strutHealth = 58;
    ac.fuel = 18;
    state.mission.passedRings = 6;
    state.telemetryHistory = [
      { t: 0, altFt: 430, idealAltFt: 410 }, { t: 4, altFt: 350, idealAltFt: 330 },
      { t: 8, altFt: 265, idealAltFt: 245 }, { t: 12, altFt: 162, idealAltFt: 158 },
      { t: 16, altFt: 92, idealAltFt: 88 }, { t: 20, altFt: 54, idealAltFt: 54 },
    ];
    state.debrief = {
      grade: 'A', cause: 'HARD STRUT TOUCHDOWN (-290 FPM)',
      touchdownFpm: -290, flareDeg: 1.4, alignOffsetM: 1.8,
      airframeDelta: -16, fuelLeftPct: 18, score: 2540,
    };
    smokeVfx.spawnTireSmoke(164, 14.3, 1.8, 10);
    sparkVfx.emitSparks(152, 14.6, 2.2, 14);
  }
  return shot;
}
