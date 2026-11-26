export function createAudioEngine(state) {
  let ctx = null;
  let master = null;

  function ensureContext() {
    if (ctx || typeof window === 'undefined') return ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      ctx = new AudioCtx();
      master = ctx.createGain();
      master.gain.value = state.muted ? 0 : 0.42;
      master.connect(ctx.destination);
    } catch {
      ctx = null;
    }
    return ctx;
  }

  function unlock() {
    const c = ensureContext();
    if (c && c.state === 'suspended') {
      c.resume().catch(() => {});
    }
  }

  function setMuted(muted) {
    state.muted = Boolean(muted);
    if (master && ctx) {
      master.gain.setTargetAtTime(state.muted ? 0 : 0.42, ctx.currentTime, 0.05);
    }
  }

  function toggleMute() {
    setMuted(!state.muted);
    return state.muted;
  }

  return {
    unlock,
    setMuted,
    toggleMute,
    getContext: () => ctx,
    getMaster: () => master,
  };
}
