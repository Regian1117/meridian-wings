export function createGameState(seed = 1) {
  return {
    seed,
    mode: 'title', // 'title' | 'flying' | 'hangar' | 'debrief' | 'paused'
    cameraMode: 'chase', // 'chase' | 'cockpit' | 'hangar' | 'debrief'
    timeOfDay: 'golden', // 'golden' | 'twilight' | 'squall'
    muted: false,
    elapsed: 0,
    frameCount: 0,
    loadout: {
      missionId: 'canyonRingTrial',
      timeMode: 'auto',
      fuelRatio: 0.62,
      refitId: 'overdrive',
    },
    aircraft: {
      x: 960, y: 112, z: 32,
      vx: -54, vy: -2.2, vz: -1.5,
      yaw: Math.PI / 2, pitch: -0.03, roll: 0.12,
      pitchRate: 0, rollRate: 0, yawRate: 0,
      throttle: 0.72, rpm: 0.76, airspeed: 54,
      aoaDeg: 3.1, slipBall: 0, gLoad: 1.0,
      flapsStage: 1, flapsDeg: 15, gearDown: true, gearProgress: 1, brakes: false,
      fuel: 62, maxFuel: 100, massKg: 1850,
      airframe: 100, strutHealth: 100, wingHealth: 100, engineHealth: 100,
      stalling: false, buffet: 0, onGround: false, onRunway: false,
      propAngle: 0, trimPitch: 0.018,
    },
    controls: {
      pitch: 0, roll: 0, yaw: 0, throttleDelta: 0,
      mouseYokeActive: false, mousePitch: 0, mouseRoll: 0,
    },
    weather: {
      crosswindKt: 10, windX: 0, windZ: 5.1, gustPhase: 0,
      thermalLift: 0, visibility: 1, squallIntensity: 0,
    },
    mission: {
      id: 'canyonRingTrial', title: 'Redstone Canyon Slalom',
      rings: [], activeRing: 0, passedRings: 0, totalRings: 8,
      score: 0, timer: 0, phase: 'approach', completed: false, crashed: false,
      papiLamps: ['W', 'W', 'R', 'R'], glideslopeDeg: 4.0,
    },
    atc: {
      message: 'TWR: CLEARED RWY 27 · XWIND 10KT', timer: 8,
    },
    debrief: {
      grade: 'A', cause: 'RUNWAY 27 TOUCHDOWN',
      touchdownFpm: -290, flareDeg: 1.4, alignOffsetM: 1.8,
      airframeDelta: 0, fuelLeftPct: 48, score: 2450,
    },
    telemetryHistory: [],
    sparks: [],
    smokePuffs: [],
    logbook: { sorties: 0, landings: 0, bestScore: 0, grades: {} },
  };
}
