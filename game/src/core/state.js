export function createGameState(seed = 1) {
  return {
    seed, mode: 'title', cameraMode: 'chase', timeOfDay: 'golden', muted: false, elapsed: 0, frameCount: 0,
    loadout: { missionId: 'canyonRingTrial', aircraftId: 'heron', timeMode: 'auto', fuelRatio: 0.62, refitId: 'overdrive' },
    aircraft: {
      x: 960, y: 112, z: 32, vx: -54, vy: -2.2, vz: -1.5, yaw: Math.PI / 2, pitch: -0.03, roll: 0.12,
      pitchRate: 0, rollRate: 0, yawRate: 0, throttle: 0.68, rpm: 0.76, airspeed: 58, aoaDeg: 3.1, slipBall: 0,
      gLoad: 1.0, peakG: 1.1, flapsStage: 1, flapsDeg: 20, gearDown: true, gearProgress: 1, brakes: false,
      fuel: 62, maxFuel: 100, massKg: 1850, airframe: 96, strutHealth: 96, wingHealth: 96, engineHealth: 98,
      stalling: false, buffet: 0, onGround: false, onRunway: false, propAngle: 0, trimPitch: 0.018,
    },
    controls: { pitch: 0, roll: 0, yaw: 0, throttleDelta: 0, mouseYokeActive: false, mousePitch: 0, mouseRoll: 0 },
    weather: { crosswindKt: 12, windX: 0, windZ: 6.1, gustPhase: 0, thermalLift: 0, visibility: 1, squallIntensity: 0, frontEtaSec: 158, frontDistKm: 14 },
    mission: {
      id: 'canyonRingTrial', title: 'Redstone Canyon Slalom', ruleText: 'Gentle touchdown < 250 FPM', maxGLimit: 1.5,
      waypointOnly: false, rings: [], activeRing: 0, passedRings: 0, totalRings: 8, score: 0, timer: 0,
      phase: 'approach', completed: false, crashed: false, papiLamps: ['W', 'W', 'R', 'R'], glideslopeDeg: 4.0,
    },
    atc: { message: 'Heron-4, cleared RWY 27, wind 282 at 12 kt', timer: 8 },
    debrief: { grade: 'A', cause: 'HARD STRUT TOUCHDOWN (-290 FPM)', touchdownFpm: -290, flareDeg: 1.4, alignOffsetM: 1.8, airframeDelta: -16, fuelLeftPct: 18, score: 2540 },
    telemetryHistory: [],
    logbook: { sorties: 14, landings: 12, bestScore: 2840, credits: 4250, stars: 18, maxStars: 24, grades: {} },
  };
}
