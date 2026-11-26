import { clamp } from '../core/mathUtils.js';

export function createCameraShakeJuice() {
  let tr = 0;
  function addTrauma(a) {
    tr = clamp(tr + a, 0, 1);
  }
  function reset() {
    tr = 0;
  }
  function update(ac, el, dt) {
    if (ac.stalling) {
      tr = Math.max(tr, .34);
    }
    if (ac.onGround && ac.airspeed > 15) {
      tr = Math.max(tr, clamp(ac.airspeed / 175, 0, .18));
    }
    if (ac.buffet > .3) {
      tr = Math.max(tr, ac.buffet * .26);
    }
    tr = Math.max(0, tr - dt * 1.45);
    const amp = tr * tr * .45;
    return {
      x: Math.sin(el * 43.1) * amp,
      y: Math.cos(el * 37.7) * amp,
      trauma: tr,
    };
  }
  return { addTrauma, reset, update };
}
