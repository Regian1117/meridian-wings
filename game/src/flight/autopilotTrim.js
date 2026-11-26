import { clamp, damp } from '../core/mathUtils.js';

export function stepAutopilotTrim(ac, c, auth, dt) {
  const act = c.mouseYokeActive;
  const p = act ? clamp(c.pitch + c.mousePitch, -1, 1) : c.pitch;
  const r = act ? clamp(c.roll + c.mouseRoll, -1, 1) : c.roll;
  const tpr = -p * .62 * auth + (ac.trimPitch - ac.pitch * .36);
  ac.pitchRate = damp(ac.pitchRate, tpr, 5.4, dt);
  ac.pitch = clamp(ac.pitch + ac.pitchRate * dt, -.58, .58);
  if (Math.abs(r) < .04 && !ac.stalling && Math.abs(ac.roll) < .9) {
    ac.roll = damp(ac.roll, 0, 1.45, dt);
  }
  if (ac.onGround && ac.airspeed < 22) {
    ac.pitch = damp(ac.pitch, .015, 4, dt);
  }
  const radToDeg = 180 / Math.PI;
  const trimDeg = Number((ac.trimPitch * radToDeg).toFixed(1));
  return {
    pitchInput: p,
    rollInput: r,
    trimDeg,
    onGround: ac.onGround,
  };
}
