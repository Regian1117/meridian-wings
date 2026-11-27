export function getMissionById(id){
return MISSIONS.find(m=>m.id==id)||MISSIONS[0];
}
export function getNextMissionId(cur){
const i=MISSIONS.findIndex(m=>m.id==cur);
return MISSIONS[(i+1)%MISSIONS.length].id;
}
import{CANYON_RING_TRIAL as M1,buildCanyonRings as B1}from './canyonRingTrial.js';
import{NIGHT_HARBOR_APPROACH as M2,buildNightHarborRings as B2}from './nightHarborApproach.js';
import{ARCHIPELAGO_CARGO_RUN as M3,buildCargoRunRings as B3}from './archipelagoCargoRun.js';
import{CROSSWIND_ISLAND_LANDING as M4,buildCrosswindRings as B4}from './crosswindIslandLanding.js';
import{VOLCANO_THERMAL_SURVEY as M5,buildVolcanoRings as B5}from './volcanoThermalSurvey.js';
import{STORM_BEACON_RESCUE as M6,buildStormRescueRings as B6}from './stormBeaconRescue.js';
export const MISSIONS=[
[M1,'slalom','Pass 8 canyon gates & land RWY 27','Crash or >1.5G breach','CREW: BANK 25° THRU CANYON GATES · WATCH SHEAR',B1],
[M2,'bingoDivert','Commit RWY 27 or divert on bingo fuel','Fuel flameout or night impact','CREW: BINGO FUEL · COMMIT RWY 27 OR DIVERT COVE',B2],
[M3,'cargoStol','Haul heavy cargo & STOL stop RWY 27','Runway overrun or gear collapse','CREW: HEAVY PAYLOAD CG AFT · FULL FLAPS FINAL',B3],
[M4,'crosswindCrab','Hold 16kt crab & align RWY 27 center','Drift >18m or crosswind wingstrike','CREW: 16KT CROSSWIND · HOLD CRAB THEN KICK STRAIGHT',B4],
[M5,'thermalGlide','Ride caldera thermal & glide RWY 27','Off-field ditch or fuel exhaustion','CREW: LEAN MIX · RIDE CALDERA UPDRAFT HOME',B5],
[M6,'wildfireDrop','Drop water & land 1-engine RWY 27','Miss wildfire front or squall stall','CREW: WATER DROP ARMED · ENG-1 FEATHERED',B6],
].map(([m,goalType,win,lose,crewCall,buildRings])=>({...m,goalType,win,lose,crewCall,buildRings}));
export function listMissionSummaries(){
return MISSIONS;
}