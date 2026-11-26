export function createPropellerSynth(aud) {
  let o1 = null, o2 = null, g = null, ok = false;
  function init() {
    if (ok) return;
    const c = aud.getContext(), m = aud.getMaster();
    if (!c || !m) return;
    ok = true;
    o1 = c.createOscillator();
    o2 = c.createOscillator();
    const f = c.createBiquadFilter();
    g = c.createGain();
    o1.type = 'sawtooth'; o2.type = 'triangle';
    o1.frequency.value = 54; o2.frequency.value = 108;
    f.type = 'lowpass'; f.frequency.value = 240;
    g.gain.value = .001;
    o1.connect(f); o2.connect(f); f.connect(g); g.connect(m);
    o1.start(); o2.start();
  }
  function update(ac, act) {
    const c = aud.getContext();
    if (!c) return;
    if (!ok) init();
    if (!g || !o1 || !o2) return;
    const t = c.currentTime, bf = 42 + ac.rpm * 64;
    o1.frequency.setTargetAtTime(bf, t, .06);
    o2.frequency.setTargetAtTime(bf * 1.98, t, .06);
    g.gain.setTargetAtTime(act ? .08 + ac.rpm * .14 : .0001, t, .08);
  }
  return { update };
}
