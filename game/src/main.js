export const GAME_TITLE = 'Meridian Wings: Archipelago Sorties';
import * as THREE from '../vendor/three.module.min.js';
import { stepFlightPhysics } from './flight/flightEnvelope.js';
import { cycleFlaps, toggleGear } from './flight/flapsGearDrag.js';
import { getMissionById, getNextMissionId } from './missions/missionRegistry.js';
import { stepRingGateTracker } from './missions/ringGateTracker.js';
import { evaluatePapiGlideslope, gradeLandingOutcome } from './missions/runwayApproachGrader.js';
import { applySortieDecisions } from './missions/sortieDecisions.js';
import { createMissionDirector } from './missions/missionDirector.js';
import { bindAtcRadioComms } from './cockpit/atcRadioComms.js';
import { createChaseCameraRig } from './camera/chaseCameraRig.js';
import { createCockpitCameraRig } from './camera/cockpitCameraRig.js';
import { createHangarOrbitCam } from './camera/hangarOrbitCam.js';
import { createTouchdownCrashCam } from './camera/touchdownCrashCam.js';
import { createCameraShakeJuice } from './camera/cameraShakeJuice.js';
import { createHangarLoadoutPlanner } from './progression/hangarLoadoutPlanner.js';
import { createPilotLogbook } from './progression/pilotLogbook.js';
import { createAudioEngine } from './audio/audioEngine.js';
import { createPropellerSynth } from './audio/propellerSynth.js';
import { createWindAndStallAlarms } from './audio/windAndStallAlarms.js';
import { createTouchdownCrashSfx } from './audio/touchdownCrashSfx.js';
import { createRadioBeepSynth } from './audio/radioBeepSynth.js';
import { createKeyboardFlightControls } from './input/keyboardFlightControls.js';
import { createMouseYokeController } from './input/mouseYokeController.js';
import { drawHud } from './ui/hudRenderer.js';
import { createTitleStartScreen } from './ui/titleStartScreen.js';
import { createHangarDispatchScreen } from './ui/hangarDispatchScreen.js';
import { createDebriefIncidentScreen } from './ui/debriefIncidentScreen.js';
import { createWorldCoordinator } from './world/worldCoordinator.js';
import { createProceduralPbrTextures } from './aircraft/proceduralPbrTextures.js';
import { createAircraftMaterials } from './aircraft/aircraftCatalog.js';
import { buildFuselageAssembly } from './aircraft/fuselageBuilder.js';
import { buildWingsAndControlSurfaces } from './aircraft/wingsControlSurfaces.js';
import { buildPropellerEngineRig } from './aircraft/propellerEngineRig.js';
import { buildLandingGearAssembly } from './aircraft/landingGearAssembly.js';
import { buildCockpitInterior3D } from './aircraft/cockpitInterior3D.js';
import { buildNavStrobeLights } from './aircraft/navStrobeLights.js';
import { createContrailsAndSmokeVfx } from './aircraft/contrailsAndSmokeVfx.js';
import { createCrashDebrisSparks } from './aircraft/crashDebrisSparks.js';
import { applyShotQuery } from './demo/shots.js';
import { createGameState } from './core/state.js';
import { createEventBus } from './core/eventBus.js';
import { createGameLoop } from './core/loop.js';

const glCanvas = document.getElementById('glCanvas');
const hudCanvas = document.getElementById('hudCanvas');
const uiRoot = document.getElementById('uiRoot');
const hudCtx = hudCanvas.getContext('2d');
const renderer = new THREE.WebGLRenderer({ canvas: glCanvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.shadowMap.enabled = true;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(54, 16 / 9, 0.25, 6500);
const state = createGameState(1);
const events = createEventBus();
const textures = createProceduralPbrTextures();
const world = createWorldCoordinator(scene, textures, state.seed);
const acMats = createAircraftMaterials();
const fuselage = buildFuselageAssembly(acMats);
const wings = buildWingsAndControlSurfaces(acMats);
const propRig = buildPropellerEngineRig(acMats, textures);
const gearRig = buildLandingGearAssembly(acMats);
const cockpit3D = buildCockpitInterior3D(acMats);
const navLights = buildNavStrobeLights();
const smokeVfx = createContrailsAndSmokeVfx(scene);
const sparkVfx = createCrashDebrisSparks(scene);
const aircraftGroup = new THREE.Group();
aircraftGroup.rotation.order = 'YXZ';
aircraftGroup.add(fuselage.group, wings.group, propRig.group, gearRig.group, cockpit3D.group, navLights.group);
scene.add(aircraftGroup);

const chaseCam = createChaseCameraRig();
const cockpitCam = createCockpitCameraRig();
const hangarCam = createHangarOrbitCam();
const debriefCam = createTouchdownCrashCam();
const shakeRig = createCameraShakeJuice();
const audio = createAudioEngine(state);
const propSynth = createPropellerSynth(audio);
const alarms = createWindAndStallAlarms(audio);
createTouchdownCrashSfx(audio, events);
createRadioBeepSynth(audio, events);

const planner = createHangarLoadoutPlanner(state);
const logbook = createPilotLogbook(state);
logbook.load();
const missionDirector = createMissionDirector(state, events);
missionDirector.bindModules({ getMissionById, stepRingGateTracker, evaluatePapiGlideslope, gradeLandingOutcome, applySortieDecisions });
bindAtcRadioComms(state, events);

let ringInfo = { activeRingObj: null, distanceM: 0, bearingDeg: 270 };
let papiInfo = { angleDeg: 4.0, lamps: ['W', 'W', 'R', 'R'], status: 'ON GLIDE' };
const syncScreens = () => {
  titleUi.setVisible(state.mode === 'title');
  hangarUi.setVisible(state.mode === 'hangar');
  debriefUi.setVisible(state.mode === 'debrief');
};
const launchMission = (id = state.loadout.missionId) => {
  missionDirector.startSortie(id);
  state.mode = 'flying';
  state.cameraMode = state.cameraMode === 'cockpit' ? 'cockpit' : 'chase';
  syncScreens();
};
const titleUi = createTitleStartScreen(uiRoot, {
  onStartFlight: () => { audio.unlock(); state.mode = 'flying'; syncScreens(); },
  onOpenHangar: () => { audio.unlock(); state.mode = 'hangar'; state.cameraMode = 'hangar'; syncScreens(); },
});
const hangarUi = createHangarDispatchScreen(uiRoot, state, planner, { onLaunch: () => { audio.unlock(); launchMission(); } });
const debriefUi = createDebriefIncidentScreen(uiRoot, state, {
  onNextSortie: () => { audio.unlock(); launchMission(getNextMissionId(state.mission.id)); },
  onRetry: () => { audio.unlock(); launchMission(state.mission.id); },
  onOpenHangar: () => { audio.unlock(); state.mode = 'hangar'; state.cameraMode = 'hangar'; syncScreens(); },
});
events.on('mission:ended', (debrief) => {
  logbook.recordOutcome(state.mission.id, debrief);
  if (debrief.grade === 'CRASH' || debrief.airframeDelta < 0) {
    sparkVfx.emitSparks(state.aircraft.x, state.aircraft.y - 1.2, state.aircraft.z, 12);
    shakeRig.addTrauma(0.75);
  }
  syncScreens();
});

const keyboard = createKeyboardFlightControls(state, {
  onUserInteract: () => audio.unlock(),
  onCycleFlaps: () => cycleFlaps(state.aircraft, events),
  onToggleGear: () => toggleGear(state.aircraft, events),
  onToggleCamera: () => { if (state.mode === 'flying' || state.mode === 'title') state.cameraMode = state.cameraMode === 'cockpit' ? 'chase' : 'cockpit'; },
  onToggleHangar: () => {
    if (state.mode === 'hangar') return launchMission();
    state.mode = 'hangar'; state.cameraMode = 'hangar';
    Object.assign(state.aircraft, { x: -95, y: 16.4, z: -36, yaw: 0.65, pitch: 0.02, roll: 0 });
    syncScreens();
  },
  onToggleMute: () => audio.toggleMute(),
  onSpaceAction: () => {
    if (state.mode === 'title') { state.mode = 'flying'; syncScreens(); }
    else if (state.mode === 'flying') state.mode = 'paused';
    else if (state.mode === 'paused') state.mode = 'flying';
    else if (state.mode === 'debrief') launchMission(getNextMissionId(state.mission.id));
  },
});
createMouseYokeController(glCanvas, state, () => audio.unlock());
const resize = () => {
  const w = window.innerWidth; const h = window.innerHeight;
  renderer.setSize(w, h, false); hudCanvas.width = w; hudCanvas.height = h;
  camera.aspect = w / Math.max(1, h); camera.updateProjectionMatrix();
};
window.addEventListener('resize', resize);
resize();
missionDirector.startSortie('canyonRingTrial');
state.mode = 'title';
const activeShot = applyShotQuery(state, { missionDirector, smokeVfx, sparkVfx });
syncScreens();

const loop = createGameLoop(
  (dt) => {
    state.elapsed += dt; state.frameCount++; keyboard.update(dt);
    if (state.mode === 'flying') {
      const outcome = activeShot ? null : stepFlightPhysics(state, dt, world, events);
      const res = missionDirector.updateMission(dt, outcome);
      ringInfo = res.ringInfo; papiInfo = res.papi;
    } else if (state.mode === 'title') {
      state.aircraft.x = 760 - Math.sin(state.elapsed * 0.08) * 40;
      state.aircraft.roll = 0.16 + Math.sin(state.elapsed * 0.6) * 0.04;
      state.aircraft.propAngle = (state.aircraft.propAngle + 42 * dt) % (Math.PI * 2);
      papiInfo = evaluatePapiGlideslope(state.aircraft);
    } else papiInfo = evaluatePapiGlideslope(state.aircraft);
    smokeVfx.update(state.aircraft, dt); sparkVfx.update(dt);
    propSynth.update(state.aircraft, state.mode === 'flying');
    alarms.update(state.aircraft, dt, state.mode === 'flying');
  },
  (dt) => {
    world.updateWorld(dt, state);
    const ac = state.aircraft;
    aircraftGroup.position.set(ac.x, ac.y, ac.z);
    aircraftGroup.rotation.set(ac.pitch, ac.yaw, -ac.roll);
    fuselage.rudderPivot.rotation.y = state.controls.yaw * 0.4;
    wings.updateSurfaces(ac, state.controls); propRig.update(ac); gearRig.update(ac.gearProgress);
    const inCockpit = state.cameraMode === 'cockpit';
    fuselage.group.visible = !inCockpit; cockpit3D.update(state.controls, inCockpit);
    navLights.update(state.elapsed, ac.gearDown, state.timeOfDay);
    const shake = shakeRig.update(ac, state.elapsed, dt);
    if (inCockpit) cockpitCam.update(camera, aircraftGroup, ac, shake);
    else if (state.cameraMode === 'hangar') hangarCam.update(camera, dt, activeShot === '3' ? 0.78 : null);
    else if (state.cameraMode === 'debrief') debriefCam.update(camera, ac);
    else { cockpitCam.resetUp(camera); chaseCam.update(camera, ac, shake, dt, state.frameCount < 3); }
    renderer.render(scene, camera);
    drawHud(hudCtx, hudCanvas.width, hudCanvas.height, state, ringInfo, papiInfo);
  },
);
if (typeof window !== 'undefined') window.__MERIDIAN = { state, launchMission, loop };
loop.renderImmediate(); loop.renderImmediate(); loop.start();
