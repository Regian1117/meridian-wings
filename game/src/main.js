export const GAME_TITLE='Meridian Wings: Archipelago Sorties';
import*as T from '../vendor/three.module.min.js';
import{stepFlightPhysics}from './flight/flightEnvelope.js';
import{cycleFlaps,toggleGear}from './flight/flapsGearDrag.js';
import{getMissionById,getNextMissionId}from './missions/missionRegistry.js';
import{stepRingGateTracker}from './missions/ringGateTracker.js';
import{evaluatePapiGlideslope,gradeLandingOutcome}from './missions/runwayApproachGrader.js';
import{applySortieDecisions,evaluateBingoDivertChoice}from './missions/sortieDecisions.js';
import{createMissionDirector}from './missions/missionDirector.js';
import{bindAtcRadioComms}from './cockpit/atcRadioComms.js';
import{createChaseCameraRig}from './camera/chaseCameraRig.js';
import{createCockpitCameraRig}from './camera/cockpitCameraRig.js';
import{createHangarOrbitCam}from './camera/hangarOrbitCam.js';
import{createTouchdownCrashCam}from './camera/touchdownCrashCam.js';
import{createCameraShakeJuice}from './camera/cameraShakeJuice.js';
import{createHangarLoadoutPlanner}from './progression/hangarLoadoutPlanner.js';
import{createPilotLogbook}from './progression/pilotLogbook.js';
import{createAudioEngine}from './audio/audioEngine.js';
import{createPropellerSynth}from './audio/propellerSynth.js';
import{createWindAndStallAlarms}from './audio/windAndStallAlarms.js';
import{createTouchdownCrashSfx}from './audio/touchdownCrashSfx.js';
import{createRadioBeepSynth}from './audio/radioBeepSynth.js';
import{createKeyboardFlightControls}from './input/keyboardFlightControls.js';
import{createMouseYokeController}from './input/mouseYokeController.js';
import{drawHud}from './ui/hudRenderer.js';
import{createTitleStartScreen}from './ui/titleStartScreen.js';
import{createHangarDispatchScreen}from './ui/hangarDispatchScreen.js';
import{createDebriefIncidentScreen}from './ui/debriefIncidentScreen.js';
import{createWorldCoordinator}from './world/worldCoordinator.js';
import{createProceduralPbrTextures}from './aircraft/proceduralPbrTextures.js';
import{createAircraftMaterials,syncAircraftMaterials}from './aircraft/aircraftCatalog.js';
import{buildFuselageAssembly}from './aircraft/fuselageBuilder.js';
import{buildWingsAndControlSurfaces}from './aircraft/wingsControlSurfaces.js';
import{buildPropellerEngineRig}from './aircraft/propellerEngineRig.js';
import{buildLandingGearAssembly}from './aircraft/landingGearAssembly.js';
import{buildCockpitInterior3D}from './aircraft/cockpitInterior3D.js';
import{buildNavStrobeLights}from './aircraft/navStrobeLights.js';
import{createContrailsAndSmokeVfx}from './aircraft/contrailsAndSmokeVfx.js';
import{createCrashDebrisSparks}from './aircraft/crashDebrisSparks.js';
import{loadFlightScenarioPreset}from './demo/shots.js';
import{createGameState}from './core/state.js';
import{createEventBus}from './core/eventBus.js';
import{createGameLoop}from './core/loop.js';
const CN='canyonRingTrial',H='hangar',F='flying',P='cockpit',D='debrief',B='title',M=Math;
const el=i=>document.getElementById(i),glC=el('glCanvas'),hC2=el('hudCanvas'),uiR=el('uiRoot'),hCtx=hC2.getContext('2d');
const ren=new T.WebGLRenderer({canvas:glC,antialias:true,powerPreference:'high-performance'});
ren.setPixelRatio(M.min(2,devicePixelRatio||1));ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.06;ren.shadowMap.enabled=true;
const scn=new T.Scene(),cam=new T.PerspectiveCamera(54,16/9,.25,6500),st=createGameState(1),ac=st.aircraft,ev=createEventBus(),tex=createProceduralPbrTextures();
st.hudMinimal=false;const wld=createWorldCoordinator(scn,tex,st.seed),mts=createAircraftMaterials(st.loadout.aircraftId,tex);
const[fus,wng,prp,ger,ckp,nav]=[buildFuselageAssembly(mts,tex),buildWingsAndControlSurfaces(mts,tex),buildPropellerEngineRig(mts,tex),buildLandingGearAssembly(mts),buildCockpitInterior3D(mts),buildNavStrobeLights(tex)];
const[smk,spk]=[createContrailsAndSmokeVfx(scn,tex),createCrashDebrisSparks(scn)],acG=new T.Group();
acG.rotation.order='YXZ';acG.add(fus.group,wng.group,prp.group,ger.group,ckp.group,nav.group);scn.add(acG);
const[cC,pC,hC,dC,shk]=[createChaseCameraRig(),createCockpitCameraRig(),createHangarOrbitCam(),createTouchdownCrashCam(),createCameraShakeJuice()];
const aud=createAudioEngine(st),U=()=>aud.unlock(),[pS,alm]=[createPropellerSynth(aud),createWindAndStallAlarms(aud)];
createTouchdownCrashSfx(aud,ev);createRadioBeepSynth(aud,ev);
const[pln,log,dir]=[createHangarLoadoutPlanner(st),createPilotLogbook(st),createMissionDirector(st,ev)];
log.load();dir.bindModules({getMissionById,stepRingGateTracker,evaluatePapiGlideslope,gradeLandingOutcome,applySortieDecisions});bindAtcRadioComms(st,ev);
let rI={activeRingObj:null,distanceM:0,bearingDeg:270},pI={angleDeg:4,lamps:['W','W','R','R'],status:'ON GLIDE'},cid='';
const sync=()=>{tU.setVisible(st.mode===B);hUi.setVisible(st.mode===H);dU.setVisible(st.mode===D);};
const goH=()=>{U();st.mode=st.cameraMode=H;sync();},msg=(t,d=4)=>{st.atc.message=t;st.atc.timer=d;},evB=(k,t)=>{if(evaluateBingoDivertChoice(ac,st.weather,k))msg(t);};
const launch=(id=st.loadout.missionId)=>{U();dir.startSortie(id);st.mode=F;st.cameraMode=st.cameraMode===P?P:'chase';sync();};
const tU=createTitleStartScreen(uiR,{onStartFlight:()=>launch(CN),onOpenHangar:goH});
const hUi=createHangarDispatchScreen(uiR,st,pln,{onLaunch:()=>launch()});
const dU=createDebriefIncidentScreen(uiR,st,pln,{onNextSortie:()=>launch(st.loadout.missionId),onRetry:()=>launch(st.mission.id),onOpenHangar:goH});
ev.on('mission:ended',d=>{log.recordOutcome(st.mission.id,d);if(d.grade==='CRASH'||d.airframeDelta<0){spk.emitSparks(ac.x,ac.y-1.2,ac.z,12);shk.addTrauma(.75);}sync();});
const kb=createKeyboardFlightControls(st,{
onUserInteract:U,onCycleFlaps:()=>cycleFlaps(ac,ev),onToggleGear:()=>toggleGear(ac,ev),
onToggleCamera:()=>{if(st.mode===F||st.mode===B)st.cameraMode=st.cameraMode===P?'chase':P;},
onToggleHudLayer:()=>{st.hudMinimal=!st.hudMinimal;},
onToggleHangar:()=>{if(st.mode===H)return launch();st.mode=st.cameraMode=H;Object.assign(ac,{x:-95,y:16.4,z:-36,yaw:.65,pitch:.02,roll:0});sync();},
onToggleMute:()=>aud.toggleMute(),onDeIce:()=>{ac.wingIcePct=0;msg('ANTI-ICE ON · WING CLEAR');},
onCommitRunway:()=>evB('commit','COMMITTED RWY 27'),onDivertCove:()=>evB('divert','DIVERTED HARBOR COVE'),
onSpaceAction:()=>{const m=st.mode;if(m===B)launch(CN);else if(m===F||m==='paused')st.mode=m===F?'paused':F;else if(m===D)launch(getNextMissionId(st.mission.id));},
});
createMouseYokeController(glC,st,U);
const rsz=()=>{const[w,h]=[innerWidth,innerHeight];ren.setSize(w,h,false);hC2.width=w;hC2.height=h;cam.aspect=w/M.max(1,h);cam.updateProjectionMatrix();};
addEventListener('resize',rsz);rsz();dir.startSortie(CN);st.mode=B;
const shot=loadFlightScenarioPreset(st,{missionDirector:dir,smokeVfx:smk,sparkVfx:spk});sync();
const syncCraft=()=>{if(st.loadout.aircraftId===cid)return;cid=st.loadout.aircraftId;syncAircraftMaterials(mts,cid);fus.setLivery?.(cid,tex);};syncCraft();
const loop=createGameLoop(
dt=>{
const fly=st.mode===F;st.elapsed+=dt;st.frameCount++;kb.update(dt);
if(fly){const r=dir.updateMission(dt,shot?null:stepFlightPhysics(st,dt,wld,ev));rI=r.ringInfo;pI=r.papi;}
else{if(st.mode===B){ac.x=760-M.sin(st.elapsed*.08)*40;ac.roll=.16+M.sin(st.elapsed*.6)*.04;ac.propAngle=(ac.propAngle+42*dt)%(M.PI*2);}pI=evaluatePapiGlideslope(ac);}
smk.update(ac,dt,Boolean(shot));spk.update(dt);pS.update(ac,fly);alm.update(ac,dt,fly);
},
dt=>{
syncCraft();wld.updateWorld(dt,st);const inC=st.cameraMode===P,tw=st.loadout.aircraftId==='albatross';
acG.position.set(ac.x,ac.y,ac.z);acG.rotation.set(ac.pitch,ac.yaw,-ac.roll);
fus.rudderPivot.rotation.y=st.controls.yaw*.4;wng.updateSurfaces(ac,st.controls);wng.setTwinMode?.(tw&&!inC,ac.propAngle,Boolean(ac.engine1Out));prp.update(ac,inC,tw);ger.update(ac.gearProgress);
fus.group.visible=!inC;ckp.update(st.controls,inC);nav.update(st.elapsed,ac.gearDown,st.timeOfDay);
const sk=shk.update(ac,st.elapsed,dt);
if(inC)pC.update(cam,acG,ac,sk);
else if(st.cameraMode===H)hC.update(cam,dt,shot==='3'?.78:null);
else if(st.cameraMode===D)dC.update(cam,ac);
else{pC.resetUp(cam);cC.update(cam,ac,sk,dt,st.frameCount<3);}
ren.render(scn,cam);drawHud(hCtx,hC2.width,hC2.height,st,rI,pI);
},
);
if(globalThis.window)window.__MERIDIAN={state:st,launchMission:launch,loop};
loop.renderImmediate();loop.renderImmediate();loop.start();
