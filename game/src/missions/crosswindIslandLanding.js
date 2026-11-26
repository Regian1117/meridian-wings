export const CROSSWIND_ISLAND_LANDING = {
  id: 'crosswindIslandLanding',
  code: 'SORTIE 04',
  title: 'Beacon Shoal Crosswind',
  timeOfDay: 'golden',
  crosswindKt: 16,
  squallIntensity: 0,
  fuelStart: 62,
  brief: 'Crab past Beacon Shoal Lighthouse in 16 kt gusts and nail the 2W/2R PAPI slope.',
  spawn: { x: 1120, y: 146, z: 255, yaw: 1.38, pitch: -0.02, roll: -0.08, airspeed: 56 },
  rings: [
    { x: 940, y: 124, z: 230, radius: 22, label: 'LIGHTHOUSE BEAM' },
    { x: 760, y: 102, z: 175, radius: 21, label: 'SHOAL STRAIT' },
    { x: 640, y: 82, z: 95, radius: 20, label: 'CRAB INTERCEPT' },
    { x: 540, y: 56, z: 24, radius: 19, label: 'CROSSWIND FINAL' },
    { x: 445, y: 38, z: 0, radius: 18, label: 'PAPI 2W/2R' },
    { x: 365, y: 25, z: 0, radius: 16, label: 'RWY 27 CENTER' },
  ],
};

export function buildCrosswindRings() {
  return CROSSWIND_ISLAND_LANDING.rings.map((r, index) => ({
    ...r,
    index,
    passed: false,
    missed: false,
    isFinal: index === CROSSWIND_ISLAND_LANDING.rings.length - 1,
  }));
}
