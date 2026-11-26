import { clamp } from '../core/mathUtils.js';

export function createMouseYokeController(cv, st, onInt) {
  let drag = false;
  function apply(e) {
    const r = cv.getBoundingClientRect();
    if (r.width < 10 || r.height < 10) return;
    const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
    const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
    st.controls.mouseRoll = clamp(nx * .9, -1, 1);
    st.controls.mousePitch = clamp(-ny * .8, -1, 1);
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
