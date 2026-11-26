import { clamp } from '../core/mathUtils.js';

export function createMouseYokeController(canvas, state, onInteract) {
  let dragging = false;

  function updateFromEvent(e) {
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    state.controls.mouseRoll = clamp(nx * 0.9, -1, 1);
    state.controls.mousePitch = clamp(-ny * 0.8, -1, 1);
  }

  canvas.addEventListener('pointerdown', (e) => {
    onInteract();
    if (e.button !== 0) return;
    dragging = true;
    state.controls.mouseYokeActive = true;
    updateFromEvent(e);
  });

  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    updateFromEvent(e);
  });

  window.addEventListener('pointerup', () => {
    dragging = false;
    state.controls.mouseYokeActive = false;
    state.controls.mouseRoll = 0;
    state.controls.mousePitch = 0;
  });

  return { isDragging: () => dragging };
}
