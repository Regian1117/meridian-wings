export const VOLCANO_THERMAL_SURVEY = {
  id: 'volcanoThermalSurvey',
  code: 'SORTIE 05',
  title: 'Caldera Thermal Survey',
  timeOfDay: 'golden',
  crosswindKt: 9,
  squallIntensity: 0,
  fuelStart: 32,
  brief: 'Low-fuel caldera thermal climb and glide.',
  spawn: { x: -1160, y: 250, z: -260, yaw: -2.2, pitch: .02, roll: .14, airspeed: 51 },
  rings: [
    [-1020, 286, -380, 25, 'THERMAL ENTRY'],
    [-870, 330, -430, 25, 'CALDERA RIM'],
    [-560, 265, -280, 24, 'RIDGE DEPARTURE'],
    [-120, 185, -160, 22, 'DOWNWIND LEG'],
    [520, 95, -70, 21, 'BASE TURN'],
    [470, 42, 0, 18, 'GLIDE FINAL'],
    [365, 25, 0, 16, 'RWY 27 FINISH'],
  ].map(([x, y, z, radius, label]) => ({ x, y, z, radius, label })),
};

export function buildVolcanoRings() {
  const rs = VOLCANO_THERMAL_SURVEY.rings;
  return rs.map((r, index) => ({
    ...r, index, passed: false, missed: false, isFinal: index === rs.length - 1,
  }));
}
