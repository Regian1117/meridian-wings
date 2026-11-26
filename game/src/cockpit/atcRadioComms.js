export function bindAtcRadioComms(state, events) {
  const push = (message, duration = 6) => {
    state.atc.message = message;
    state.atc.timer = duration;
  };

  events.on('ring:passed', ({ label, remaining }) => {
    push(remaining > 0 ? `ATC: ${label} CLEARED · ${remaining} TO GO` : 'TWR: FINAL GATE · CLEARED RWY 27', 5);
  });
  events.on('stall:start', () => push('WARN: STALL BUFFET · LOWER NOSE & ADD POWER', 4));
  events.on('caution:lowFuel', () => push('KESTREL-4: BINGO FUEL · EXPEDITE LANDING', 6));
  events.on('atc:callout', ({ message }) => push(message, 6));
}

export function drawAtcRadioStrip(ctx, cx, y, state) {
  if (!state.atc.message || state.atc.timer <= 0) return;
  ctx.save();
  ctx.globalAlpha = Math.min(1, state.atc.timer * 0.7);
  const w = Math.min(460, ctx.measureText(state.atc.message).width + 46);
  ctx.fillStyle = 'rgba(8, 17, 32, 0.86)';
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(cx - w / 2, y, w, 26, 999);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#7dd3fc';
  ctx.font = 'bold 12px Consolas, monospace';
  ctx.textAlign = 'center';
  ctx.fillText(state.atc.message, cx, y + 17);
  ctx.restore();
}
