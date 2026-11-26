export function createGameLoop(onStep, onRender) {
  const fixedDt = 1 / 60;
  let rafId = 0;
  let running = false;
  let lastTime = 0;
  let accumulator = 0;
  let renderFrames = 0;

  function frame(now) {
    if (!running) return;
    if (lastTime === 0) lastTime = now;
    const rawDt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    accumulator += rawDt;

    let substeps = 0;
    while (accumulator >= fixedDt && substeps < 4) {
      onStep(fixedDt);
      accumulator -= fixedDt;
      substeps++;
    }
    onRender(rawDt, renderFrames);
    renderFrames++;
    if (renderFrames >= 2 && typeof window !== 'undefined') {
      window.__RENDER_OK = true;
    }
    rafId = requestAnimationFrame(frame);
  }

  function start() {
    if (running) return;
    running = true;
    lastTime = 0;
    rafId = requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
  }

  function renderImmediate(dt = fixedDt) {
    onStep(dt);
    onRender(dt, renderFrames++);
    if (renderFrames >= 2 && typeof window !== 'undefined') {
      window.__RENDER_OK = true;
    }
  }

  return { start, stop, renderImmediate, getFrames: () => renderFrames };
}
