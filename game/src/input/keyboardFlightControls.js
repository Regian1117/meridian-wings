import { damp } from '../core/mathUtils.js';

export function createKeyboardFlightControls(state, handlers) {
  const pressed = new Set();

  function onKeyDown(e) {
    handlers.onUserInteract();
    if (e.repeat) return;
    const code = e.code;
    pressed.add(code);

    if (code === 'KeyF') handlers.onCycleFlaps();
    else if (code === 'KeyG') handlers.onToggleGear();
    else if (code === 'KeyC') handlers.onToggleCamera();
    else if (code === 'KeyH') handlers.onToggleHangar();
    else if (code === 'KeyM') handlers.onToggleMute();
    else if (code === 'Space') {
      e.preventDefault();
      handlers.onSpaceAction();
    }
  }

  function onKeyUp(e) {
    pressed.delete(e.code);
  }

  function update(dt) {
    const pitchRaw = (pressed.has('KeyS') || pressed.has('ArrowDown') ? 1 : 0)
      - (pressed.has('KeyW') || pressed.has('ArrowUp') ? 1 : 0);
    const rollRaw = (pressed.has('KeyD') || pressed.has('ArrowRight') ? 1 : 0)
      - (pressed.has('KeyA') || pressed.has('ArrowLeft') ? 1 : 0);
    const yawRaw = (pressed.has('KeyE') ? 1 : 0) - (pressed.has('KeyQ') ? 1 : 0);
    const thrRaw = (pressed.has('ShiftLeft') || pressed.has('ShiftRight') || pressed.has('Equal') ? 1 : 0)
      - (pressed.has('ControlLeft') || pressed.has('ControlRight') || pressed.has('Minus') ? 1 : 0);

    state.controls.pitch = damp(state.controls.pitch, pitchRaw, 12, dt);
    state.controls.roll = damp(state.controls.roll, rollRaw, 10, dt);
    state.controls.yaw = damp(state.controls.yaw, yawRaw, 10, dt);
    state.controls.throttleDelta = thrRaw;
    state.aircraft.brakes = pressed.has('KeyB');
  }

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  return { update, destroy: () => {
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
  } };
}
