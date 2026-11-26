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

function buildWorld(scene, tex, seed) {
  const lt = createTimeOfDayLighting(scene), sky = createSkyAtmosphereDome(scene), ocn = createOceanSurface(scene);
  const ter = createArchipelagoTerrain(scene, tex, seed), vol = createVolcanoCaldera(scene, tex, seed), can = createCanyonCliffs(scene, tex, seed);
  const apt = createIslandRunwayAirport(scene, tex), papi = createRunwayPapiLights(scene, tex), cty = createCitySkylineDistrict(scene, tex, seed);
  const brg = createSuspensionBridge(scene), lgt = createHarborLighthouse(scene), cld = createCumulusCloudLayers(scene, seed);
  const sq = createWeatherSquallSystem(scene), rng = createTargetRingGates(scene);
  let act = '', pr = null;
  function sampleGround(x, z) {
    const onRunway = x >= -380 && x <= 320 && Math.abs(z) <= 19;
    return { height: onRunway ? 14.25 : Math.max(0, ter.sampleHeight(x, z), vol.sampleVolcano(x, z), can.sampleCanyon(x, z)), onRunway };
  }
  function updateWorld(dt, s) {
    if (s.timeOfDay !== act) {
      act = s.timeOfDay; pr = lt.applyPreset(act); cty.update(act, pr.emissiveBoost); cld.update(act); brg.update(act);
    }
    sky.update(pr, act, s.aircraft); ocn.update(s.elapsed, act); vol.update(s.elapsed);
    apt.update(s.elapsed, s.weather.crosswindKt); papi.update(s.mission.papiLamps, act);
    lgt.update(s.elapsed); sq.update(s.aircraft, s.weather.squallIntensity, dt, s);
    rng.syncRings(s.mission.rings, s.mission.activeRing, s.elapsed, Boolean(s.mission.waypointOnly));
  }
  return { sampleGround, updateWorld };
}
