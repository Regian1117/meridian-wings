export function bindAtcRadioComms(state, events) {
  const push = (message, duration = 6) => {
    state.atc.message = message;
    state.atc.timer = duration;
  };
  events.on('ring:passed', ({ label, remaining }) => {
    push(remaining > 0 ? `${label} cleared, ${remaining} gates` : 'Final gate cleared RWY 27', 6);
  });
  events.on('stall:start', () => push('Stall warning, lower nose', 4));
  events.on('caution:lowFuel', () => push('Bingo fuel, land RWY 27', 6));
  events.on('atc:callout', ({ message }) => push(message, 6));
}

export function drawAtcRadioStrip(c, x, y, st, alignR = false) {
  let txt = `PORT TWR · ${st.atc.message || 'Heron-4, RWY 27 clear, 12kt'}`;
  const w = 244, bx = alignR ? x - w : x - w / 2;
  c.save(); c.font = 'bold 9.5px Consolas,monospace';
  while (c.measureText(txt).width > w - 14 && txt.length > 14) txt = txt.slice(0, -2) + '…';
  c.fillStyle = 'rgba(8,17,32,.92)'; c.strokeStyle = 'rgba(56,189,248,.55)'; c.lineWidth = 1.2;
  c.beginPath(); c.roundRect(bx, y, w, 22, 6); c.fill(); c.stroke();
  c.fillStyle = '#bae6fd'; c.textAlign = 'center';
  c.fillText(txt, bx + w / 2, y + 14.5);
  c.restore();
}
