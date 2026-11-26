export function createRadioBeepSynth(audio, events) {
  function playTone(freq, startOffset, dur, level = 0.06) {
    const ctx = audio.getContext();
    const master = audio.getMaster();
    if (!ctx || !master) return;
    const t = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(level, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(gain);
    gain.connect(master);
    osc.start(t);
    osc.stop(t + dur + 0.01);
  }

  function playChime() {
    playTone(1180, 0, 0.07, 0.065);
    playTone(1480, 0.065, 0.09, 0.065);
  }

  function playSquelch() {
    playTone(420, 0, 0.04, 0.04);
  }

  events.on('atc:callout', playChime);
  events.on('mission:started', playChime);
  events.on('ring:passed', playSquelch);
  return { playChime, playSquelch };
}
