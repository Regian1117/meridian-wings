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

const el = (id) => document.getElementById(id), glC = el('glCanvas'), hudC = el('hudCanvas'), uiR = el('uiRoot'), hCtx = hudC.getContext('2d');
const ren = new THREE.WebGLRenderer({ canvas: glC, antialias: true, powerPreference: 'high-performance' });
ren.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); ren.toneMapping = THREE.ACESFilmicToneMapping; ren.toneMappingExposure = 1.06; ren.shadowMap.enabled = true;
const scn = new THREE.Scene(), cam = new THREE.PerspectiveCamera(54, 16 / 9, .25, 6500), st = createGameState(1), ev = createEventBus(), tex = createProceduralPbrTextures();
const wld = createWorldCoordinator(scn, tex, st.seed), mts = createAircraftMaterials();
const [fus, wng, prp, ger, ckp, nav] = [buildFuselageAssembly(mts, tex), buildWingsAndControlSurfaces(mts), buildPropellerEngineRig(mts, tex), buildLandingGearAssembly(mts), buildCockpitInterior3D(mts), buildNavStrobeLights(tex)];
const [smk, spk] = [createContrailsAndSmokeVfx(scn, tex), createCrashDebrisSparks(scn)], acG = new THREE.Group();
acG.rotation.order = 'YXZ'; acG.add(fus.group, wng.group, prp.group, ger.group, ckp.group, nav.group); scn.add(acG);
const [cC, pC, hC, dC, shk] = [createChaseCameraRig(), createCockpitCameraRig(), createHangarOrbitCam(), createTouchdownCrashCam(), createCameraShakeJuice()];
const aud = createAudioEngine(st), [pS, alm] = [createPropellerSynth(aud), createWindAndStallAlarms(aud)];
createTouchdownCrashSfx(aud, ev); createRadioBeepSynth(aud, ev);
const [pln, log, dir] = [createHangarLoadoutPlanner(st), createPilotLogbook(st), createMissionDirector(st, ev)];
log.load(); dir.bindModules({ getMissionById, stepRingGateTracker, evaluatePapiGlideslope, gradeLandingOutcome, applySortieDecisions }); bindAtcRadioComms(st, ev);
let rI = { activeRingObj: null, distanceM: 0, bearingDeg: 270 }, pI = { angleDeg: 4, lamps: ['W', 'W', 'R', 'R'], status: 'ON GLIDE' };
const sync = () => { tU.setVisible(st.mode === 'title'); hU.setVisible(st.mode === 'hangar'); dU.setVisible(st.mode === 'debrief'); };
const launch = (id = st.loadout.missionId) => { dir.startSortie(id); st.mode = 'flying'; st.cameraMode = st.cameraMode === 'cockpit' ? 'cockpit' : 'chase'; sync(); };
const tU = createTitleStartScreen(uiR, { onStartFlight: () => { aud.unlock(); st.mode = 'flying'; sync(); }, onOpenHangar: () => { aud.unlock(); st.mode = 'hangar'; st.cameraMode = 'hangar'; sync(); } });
const hU = createHangarDispatchScreen(uiR, st, pln, { onLaunch: () => { aud.unlock(); launch(); } });
const dU = createDebriefIncidentScreen(uiR, st, pln, { onNextSortie: () => { aud.unlock(); launch(st.loadout.missionId); }, onRetry: () => { aud.unlock(); launch(st.mission.id); }, onOpenHangar: () => { aud.unlock(); st.mode = 'hangar'; st.cameraMode = 'hangar'; sync(); } });
ev.on('mission:ended', (d) => { log.recordOutcome(st.mission.id, d); if (d.grade === 'CRASH' || d.airframeDelta < 0) { spk.emitSparks(st.aircraft.x, st.aircraft.y - 1.2, st.aircraft.z, 12); shk.addTrauma(.75); } sync(); });
const kb = createKeyboardFlightControls(st, {
  onUserInteract: () => aud.unlock(), onCycleFlaps: () => cycleFlaps(st.aircraft, ev), onToggleGear: () => toggleGear(st.aircraft, ev),
  onToggleCamera: () => { if (st.mode === 'flying' || st.mode === 'title') st.cameraMode = st.cameraMode === 'cockpit' ? 'chase' : 'cockpit'; },
  onToggleHangar: () => { if (st.mode === 'hangar') return launch(); st.mode = 'hangar'; st.cameraMode = 'hangar'; Object.assign(st.aircraft, { x: -95, y: 16.4, z: -36, yaw: .65, pitch: .02, roll: 0 }); sync(); },
  onToggleMute: () => aud.toggleMute(),
  onSpaceAction: () => { const m = st.mode; if (m === 'title') { st.mode = 'flying'; sync(); } else if (m === 'flying') st.mode = 'paused'; else if (m === 'paused') st.mode = 'flying'; else if (m === 'debrief') launch(getNextMissionId(st.mission.id)); },
});
createMouseYokeController(glC, st, () => aud.unlock());
const rsz = () => { const [w, h] = [window.innerWidth, window.innerHeight]; ren.setSize(w, h, false); hudC.width = w; hudC.height = h; cam.aspect = w / Math.max(1, h); cam.updateProjectionMatrix(); };
window.addEventListener('resize', rsz); rsz(); dir.startSortie('canyonRingTrial'); st.mode = 'title';
const shot = applyShotQuery(st, { missionDirector: dir, smokeVfx: smk, sparkVfx: spk }); sync();
const loop = createGameLoop(
  (dt) => {
    const ac = st.aircraft, fly = st.mode === 'flying'; st.elapsed += dt; st.frameCount++; kb.update(dt);
    if (fly) { const r = dir.updateMission(dt, shot ? null : stepFlightPhysics(st, dt, wld, ev)); rI = r.ringInfo; pI = r.papi; }
    else { if (st.mode === 'title') { ac.x = 760 - Math.sin(st.elapsed * .08) * 40; ac.roll = .16 + Math.sin(st.elapsed * .6) * .04; ac.propAngle = (ac.propAngle + 42 * dt) % (Math.PI * 2); } pI = evaluatePapiGlideslope(ac); }
    smk.update(ac, dt, Boolean(shot)); spk.update(dt); pS.update(ac, fly); alm.update(ac, dt, fly);
  },
  (dt) => {
    wld.updateWorld(dt, st); const ac = st.aircraft, inC = st.cameraMode === 'cockpit';
    acG.position.set(ac.x, ac.y, ac.z); acG.rotation.set(ac.pitch, ac.yaw, -ac.roll);
    fus.rudderPivot.rotation.y = st.controls.yaw * .4; wng.updateSurfaces(ac, st.controls); prp.update(ac, inC); ger.update(ac.gearProgress);
    fus.group.visible = !inC; ckp.update(st.controls, inC); nav.update(st.elapsed, ac.gearDown, st.timeOfDay);
    const sk = shk.update(ac, st.elapsed, dt);
    if (inC) pC.update(cam, acG, ac, sk);
    else if (st.cameraMode === 'hangar') hC.update(cam, dt, shot === '3' ? .78 : null);
    else if (st.cameraMode === 'debrief') dC.update(cam, ac);
    else { pC.resetUp(cam); cC.update(cam, ac, sk, dt, st.frameCount < 3); }
    ren.render(scn, cam); drawHud(hCtx, hudC.width, hudC.height, st, rI, pI);
  },
);
if (typeof window !== 'undefined') window.__MERIDIAN = { state: st, launchMission: launch, loop };
loop.renderImmediate(); loop.renderImmediate(); loop.start();
