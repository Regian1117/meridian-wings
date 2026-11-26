export const NIGHT_HARBOR_APPROACH = {
  id: 'nightHarborApproach',
  code: 'SORTIE 02',
  title: 'Port Meridian Night Lights',
  timeOfDay: 'twilight',
  crosswindKt: 11,
  squallIntensity: 0,
  fuelStart: 64,
  brief: 'Fly the blue-hour harbor corridor past the lit bridge and Port Meridian skyline.',
  spawn: { x: 880, y: 156, z: -430, yaw: 0.72, pitch: -0.02, roll: -0.1, airspeed: 55 },
  rings: [
    { x: 740, y: 136, z: -365, radius: 22, label: 'HARBOR ENTRY' },
    { x: 580, y: 118, z: -315, radius: 21, label: 'BRIDGE APPROACH' },
    { x: 420, y: 98, z: -260, radius: 21, label: 'SKYLINE TURN' },
    { x: 540, y: 78, z: -150, radius: 20, label: 'BAY BASE LEG' },
    { x: 585, y: 58, z: -38, radius: 19, label: 'LOCALIZER JOIN' },
    { x: 480, y: 42, z: 0, radius: 18, label: 'PAPI GLIDE' },
    { x: 370, y: 26, z: 0, radius: 16, label: 'RWY 27 FLARE' },
  ],
};

export function buildNightHarborRings() {
  return NIGHT_HARBOR_APPROACH.rings.map((r, index) => ({
    ...r,
    index,
    passed: false,
    missed: false,
    isFinal: index === NIGHT_HARBOR_APPROACH.rings.length - 1,
  }));
}
