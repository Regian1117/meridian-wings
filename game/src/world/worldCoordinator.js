export function createWorldCoordinator(scene,textures,seed=1){
return buildWorld(scene,textures,seed);
}
import{createTimeOfDayLighting as TL}from './timeOfDayLighting.js';
import{createSkyAtmosphereDome as SK}from './skyAtmosphereDome.js';
import{createOceanSurface as OC}from './oceanSurfaceShader.js';
import{createArchipelagoTerrain as AT}from './archipelagoTerrain.js';
import{createVolcanoCaldera as VC}from './volcanoCaldera.js';
import{createCanyonCliffs as CC}from './canyonCliffs.js';
import{createIslandRunwayAirport as AP}from './islandRunwayAirport.js';
import{createRunwayPapiLights as PP}from './runwayPapiLights.js';
import{createCitySkylineDistrict as CT}from './citySkylineDistrict.js';
import{createSuspensionBridge as BR}from './suspensionBridge.js';
import{createHarborLighthouse as LH}from './harborLighthouse.js';
import{createCumulusCloudLayers as CL}from './cumulusCloudLayers.js';
import{createWeatherSquallSystem as SQ}from './weatherSquallSystem.js';
import{createTargetRingGates as TG}from './targetRingGates.js';
function buildWorld(sn,tx,sd){
const M=Math,lt=TL(sn),sky=SK(sn),oc=OC(sn),tr=AT(sn,tx,sd),vl=VC(sn,tx,sd),cn=CC(sn,tx,sd),ap=AP(sn,tx),pp=PP(sn,tx),ct=CT(sn,tx,sd),br=BR(sn),lh=LH(sn),cl=CL(sn,sd),sq=SQ(sn),rg=TG(sn);
let act='',pr=null;
function sg(x,z){
const r=x>=-390&&x<=345&&M.abs(z)<=26;
return{height:r?14.25:M.max(0,tr.sampleHeight(x,z),vl.sampleVolcano(x,z),cn.sampleCanyon(x,z)),onRunway:r};
}
function uw(dt,s){
const e=s.elapsed,m=s.mission,ac=s.aircraft,td=s.timeOfDay;
if(td!=act){act=td;pr=lt.applyPreset(act);ct.update(act,pr.emissiveBoost);cl.update(act);br.update(act);}
sky.update(pr,act,ac);oc.update(e,act);vl.update(e);ap.update(e,s.weather.crosswindKt);pp.update(m.papiLamps,act);
lh.update(e);sq.update(ac,s.weather.squallIntensity,dt,s);rg.syncRings(m.rings,m.activeRing,e,!!m.waypointOnly);
}
return{sampleGround:sg,updateWorld:uw};
}