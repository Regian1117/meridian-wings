import { clamp } from '../core/mathUtils.js';

export function createMouseYokeController(cv, st, onInt) {
  let drag = false;
  const dz = (v) => (Math.abs(v) < .08 ? 0 : (v - Math.sign(v) * .08) / .92);
  function apply(e) {
    const r = cv.getBoundingClientRect();
    if (r.width < 10 || r.height < 10) return;
    const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
    const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
    st.controls.mouseRoll = clamp(dz(nx) * .46, -.7, .7);
    st.controls.mousePitch = clamp(-dz(ny) * .4, -.65, .65);
  }
  cv.addEventListener('pointerdown', (e) => {
    onInt();
    if (e.button !== 0) return;
    drag = true;
    st.controls.mouseYokeActive = true;
    apply(e);
  });
  window.addEventListener('pointermove', (e) => {
    if (drag) apply(e);
  });
  window.addEventListener('pointerup', () => {
    drag = false;
    st.controls.mouseYokeActive = false;
    st.controls.mouseRoll = 0;
    st.controls.mousePitch = 0;
  });
  return { isDragging: () => drag };
}
