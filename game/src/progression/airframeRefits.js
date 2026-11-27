export const AIRFRAME_REFITS=[
{
id:'overdrive',
name:'Turboprop Overdrive',
shortTag:'OVERDRIVE',
badge:'+18% THRUST',
summary:'Uprated PT-60 turbine for steep climbs.',
thrustMult:1.18,
strutResilience:1,
fuelCapMult:1,
},
{
id:'struts',
name:'Reinforced Struts',
shortTag:'STRUTS',
badge:'+40% TOUCHDOWN',
summary:'Heavy oleo struts cut landing impact.',
thrustMult:1,
strutResilience:.62,
fuelCapMult:1,
},
{
id:'auxTanks',
name:'Auxiliary Wing Tanks',
shortTag:'AUX TANKS',
badge:'+35% RANGE',
summary:'Conformal tip tanks boost sortie range.',
thrustMult:1,
strutResilience:1,
fuelCapMult:1.35,
},
];
export function getRefitById(id){
return AIRFRAME_REFITS.find(r=>r.id===id)||AIRFRAME_REFITS[0];
}