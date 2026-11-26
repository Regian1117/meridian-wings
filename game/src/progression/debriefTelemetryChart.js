export function drawDebriefTelemetryChart(canvas, history) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#081221'; ctx.fillRect(0, 0, w, h);
  const pts = history && history.length >= 2 ? history : [
    { altFt: 420, idealAltFt: 400 }, { altFt: 330, idealAltFt: 310 }, { altFt: 245, idealAltFt: 225 },
    { altFt: 148, idealAltFt: 145 }, { altFt: 72, idealAltFt: 78 }, { altFt: 46, idealAltFt: 46 },
  ];
  const pL = 34, pR = 14, pT = 14, pB = 18, pW = w - pL - pR, pH = h - pT - pB;
  const maxAlt = Math.max(450, ...pts.map((p) => Math.max(p.altFt, p.idealAltFt)));
  ctx.strokeStyle = 'rgba(148,163,184,.2)'; ctx.lineWidth = 1;
  for (let i = 0; i <= 2; i++) {
    const gy = pT + (pH * i) / 2;
    ctx.beginPath(); ctx.moveTo(pL, gy); ctx.lineTo(w - pR, gy); ctx.stroke();
  }
  const mx = (i) => pL + (i / (pts.length - 1)) * pW, my = (a) => pT + pH - (Math.max(0, a) / maxAlt) * pH;
  ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.6;
  ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(mx(i), my(p.idealAltFt)) : ctx.moveTo(mx(i), my(p.idealAltFt)))); ctx.stroke(); ctx.restore();
  ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.6;
  ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(mx(i), my(p.altFt)) : ctx.moveTo(mx(i), my(p.altFt)))); ctx.stroke();
  ctx.fillStyle = '#34d399'; ctx.beginPath(); ctx.arc(mx(pts.length - 1), my(pts[pts.length - 1].altFt), 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 11px Consolas,monospace';
  ctx.fillText(`${Math.round(maxAlt)}FT`, 4, pT + 8); ctx.fillText('RWY', 4, h - pB);
  ctx.fillStyle = '#7dd3fc'; ctx.fillText('-- 4° PAPI', w - 150, 12);
  ctx.fillStyle = '#fbbf24'; ctx.fillText('— FLOWN', w - 72, 12);
}
