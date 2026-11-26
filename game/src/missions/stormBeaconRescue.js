export const STORM_BEACON_RESCUE = {
  id: 'stormBeaconRescue',
  code: 'SORTIE 06',
  title: 'Squall Line Rescue',
  timeOfDay: 'squall',
  crosswindKt: 15,
  squallIntensity: 1,
  fuelStart: 56,
  brief: 'Navigate heavy twilight squalls past harbor beacons for an emergency Runway 27 recovery.',
  spawn: { x: 1050, y: 148, z: -310, yaw: 1.05, pitch: -0.02, roll: -0.08, airspeed: 57 },
  rings: [
    { x: 890, y: 132, z: -245, radius: 22, label: 'SQUALL WALL' },
    { x: 740, y: 112, z: -170, radius: 22, label: 'BUOY BEACON' },
    { x: 640, y: 88, z: -78, radius: 21, label: 'HARBOR APPROACH' },
    { x: 540, y: 58, z: -18, radius: 19, label: 'INSTRUMENT FINAL' },
    { x: 440, y: 38, z: 0, radius: 18, label: 'PAPI BREAKOUT' },
    { x: 365, y: 25, z: 0, radius: 16, label: 'RWY 27 RECOVERY' },
  ],
};

export function buildStormRescueRings() {
  return STORM_BEACON_RESCUE.rings.map((r, index) => ({
    ...r,
    index,
    passed: false,
    missed: false,
    isFinal: index === STORM_BEACON_RESCUE.rings.length - 1,
  }));
}
