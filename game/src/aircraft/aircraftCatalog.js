import*as T from '../../vendor/three.module.min.js';

export const FLEET_AIRCRAFT=[
{id:'heron',code:'MW-04',name:'MW-04 Heron',tag:'UTILITY',thrustMult:1,liftMult:1,fuelMult:1,stallKt:52,base:0xf4f6f8,navy:0x1b2b48,accent:0xdc2626,bar:'#dc2626'},
{id:'albatross',code:'MW-08',name:'MW-08 Albatross',tag:'TWIN',thrustMult:1.12,liftMult:.96,fuelMult:1.25,stallKt:56,base:0x1e3a5f,navy:0x0f294a,accent:0xf59e0b,bar:'#2563eb'},
{id:'condor',code:'MW-12',name:'MW-12 Condor',tag:'STOL',thrustMult:.96,liftMult:1.18,fuelMult:.95,stallKt:44,base:0x14532d,navy:0x0c3820,accent:0xea580c,bar:'#16a34a'},
{id:'petrel',code:'MW-16',name:'MW-16 Petrel',tag:'SCOUT',thrustMult:1.08,liftMult:1.06,fuelMult:1.1,stallKt:49,base:0x334155,navy:0x0f172a,accent:0x38bdf8,bar:'#0ea5e9'},
];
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
canopy:new SM({color:0x38bdf8,roughness:.12,metalness:.65,transparent:true,opacity:.72}),
};
}
export function syncAircraftMaterials(mats,id='heron'){
const cr=getAircraftById(id);
mats.vermilion.color.setHex(cr.accent);
mats.ivory.color.setHex(cr.base);
mats.navy.color.setHex(cr.navy);
}
