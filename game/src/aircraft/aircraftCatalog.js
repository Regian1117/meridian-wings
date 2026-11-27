import*as T from '../../vendor/three.module.min.js';

export const FLEET_AIRCRAFT=[
['heron','MW-04','MW-04 Heron','UTILITY',1,1,1,52,0xf4f6f8,0x1b2b48,0xdc2626,'#dc2626'],
['albatross','MW-08','MW-08 Albatross','TWIN',1.12,.96,1.25,56,0x1e3a5f,0x0f294a,0xf59e0b,'#2563eb'],
['condor','MW-12','MW-12 Condor','STOL',.96,1.18,.95,44,0x14532d,0x0c3820,0xea580c,'#16a34a'],
['petrel','MW-16','MW-16 Petrel','SCOUT',1.08,1.06,1.1,49,0x334155,0x0f172a,0x38bdf8,'#0ea5e9'],
].map(([id,code,name,tag,thrustMult,liftMult,fuelMult,stallKt,base,navy,accent,bar])=>({
id,code,name,tag,thrustMult,liftMult,fuelMult,stallKt,base,navy,accent,bar,
}));
export function getAircraftById(id){
return FLEET_AIRCRAFT.find(a=>a.id===id)||FLEET_AIRCRAFT[0];
}
export function createAircraftMaterials(id='heron',tex=null){
const cr=getAircraftById(id),SM=T.MeshStandardMaterial;
const std=(color,roughness,metalness,map=null)=>new SM({color,roughness,metalness,map});
return{
ivory:std(cr.base,.34,.18,tex?.fuselageSkin||null),
navy:std(cr.navy,.38,.24),
vermilion:std(cr.accent,.32,.2),
gunmetal:std(0x1e293b,.55,.5),
canopy:new SM({color:0x38bdf8,roughness:.12,metalness:.65,transparent:!0,opacity:.72}),
};
}
export function syncAircraftMaterials(mats,id='heron'){
const cr=getAircraftById(id);
mats.vermilion.color.setHex(cr.accent);
mats.ivory.color.setHex(cr.base);
mats.navy.color.setHex(cr.navy);
}
