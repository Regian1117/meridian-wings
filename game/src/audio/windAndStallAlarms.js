export function createWindAndStallAlarms(audio) {
  let beepTimer = 0;

  function playStallBeep() {
    const ctx = audio.getContext();
    const master = audio.getMaster();
    if (!ctx || !master) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(860, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);
    osc.connect(gain);
    gain.connect(master);
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  }

  function update(ac, dt, active) {
    if (!active || !ac.stalling) {
      beepTimer = 0;
      return;
    }
    beepTimer -= dt;
    if (beepTimer <= 0) {
      playStallBeep();
      beepTimer = 0.28;
    }
  }

  return { update, playStallBeep };
}
