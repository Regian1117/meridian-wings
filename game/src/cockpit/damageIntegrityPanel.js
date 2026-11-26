export function drawDamageIntegrityPanel(ctx, x, y, ac) {
  ctx.save();
  ctx.fillStyle = 'rgba(11, 21, 38, 0.84)';
  ctx.strokeStyle = ac.airframe < 75 ? 'rgba(239, 68, 68, 0.7)' : 'rgba(148, 163, 184, 0.28)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(x, y, 168, 64, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#94a3b8';
  ctx.font = 'bold 10px Segoe UI, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('AIRFRAME INTEGRITY', x + 10, y + 16);

  ctx.fillStyle = ac.airframe < 75 ? '#fca5a5' : '#34d399';
  ctx.font = 'bold 14px Consolas, monospace';
  ctx.textAlign = 'right';
  ctx.fillText(`${ac.airframe}%`, x + 158, y + 17);

  const items = [
    ['WING', ac.wingHealth],
    ['STRUT', ac.strutHealth],
    ['ENG', ac.engineHealth],
  ];
  items.forEach(([lbl, val], idx) => {
    const ix = x + 10 + idx * 51;
    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 9px Consolas, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(lbl, ix, y + 36);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(ix, y + 42, 44, 6);
    ctx.fillStyle = val < 70 ? '#ef4444' : '#38bdf8';
    ctx.fillRect(ix, y + 42, (44 * Math.max(0, Math.min(100, val))) / 100, 6);
  });
  ctx.restore();
}
