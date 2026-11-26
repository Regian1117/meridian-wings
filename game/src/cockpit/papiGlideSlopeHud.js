export function drawPapiGlideSlopeHud(ctx, x, y, papi) {
  ctx.save();
  ctx.fillStyle = 'rgba(11, 21, 38, 0.85)';
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.3)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(x, y, 168, 46, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#cbd5e1';
  ctx.font = 'bold 10px Segoe UI, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`PAPI ${papi.angleDeg.toFixed(1)}°`, x + 10, y + 16);

  ctx.fillStyle = papi.status === 'ON GLIDE' ? '#34d399' : '#f59e0b';
  ctx.textAlign = 'right';
  ctx.fillText(papi.status, x + 158, y + 16);

  const lamps = papi.lamps || ['W', 'W', 'R', 'R'];
  lamps.forEach((lamp, i) => {
    const lx = x + 24 + i * 36;
    const ly = y + 31;
    ctx.beginPath();
    ctx.arc(lx, ly, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = lamp === 'W' ? '#f8fafc' : '#ef4444';
    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = lamp === 'W' ? '#bae6fd' : '#fca5a5';
    ctx.stroke();
  });
  ctx.restore();
}
