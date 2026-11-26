export function drawDebriefTelemetryChart(canvas, history) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#081221';
  ctx.fillRect(0, 0, w, h);

  const pts = history && history.length >= 2 ? history : [
    { altFt: 420, idealAltFt: 400 },
    { altFt: 330, idealAltFt: 310 },
    { altFt: 245, idealAltFt: 225 },
    { altFt: 148, idealAltFt: 145 },
    { altFt: 72, idealAltFt: 78 },
    { altFt: 46, idealAltFt: 46 },
  ];

  const padL = 34;
  const padR = 14;
  const padT = 14;
  const padB = 18;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const maxAlt = Math.max(450, ...pts.map((p) => Math.max(p.altFt, p.idealAltFt)));

  ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 2; i++) {
    const gy = padT + (plotH * i) / 2;
    ctx.beginPath();
    ctx.moveTo(padL, gy);
    ctx.lineTo(w - padR, gy);
    ctx.stroke();
  }

  const mapX = (i) => padL + (i / (pts.length - 1)) * plotW;
  const mapY = (alt) => padT + plotH - (Math.max(0, alt) / maxAlt) * plotH;

  // Ideal 4-deg PAPI glideslope dashed line
  ctx.save();
  ctx.setLineDash([5, 4]);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  pts.forEach((p, i) => {
    if (i === 0) ctx.moveTo(mapX(i), mapY(p.idealAltFt));
    else ctx.lineTo(mapX(i), mapY(p.idealAltFt));
  });
  ctx.stroke();
  ctx.restore();

  // Flown altitude solid amber curve
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  pts.forEach((p, i) => {
    if (i === 0) ctx.moveTo(mapX(i), mapY(p.altFt));
    else ctx.lineTo(mapX(i), mapY(p.altFt));
  });
  ctx.stroke();

  const last = pts[pts.length - 1];
  ctx.fillStyle = '#34d399';
  ctx.beginPath();
  ctx.arc(mapX(pts.length - 1), mapY(last.altFt), 4.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#94a3b8';
  ctx.font = 'bold 10px Consolas, monospace';
  ctx.fillText(`${Math.round(maxAlt)}FT`, 4, padT + 8);
  ctx.fillText('RWY', 4, h - padB);
  ctx.fillStyle = '#38bdf8';
  ctx.fillText('-- 4° PAPI', w - 138, 12);
  ctx.fillStyle = '#f59e0b';
  ctx.fillText('— FLOWN', w - 68, 12);
}
