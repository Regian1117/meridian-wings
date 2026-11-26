import { clamp, damp } from '../core/mathUtils.js';

export function stepAutopilotTrim(ac, controls, authority, dt) {
  const pitchInput = controls.mouseYokeActive
    ? clamp(controls.pitch + controls.mousePitch, -1, 1)
    : controls.pitch;
  const rollInput = controls.mouseYokeActive
    ? clamp(controls.roll + controls.mouseRoll, -1, 1)
    : controls.roll;

  const trimRestore = ac.trimPitch - ac.pitch * 0.14;
  const targetPitchRate = -pitchInput * 1.05 * authority + trimRestore;
  ac.pitchRate = damp(ac.pitchRate, targetPitchRate, 6.2, dt);
  ac.pitch = clamp(ac.pitch + ac.pitchRate * dt, -0.78, 0.78);

  if (Math.abs(rollInput) < 0.04 && !ac.stalling && Math.abs(ac.roll) < 0.65) {
    ac.roll = damp(ac.roll, 0, 0.65, dt);
  }

  if (ac.onGround && ac.airspeed < 22) {
    ac.pitch = damp(ac.pitch, 0.015, 4.0, dt);
  }

  return {
    pitchInput,
    rollInput,
    trimDeg: Number(((ac.trimPitch * 180) / Math.PI).toFixed(1)),
  };
}
