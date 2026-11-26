import { clamp, damp } from '../core/mathUtils.js';

export function stepStallSpinPhysics(ac, el, dt, ev) {
  const sAoa = 15.5 + (ac.flapsDeg / 30) * 2.5;
  const minSpd = 26 - (ac.flapsDeg / 30) * 4.5;
  const was = ac.stalling;
  const air = !ac.onGround;
  ac.stalling = (air && ac.aoaDeg > sAoa && ac.airspeed < 48)
    || (air && ac.airspeed < minSpd);
  const onset = clamp((ac.aoaDeg - (sAoa - 2.5)) / 5.5, 0, 1);
  ac.buffet = damp(
    ac.buffet,
    ac.stalling ? Math.max(.55, onset) : air ? onset * .25 : 0,
    8,
    dt,
  );
  if (ac.stalling) {
    const dir = ac.slipBall >= 0 ? 1 : -1;
    ac.pitch -= .42 * dt;
    ac.roll = clamp(ac.roll + dir * .38 * Math.sin(el * 4.2 + .5) * dt, -1.35, 1.35);
    if (!was) ev.emit('stall:start', { aoaDeg: ac.aoaDeg, airspeed: ac.airspeed });
  } else if (was) {
    ev.emit('stall:recover', {});
  }
  return {
    stalling: ac.stalling,
    buffet: ac.buffet,
  };
}
