export function createGameLoop(onStep, onRender) {
  const fdt = 1 / 60;
  let raf = 0, run = false, last = 0, acc = 0, frames = 0;
  const markOk = () => {
    if (frames >= 2 && typeof window !== 'undefined') window.__RENDER_OK = true;
  };
  function frame(now) {
    if (!run) return;
    if (!last) last = now;
    const raw = Math.min(.05, Math.max(.001, (now - last) / 1000));
    last = now; acc += raw;
    let sub = 0;
    while (acc >= fdt && sub < 4) { onStep(fdt); acc -= fdt; sub++; }
    onRender(raw, frames++);
    markOk();
    raf = requestAnimationFrame(frame);
  }
  function start() {
    if (run) return;
    run = true; last = 0; raf = requestAnimationFrame(frame);
  }
  function stop() {
    run = false; if (raf) cancelAnimationFrame(raf);
  }
  function renderImmediate(dt = fdt) {
    onStep(dt); onRender(dt, frames++); markOk();
  }
  return { start, stop, renderImmediate, getFrames: () => frames };
}
