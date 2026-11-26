export function createPropellerSynth(audio) {
  let osc1 = null;
  let osc2 = null;
  let gain = null;
  let started = false;

  function init() {
    if (started) return;
    const ctx = audio.getContext();
    const master = audio.getMaster();
    if (!ctx || !master) return;
    started = true;

    osc1 = ctx.createOscillator();
    osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    gain = ctx.createGain();

    osc1.type = 'sawtooth';
    osc2.type = 'triangle';
    osc1.frequency.value = 54;
    osc2.frequency.value = 108;

    filter.type = 'lowpass';
    filter.frequency.value = 240;
    gain.gain.value = 0.001;

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(master);

    osc1.start();
    osc2.start();
  }

  function update(ac, active) {
    const ctx = audio.getContext();
    if (!ctx) return;
    if (!started) init();
    if (!gain || !osc1 || !osc2) return;

    const targetGain = active ? 0.08 + ac.rpm * 0.14 : 0.0001;
    const baseFreq = 42 + ac.rpm * 64;
    osc1.frequency.setTargetAtTime(baseFreq, ctx.currentTime, 0.06);
    osc2.frequency.setTargetAtTime(baseFreq * 1.98, ctx.currentTime, 0.06);
    gain.gain.setTargetAtTime(targetGain, ctx.currentTime, 0.08);
  }

  return { update };
}
