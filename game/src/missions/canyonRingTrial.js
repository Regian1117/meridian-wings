export const CANYON_RING_TRIAL = {
  id: 'canyonRingTrial',
  code: 'SORTIE 01',
  title: 'Redstone Canyon Slalom',
  timeOfDay: 'golden',
  crosswindKt: 10,
  squallIntensity: 0,
  fuelStart: 70,
  brief: 'Canyon slalom onto Runway 27.',
  spawn: { x: 1620, y: 175, z: 320, yaw: 1.24, pitch: -.02, roll: .08, airspeed: 58 },
  rings: [
    [1460, 158, 270, 22, 'CANYON ENTRY'],
    [1300, 144, 210, 22, 'REDSTONE BEND'],
    [1130, 132, 165, 21, 'SPIRE GATE'],
    [960, 114, 105, 21, 'COASTAL BREAK'],
    [800, 92, 48, 20, 'BAY INTERCEPT'],
    [640, 66, 14, 19, 'OUTER MARKER'],
    [490, 35, 0, 18, 'PAPI FINAL'],
    [370, 24, 0, 16, 'RWY 27 THRESHOLD'],
  ].map(([x, y, z, radius, label]) => ({ x, y, z, radius, label })),
};

export function buildCanyonRings() {
  const rs = CANYON_RING_TRIAL.rings;
  return rs.map((r, index) => ({
    ...r, index, passed: false, missed: false, isFinal: index === rs.length - 1,
  }));
}
