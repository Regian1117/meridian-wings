export function createTouchdownCrashSfx(audio, events) {
  function playTone(freqStart, freqEnd, duration, type = 'sine', vol = 0.16) {
    const ctx = audio.getContext();
    const master = audio.getMaster();
    if (!ctx || !master) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), ctx.currentTime + duration);
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(master);
    osc.start();
    osc.stop(ctx.currentTime + duration + 0.02);
  }

  function playDouble(f1, f2) {
    playTone(f1, f1 * 1.15, 0.14, 'triangle', 0.12);
    setTimeout(() => playTone(f2, f2 * 1.1, 0.18, 'triangle', 0.12), 75);
  }

  events.on('ring:passed', ({ isFinal }) => {
    if (isFinal) playDouble(660, 990);
    else playTone(520, 780, 0.2, 'triangle', 0.13);
  });
  events.on('aircraft:flaps', () => playTone(160, 110, 0.16, 'sawtooth', 0.08));
  events.on('aircraft:gear', () => playTone(130, 85, 0.26, 'square', 0.09));
  events.on('flight:touchdown', () => playTone(440, 210, 0.18, 'triangle', 0.15));
  events.on('flight:crash', () => playTone(180, 38, 0.45, 'sawtooth', 0.24));

  return { playTone };
}
