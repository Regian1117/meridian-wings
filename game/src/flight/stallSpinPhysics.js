import { clamp, damp } from '../core/mathUtils.js';

export function stepStallSpinPhysics(ac, elapsed, dt, events) {
  const stallAoa = 15.5 + (ac.flapsDeg / 30) * 2.5;
  const minSafeSpd = 26 - (ac.flapsDeg / 30) * 4.5;
  const wasStalling = ac.stalling;

  const isAirborne = !ac.onGround;
  const aoaStall = isAirborne && ac.aoaDeg > stallAoa && ac.airspeed < 48;
  const speedStall = isAirborne && ac.airspeed < minSafeSpd;
  ac.stalling = aoaStall || speedStall;

  const onset = clamp((ac.aoaDeg - (stallAoa - 2.5)) / 5.5, 0, 1);
  const targetBuffet = ac.stalling ? Math.max(0.55, onset) : isAirborne ? onset * 0.25 : 0;
  ac.buffet = damp(ac.buffet, targetBuffet, 8, dt);

  if (ac.stalling) {
    const dropDir = ac.slipBall >= 0 ? 1 : -1;
    ac.pitch -= 0.42 * dt;
    ac.roll = clamp(ac.roll + dropDir * 0.38 * Math.sin(elapsed * 4.2 + 0.5) * dt, -1.35, 1.35);
    if (!wasStalling) {
      events.emit('stall:start', { aoaDeg: ac.aoaDeg, airspeed: ac.airspeed });
    }
  } else if (wasStalling) {
    events.emit('stall:recover', {});
  }

  return { stalling: ac.stalling, buffet: ac.buffet };
}
