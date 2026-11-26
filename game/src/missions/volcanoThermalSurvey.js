export const VOLCANO_THERMAL_SURVEY = {
  id: 'volcanoThermalSurvey',
  code: 'SORTIE 05',
  title: 'Caldera Thermal Survey',
  timeOfDay: 'golden',
  crosswindKt: 9,
  squallIntensity: 0,
  fuelStart: 32,
  brief: 'Ride volcanic thermal updrafts over Caldera Peak with low fuel and glide back to RWY 27.',
  spawn: { x: -1160, y: 250, z: -260, yaw: -2.2, pitch: 0.02, roll: 0.14, airspeed: 51 },
  rings: [
    { x: -1020, y: 286, z: -380, radius: 25, label: 'THERMAL ENTRY' },
    { x: -870, y: 330, z: -430, radius: 25, label: 'CALDERA RIM' },
    { x: -560, y: 265, z: -280, radius: 24, label: 'RIDGE DEPARTURE' },
    { x: -120, y: 185, z: -160, radius: 22, label: 'DOWNWIND LEG' },
    { x: 520, y: 95, z: -70, radius: 21, label: 'BASE TURN' },
    { x: 470, y: 42, z: 0, radius: 18, label: 'GLIDE FINAL' },
    { x: 365, y: 25, z: 0, radius: 16, label: 'RWY 27 FINISH' },
  ],
};

export function buildVolcanoRings() {
  return VOLCANO_THERMAL_SURVEY.rings.map((r, index) => ({
    ...r,
    index,
    passed: false,
    missed: false,
    isFinal: index === VOLCANO_THERMAL_SURVEY.rings.length - 1,
  }));
}
