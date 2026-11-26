export const AIRFRAME_REFITS = [
  {
    id: 'overdrive',
    name: 'Turboprop Overdrive',
    badge: '+18% THRUST',
    summary: 'Uprated gearbox & tuned PT-60 turbine for steep canyon climbs.',
    thrustMult: 1.18,
    strutResilience: 1.0,
    fuelCapMult: 1.0,
  },
  {
    id: 'struts',
    name: 'Reinforced Struts',
    badge: '+40% TOUCHDOWN',
    summary: 'Heavy bush-plane oleo struts reduce hard-landing & crosswind damage.',
    thrustMult: 1.0,
    strutResilience: 0.62,
    fuelCapMult: 1.0,
  },
  {
    id: 'auxTanks',
    name: 'Auxiliary Wing Tanks',
    badge: '+35% RANGE',
    summary: 'Conformal tip tanks extend endurance for caldera thermal & squall sorties.',
    thrustMult: 1.0,
    strutResilience: 1.0,
    fuelCapMult: 1.35,
  },
];

export function getRefitById(id) {
  return AIRFRAME_REFITS.find((r) => r.id === id) || AIRFRAME_REFITS[0];
}
