import { clamp } from '../core/mathUtils.js';

export function createCameraShakeJuice() {
  let trauma = 0;

  function addTrauma(amount) {
    trauma = clamp(trauma + amount, 0, 1);
  }

  function reset() {
    trauma = 0;
  }

  function update(ac, elapsed, dt) {
    if (ac.stalling) {
      trauma = Math.max(trauma, 0.34);
    }
    if (ac.onGround && ac.airspeed > 15) {
      trauma = Math.max(trauma, clamp(ac.airspeed / 175, 0, 0.18));
    }
    if (ac.buffet > 0.3) {
      trauma = Math.max(trauma, ac.buffet * 0.26);
    }
    trauma = Math.max(0, trauma - dt * 1.45);
    const amp = trauma * trauma * 0.45;
    return {
      x: Math.sin(elapsed * 43.1) * amp,
      y: Math.cos(elapsed * 37.7) * amp,
      trauma,
    };
  }

  return { addTrauma, reset, update };
}
