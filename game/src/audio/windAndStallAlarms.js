export function createWindAndStallAlarms(aud) {
  let tm = 0;
  function playStallBeep() {
    const c = aud.getContext();
    const m = aud.getMaster();
    if (!c || !m) return;
    const o = c.createOscillator();
    const g = c.createGain();
    const t = c.currentTime;
    o.type = 'square';
    o.frequency.setValueAtTime(860, t);
    g.gain.setValueAtTime(.08, t);
    g.gain.exponentialRampToValueAtTime(.001, t + .14);
    o.connect(g);
    g.connect(m);
    o.start();
    o.stop(t + .15);
  }
  function update(ac, dt, act) {
    if (!act || !ac.stalling) { tm = 0; return; }
    tm -= dt;
    if (tm <= 0) {
      playStallBeep();
      tm = .28;
    }
  }
  return {
    update,
    playStallBeep,
  };
}
