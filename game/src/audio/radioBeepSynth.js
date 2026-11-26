export function createRadioBeepSynth(aud, ev) {
  function play(fq, off, dur, lv = .06) {
    const c = aud.getContext();
    const m = aud.getMaster();
    if (!c || !m) return;
    const t = c.currentTime + off;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(fq, t);
    g.gain.setValueAtTime(lv, t);
    g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(g);
    g.connect(m);
    o.start(t);
    o.stop(t + dur + .01);
  }
  const playChime = () => {
    play(1180, 0, .07, .065);
    play(1480, .065, .09, .065);
  };
  const playSquelch = () => play(420, 0, .04, .04);
  ev.on('atc:callout', playChime);
  ev.on('mission:started', playChime);
  ev.on('ring:passed', playSquelch);
  return {
    playChime,
    playSquelch,
  };
}
