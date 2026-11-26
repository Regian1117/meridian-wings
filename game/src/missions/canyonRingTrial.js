export const CANYON_RING_TRIAL = {
  id: 'canyonRingTrial',
  code: 'SORTIE 01',
  title: 'Meridian Coastal Tour',
  timeOfDay: 'golden',
  crosswindKt: 10,
  squallIntensity: 0,
  fuelStart: 70,
  brief: 'Full-island bay, skyline, lighthouse & resort cove loop.',
  spawn: { x: -720, y: 120, z: -260, yaw: -1.49, pitch: -.01, roll: 0, airspeed: 54 },
  rings: [
    [-460, 125, -280, 34, 'NW HARBOR STRAIT'],
    [-140, 130, -290, 34, 'NORTH WATERFRONT'],
    [180, 130, -240, 33, 'SKYLINE POINT'],
    [440, 118, -110, 32, 'BRIDGE PASSAGE'],
    [580, 96, 70, 32, 'LIGHTHOUSE TURN'],
    [490, 62, 130, 31, 'RESORT BEACH BASE'],
    [440, 38, 35, 30, 'TURQUOISE COVE FINAL'],
    [360, 24, 0, 28, 'RWY 27 THRESHOLD'],
  ].map(([x, y, z, radius, label]) => ({ x, y, z, radius, label })),
};

export function buildCanyonRings() {
  const rs = CANYON_RING_TRIAL.rings;
  return rs.map((r, index) => ({
    ...r, index, passed: false, missed: false, isFinal: index === rs.length - 1,
  }));
}
