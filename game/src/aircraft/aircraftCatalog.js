import*as THREE from '../../vendor/three.module.min.js';

export const FLEET_AIRCRAFT=[
{id:'heron',code:'MW-04',name:'MW-04 Heron',tag:'UTILITY TURBOPROP',thrustMult:1,liftMult:1,fuelMult:1,stallKt:52,accent:0xf04e23},
{id:'albatross',code:'MW-08',name:'MW-08 Albatross',tag:'LONG-RANGE TWIN',thrustMult:1.12,liftMult:.96,fuelMult:1.25,stallKt:56,accent:0x0284c7},
{id:'condor',code:'MW-12',name:'MW-12 Condor',tag:'BUSH STOL',thrustMult:.96,liftMult:1.18,fuelMult:.95,stallKt:44,accent:0x16a34a},
];
export function getAircraftById(id){
return FLEET_AIRCRAFT.find((a)=>a.id===id)||FLEET_AIRCRAFT[0];
}
export function createAircraftMaterials(id='heron',tex=null){
const cr=getAircraftById(id),iv=(c)=>c==='albatross'?0xf8fafc:c==='condor'?0xf3efe4:0xf4f6f8;
const std=(color,roughness,metalness,map=null)=>new THREE.MeshStandardMaterial({color,roughness,metalness,map});
return{
ivory:std(iv(id),.34,.18,tex?.fuselageSkin||null),
navy:std(id==='albatross'?0x0f294a:0x1b2b48,.38,.24),
vermilion:std(cr.accent,.32,.2),
gunmetal:std(0x1e293b,.55,.5),
canopy:new THREE.MeshStandardMaterial({color:0x38bdf8,roughness:.12,metalness:.65,transparent:true,opacity:.72}),
};
}
export function syncAircraftMaterials(mats,id='heron'){
const cr=getAircraftById(id);
mats.vermilion.color.setHex(cr.accent);
mats.ivory.color.setHex(id==='albatross'?0xf8fafc:id==='condor'?0xf3efe4:0xf4f6f8);
mats.navy.color.setHex(id==='albatross'?0x0f294a:0x1b2b48);
}