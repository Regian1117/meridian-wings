import { clamp, mpsToKnots } from '../core/mathUtils.js';

export function drawAirspeedDial(ctx, cx, cy, r, ac) {
  const kts = Math.round(mpsToKnots(ac.airspeed));
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = '#091322';
  ctx.fill();
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = '#334155';
  ctx.stroke();

  const start = Math.PI * 0.75;
  const span = Math.PI * 1.5;
  const arcSpec = [
    [0, 0.28, '#ef4444'],
    [0.28, 0.56, '#e2e8f0'],
    [0.56, 0.88, '#22c55e'],
    [0.88, 1.0, '#f59e0b'],
  ];
  for (const [a, b, color] of arcSpec) {
    ctx.beginPath();
    ctx.arc(cx, cy, r - 6, start + a * span, start + b * span);
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.stroke();
  }

  for (let i = 0; i <= 8; i++) {
    const ang = start + (i / 8) * span;
    const x1 = cx + Math.cos(ang) * (r - 12);
    const y1 = cy + Math.sin(ang) * (r - 12);
    const x2 = cx + Math.cos(ang) * (r - 4);
    const y2 = cy + Math.sin(ang) * (r - 4);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  const ratio = clamp(kts / 180, 0, 1);
  const needleAng = start + ratio * span;
  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(needleAng) * (r - 12), cy + Math.sin(needleAng) * (r - 12));
  ctx.stroke();

  ctx.fillStyle = '#040a14';
  ctx.fillRect(cx - r * 0.48, cy + r * 0.24, r * 0.96, 22);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(cx - r * 0.48, cy + r * 0.24, r * 0.96, 22);

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 14px Consolas, monospace';
  ctx.textAlign = 'center';
  ctx.fillText(`${kts} KT`, cx, cy + r * 0.24 + 16);

  ctx.fillStyle = '#94a3b8';
  ctx.font = 'bold 10px Segoe UI, sans-serif';
  ctx.fillText('AIRSPEED', cx, cy - r * 0.36);
  ctx.restore();
}
