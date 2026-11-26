export function createAudioEngine(st) {
  let ctx = null, mst = null;
  function ensure() {
    if (ctx || typeof window === 'undefined') return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      ctx = new AC();
      mst = ctx.createGain();
      mst.gain.value = st.muted ? 0 : .42;
      mst.connect(ctx.destination);
    } catch { ctx = null; }
    return ctx;
  }
  function unlock() {
    const c = ensure();
    if (c && c.state === 'suspended') c.resume().catch(() => {});
  }
  function setMuted(m) {
    st.muted = Boolean(m);
    if (mst && ctx) mst.gain.setTargetAtTime(st.muted ? 0 : .42, ctx.currentTime, .05);
  }
  return {
    unlock,
    setMuted,
    toggleMute: () => { setMuted(!st.muted); return st.muted; },
    getContext: () => ctx,
    getMaster: () => mst,
  };
}
