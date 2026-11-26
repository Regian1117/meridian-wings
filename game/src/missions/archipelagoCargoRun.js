export const ARCHIPELAGO_CARGO_RUN = {
  id: 'archipelagoCargoRun',
  code: 'SORTIE 03',
  title: 'Meridian Heavy Cargo',
  timeOfDay: 'golden',
  crosswindKt: 8,
  squallIntensity: 0,
  fuelStart: 54,
  heavyPayloadBonus: 1.28,
  brief: 'Haul heavy medical freight from the outer shoal and execute a short-field landing.',
  spawn: { x: 1180, y: 168, z: -260, yaw: 1.28, pitch: -0.01, roll: 0.04, airspeed: 52 },
  rings: [
    { x: 1020, y: 148, z: -210, radius: 23, label: 'NORTH SHOAL' },
    { x: 860, y: 126, z: -145, radius: 22, label: 'CHANNEL GATE' },
    { x: 720, y: 98, z: -72, radius: 21, label: 'FREIGHT CORRIDOR' },
    { x: 580, y: 68, z: -16, radius: 20, label: 'SHORT FINAL' },
    { x: 460, y: 40, z: 0, radius: 18, label: 'PAPI CHECK' },
    { x: 365, y: 25, z: 0, radius: 16, label: 'RWY 27 TOUCHDOWN' },
  ],
};

export function buildCargoRunRings() {
  return ARCHIPELAGO_CARGO_RUN.rings.map((r, index) => ({
    ...r,
    index,
    passed: false,
    missed: false,
    isFinal: index === ARCHIPELAGO_CARGO_RUN.rings.length - 1,
  }));
}
