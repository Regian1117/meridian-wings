export function getMissionById(id){
return MISSIONS.find(m=>m.id===id)||MISSIONS[0];
}
export function getNextMissionId(cur){
const i=MISSIONS.findIndex(m=>m.id===cur);
return MISSIONS[(i+1)%MISSIONS.length].id;
}
import{CANYON_RING_TRIAL,buildCanyonRings}from './canyonRingTrial.js';
import{NIGHT_HARBOR_APPROACH,buildNightHarborRings}from './nightHarborApproach.js';
import{ARCHIPELAGO_CARGO_RUN,buildCargoRunRings}from './archipelagoCargoRun.js';
import{CROSSWIND_ISLAND_LANDING,buildCrosswindRings}from './crosswindIslandLanding.js';
import{VOLCANO_THERMAL_SURVEY,buildVolcanoRings}from './volcanoThermalSurvey.js';
import{STORM_BEACON_RESCUE,buildStormRescueRings}from './stormBeaconRescue.js';
export const MISSIONS=[
{...CANYON_RING_TRIAL,goalType:'slalom',trainingSteps:['Climb & Trim','Bank Thru Gates','PAPI 2W2R Flare'],win:'Pass 8 canyon gates & land RWY 27',lose:'Crash or >1.5G breach',crewCall:'CREW: BANK 25° THRU CANYON GATES · WATCH SHEAR',buildRings:buildCanyonRings},
{...NIGHT_HARBOR_APPROACH,goalType:'bingoDivert',win:'Commit RWY 27 or divert on bingo fuel',lose:'Fuel flameout or night impact',crewCall:'CREW: BINGO FUEL · COMMIT RWY 27 OR DIVERT COVE',buildRings:buildNightHarborRings},
{...ARCHIPELAGO_CARGO_RUN,goalType:'cargoStol',win:'Haul heavy cargo & STOL stop RWY 27',lose:'Runway overrun or gear collapse',crewCall:'CREW: HEAVY PAYLOAD CG AFT · FULL FLAPS FINAL',buildRings:buildCargoRunRings},
{...CROSSWIND_ISLAND_LANDING,goalType:'crosswindCrab',win:'Hold 16kt crab & align RWY 27 center',lose:'Drift >18m or crosswind wingstrike',crewCall:'CREW: 16KT CROSSWIND · HOLD CRAB THEN KICK STRAIGHT',buildRings:buildCrosswindRings},
{...VOLCANO_THERMAL_SURVEY,goalType:'thermalGlide',win:'Ride caldera thermal & glide RWY 27',lose:'Off-field ditch or fuel exhaustion',crewCall:'CREW: LEAN MIX · RIDE CALDERA UPDRAFT HOME',buildRings:buildVolcanoRings},
{...STORM_BEACON_RESCUE,goalType:'wildfireDrop',win:'Drop water & land 1-engine RWY 27',lose:'Miss wildfire front or squall stall',crewCall:'CREW: WATER DROP ARMED · ENG-1 FEATHERED',buildRings:buildStormRescueRings},
];
export function listMissionSummaries(){
return MISSIONS.map(({id,code,title,timeOfDay,crosswindKt,goalType,win,lose,rings})=>({
id,code,title,timeOfDay,crosswindKt,goalType,win,lose,ringsCount:rings.length,
}));
}
