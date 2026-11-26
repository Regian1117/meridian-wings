import { DEG_TO_RAD, headingFromYaw } from '../core/mathUtils.js';

export function drawHeadingCompass(ctx, cx, cy, r, ac, bearingDeg = 270) {
  const hdg = Math.round(headingFromYaw(ac.yaw));
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = '#091322';
  ctx.fill();
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = '#334155';
  ctx.stroke();

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-hdg * DEG_TO_RAD);

  const labels = [[0, 'N'], [90, 'E'], [180, 'S'], [270, 'W']];
  for (let d = 0; d < 360; d += 30) {
    const a = (d - 90) * DEG_TO_RAD;
    ctx.strokeStyle = d % 90 === 0 ? '#f8fafc' : '#64748b';
    ctx.lineWidth = d % 90 === 0 ? 2 : 1.2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (r - 12), Math.sin(a) * (r - 12));
    ctx.lineTo(Math.cos(a) * (r - 4), Math.sin(a) * (r - 4));
    ctx.stroke();
  }
  ctx.font = 'bold 11px Segoe UI, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const [deg, lbl] of labels) {
    const a = (deg - 90) * DEG_TO_RAD;
    ctx.fillStyle = lbl === 'N' ? '#ef4444' : '#e2e8f0';
    ctx.fillText(lbl, Math.cos(a) * (r - 22), Math.sin(a) * (r - 22));
  }

  const bugA = (bearingDeg - 90) * DEG_TO_RAD;
  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.arc(Math.cos(bugA) * (r - 8), Math.sin(bugA) * (r - 8), 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = '#040a14';
  ctx.fillRect(cx - r * 0.44, cy - 11, r * 0.88, 22);
  ctx.strokeStyle = '#38bdf8';
  ctx.strokeRect(cx - r * 0.44, cy - 11, r * 0.88, 22);
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 14px Consolas, monospace';
  ctx.textAlign = 'center';
  ctx.fillText(`${String(hdg).padStart(3, '0')}°`, cx, cy + 5);
  ctx.restore();
}
