export function createWorldCoordinator(scene, textures, seed = 1) {
  return buildWorld(scene, textures, seed);
}
import { createTimeOfDayLighting } from './timeOfDayLighting.js';
import { createSkyAtmosphereDome } from './skyAtmosphereDome.js';
import { createOceanSurface } from './oceanSurfaceShader.js';
import { createArchipelagoTerrain } from './archipelagoTerrain.js';
import { createVolcanoCaldera } from './volcanoCaldera.js';
import { createCanyonCliffs } from './canyonCliffs.js';
import { createIslandRunwayAirport } from './islandRunwayAirport.js';
import { createRunwayPapiLights } from './runwayPapiLights.js';
import { createCitySkylineDistrict } from './citySkylineDistrict.js';
import { createSuspensionBridge } from './suspensionBridge.js';
import { createHarborLighthouse } from './harborLighthouse.js';
import { createCumulusCloudLayers } from './cumulusCloudLayers.js';
import { createWeatherSquallSystem } from './weatherSquallSystem.js';
import { createTargetRingGates } from './targetRingGates.js';

function buildWorld(scene, textures, seed) {
  const lighting = createTimeOfDayLighting(scene);
  const sky = createSkyAtmosphereDome(scene);
  const ocean = createOceanSurface(scene);
  const terrain = createArchipelagoTerrain(scene, textures, seed);
  const volcano = createVolcanoCaldera(scene, textures, seed);
  const canyon = createCanyonCliffs(scene, textures, seed);
  const airport = createIslandRunwayAirport(scene, textures);
  const papiLights = createRunwayPapiLights(scene);
  const skyline = createCitySkylineDistrict(scene, textures, seed);
  const bridge = createSuspensionBridge(scene);
  const lighthouse = createHarborLighthouse(scene);
  const clouds = createCumulusCloudLayers(scene, seed);
  const squall = createWeatherSquallSystem(scene);
  const ringGates = createTargetRingGates(scene);

  let activeTime = '';
  let cachedPreset = null;

  function sampleGround(x, z) {
    const hBase = terrain.sampleHeight(x, z);
    const hVolc = volcano.sampleVolcano(x, z);
    const hCany = canyon.sampleCanyon(x, z);
    const onRunway = x >= -380 && x <= 320 && Math.abs(z) <= 19;
    const height = onRunway ? 14.25 : Math.max(0, hBase, hVolc, hCany);
    return { height, onRunway };
  }

  function updateWorld(dt, state) {
    if (state.timeOfDay !== activeTime) {
      activeTime = state.timeOfDay;
      cachedPreset = lighting.applyPreset(activeTime);
      skyline.update(cachedPreset.emissiveBoost);
      clouds.update(activeTime);
      bridge.update(activeTime);
    }
    sky.update(cachedPreset, activeTime, state.aircraft);
    ocean.update(state.elapsed, activeTime);
    volcano.update(state.elapsed);
    airport.update(state.elapsed, state.weather.crosswindKt);
    papiLights.update(state.mission.papiLamps, activeTime);
    lighthouse.update(state.elapsed);
    squall.update(state.aircraft, state.weather.squallIntensity, dt);
    ringGates.syncRings(state.mission.rings, state.mission.activeRing, state.elapsed);
  }

  return { sampleGround, updateWorld };
}
