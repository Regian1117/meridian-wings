export const CANYON_RING_TRIAL = {
  id: 'canyonRingTrial',
  code: 'SORTIE 01',
  title: 'Redstone Canyon Slalom',
  timeOfDay: 'golden',
  crosswindKt: 10,
  squallIntensity: 0,
  fuelStart: 70,
  brief: 'Thread the sunlit Redstone Canyon cliffs and intercept Runway 27 glideslope.',
  spawn: { x: 1620, y: 175, z: 320, yaw: 1.24, pitch: -0.02, roll: 0.08, airspeed: 58 },
  rings: [
    { x: 1460, y: 158, z: 270, radius: 22, label: 'CANYON ENTRY' },
    { x: 1300, y: 144, z: 210, radius: 22, label: 'REDSTONE BEND' },
    { x: 1130, y: 132, z: 165, radius: 21, label: 'SPIRE GATE' },
    { x: 960, y: 114, z: 105, radius: 21, label: 'COASTAL BREAK' },
    { x: 800, y: 92, z: 48, radius: 20, label: 'BAY INTERCEPT' },
    { x: 640, y: 66, z: 14, radius: 19, label: 'OUTER MARKER' },
    { x: 490, y: 44, z: 0, radius: 18, label: 'PAPI FINAL' },
    { x: 375, y: 26, z: 0, radius: 16, label: 'RWY 27 THRESHOLD' },
  ],
};

export function buildCanyonRings() {
  return CANYON_RING_TRIAL.rings.map((r, index) => ({
    ...r,
    index,
    passed: false,
    missed: false,
    isFinal: index === CANYON_RING_TRIAL.rings.length - 1,
  }));
}
