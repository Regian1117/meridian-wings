import { clamp, metersToFeet, mpsToFpm } from '../core/mathUtils.js';

export function drawAltitudeVsiDial(ctx, cx, cy, r, ac) {
  const altFt = Math.max(0, Math.round(metersToFeet(ac.y)));
  const vsiFpm = Math.round(mpsToFpm(ac.vy));
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = '#091322';
  ctx.fill();
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = '#334155';
  ctx.stroke();

  for (let i = 0; i < 10; i++) {
    const ang = -Math.PI / 2 + (i / 10) * Math.PI * 2;
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * (r - 11), cy + Math.sin(ang) * (r - 11));
    ctx.lineTo(cx + Math.cos(ang) * (r - 4), cy + Math.sin(ang) * (r - 4));
    ctx.stroke();
  }

  const altAng = -Math.PI / 2 + ((altFt % 1000) / 1000) * Math.PI * 2;
  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(altAng) * (r - 12), cy + Math.sin(altAng) * (r - 12));
  ctx.stroke();

  const vsNorm = clamp(vsiFpm / 1500, -1, 1);
  const vsAng = Math.PI + vsNorm * 1.1;
  ctx.strokeStyle = vsiFpm < -500 ? '#ef4444' : '#f59e0b';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(vsAng) * (r * 0.56), cy + Math.sin(vsAng) * (r * 0.56));
  ctx.stroke();

  ctx.fillStyle = '#040a14';
  ctx.fillRect(cx - r * 0.54, cy + r * 0.22, r * 1.08, 22);
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(cx - r * 0.54, cy + r * 0.22, r * 1.08, 22);

  ctx.fillStyle = '#fde68a';
  ctx.font = 'bold 14px Consolas, monospace';
  ctx.textAlign = 'center';
  ctx.fillText(`${altFt} FT`, cx, cy + r * 0.22 + 16);

  ctx.fillStyle = '#94a3b8';
  ctx.font = 'bold 10px Segoe UI, sans-serif';
  ctx.fillText(`VS ${vsiFpm >= 0 ? '+' : ''}${vsiFpm}`, cx, cy - r * 0.36);
  ctx.restore();
}
