import { clamp } from '../core/mathUtils.js';

export function drawAttitudeHorizon(ctx, cx, cy, r, ac) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = '#081120';
  ctx.fill();
  ctx.clip();

  ctx.translate(cx, cy);
  ctx.rotate(-ac.roll);
  const pitchOffset = clamp(ac.pitch * r * 2.1, -r * 0.9, r * 0.9);
  ctx.translate(0, pitchOffset);

  ctx.fillStyle = '#1b5e91';
  ctx.fillRect(-r * 2, -r * 2, r * 4, r * 2);
  ctx.fillStyle = '#7c4a21';
  ctx.fillRect(-r * 2, 0, r * 4, r * 2);

  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-r * 1.4, 0);
  ctx.lineTo(r * 1.4, 0);
  ctx.stroke();

  ctx.lineWidth = 1.5;
  for (const deg of [-20, -10, 10, 20]) {
    const py = (-deg * Math.PI / 180) * r * 2.1;
    const hw = Math.abs(deg) === 20 ? r * 0.34 : r * 0.22;
    ctx.beginPath();
    ctx.moveTo(-hw, py);
    ctx.lineTo(hw, py);
    ctx.stroke();
  }
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.42, cy);
  ctx.lineTo(cx - r * 0.14, cy);
  ctx.lineTo(cx - r * 0.14, cy + 6);
  ctx.moveTo(cx + r * 0.14, cy + 6);
  ctx.lineTo(cx + r * 0.14, cy);
  ctx.lineTo(cx + r * 0.42, cy);
  ctx.stroke();

  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
