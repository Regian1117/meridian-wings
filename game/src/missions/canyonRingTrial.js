export const CANYON_RING_TRIAL = {
id: 'canyonRingTrial',
code: 'SORTIE 01',
title: 'Meridian Coastal Tour',
timeOfDay: 'golden',
crosswindKt: 10,
squallIntensity: 0,
fuelStart: 70,
brief: 'Back-city coastal downwind, wide sea U-turn & straight-in RWY 27 landing.',
spawn: { x: -320, y: 112, z: -560, yaw: -1.57, pitch: -.01, roll: 0, airspeed: 48 },
rings: [
[0, 108, -560, 40, 'CITY BACK COAST'],
[340, 102, -540, 40, 'NORTH HARBOR CAPE'],
[620, 94, -460, 40, 'EASTERN REEF TURN'],
[860, 82, -250, 40, 'OUTER SEA ARC'],
[920, 70, 10, 38, 'SOUTHEAST BAY CURVE'],
[740, 54, 115, 38, 'RESORT COVE BASE'],
[530, 34, 38, 34, 'TURQUOISE FINAL'],
[355, 22, 0, 32, 'RWY 27 THRESHOLD'],
].map(([x, y, z, radius, label]) => ({ x, y, z, radius, label })),
};

export function buildCanyonRings() {
const rs = CANYON_RING_TRIAL.rings;
return rs.map((r, index) => ({
...r, index, passed: false, missed: false, isFinal: index === rs.length - 1,
}));
}
