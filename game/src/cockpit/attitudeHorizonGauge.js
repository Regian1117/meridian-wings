import { clamp } from '../core/mathUtils.js';
import { drawBezel } from '../ui/hudThemeTokens.js';

export function drawAttitudeHorizon(c, cx, cy, r, ac) {
  c.save(); drawBezel(c, cx, cy, r); c.save();
  c.beginPath(); c.arc(cx, cy, r - 1, 0, Math.PI * 2); c.clip();
  c.translate(cx, cy); c.rotate(-ac.roll);
  c.translate(0, clamp(ac.pitch * r * 2.1, -r * .9, r * .9));
  c.fillStyle = '#1b5e91'; c.fillRect(-r * 2, -r * 2, r * 4, r * 2);
  c.fillStyle = '#7c4a21'; c.fillRect(-r * 2, 0, r * 4, r * 2);
  c.strokeStyle = '#f8fafc'; c.lineWidth = 1.8;
  c.beginPath(); c.moveTo(-r * 1.4, 0); c.lineTo(r * 1.4, 0); c.stroke();
  c.restore(); c.strokeStyle = '#38bdf8'; c.lineWidth = 1.8;
  c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = '#f59e0b'; c.lineWidth = 2.4; c.beginPath();
  c.moveTo(cx - r * .4, cy); c.lineTo(cx - r * .14, cy); c.lineTo(cx - r * .14, cy + 4);
  c.moveTo(cx + r * .14, cy + 4); c.lineTo(cx + r * .14, cy); c.lineTo(cx + r * .4, cy); c.stroke();
  c.restore();
}

export function drawHudPitchReticle(c, cx, cy, ac) {
  c.save(); c.strokeStyle = 'rgba(52,211,153,.48)'; c.lineWidth = 1.5;
  c.beginPath(); c.arc(cx, cy - 28, 92, -Math.PI * .72, -Math.PI * .28); c.stroke();
  c.translate(cx, cy - 28); c.rotate(-ac.roll * .7);
  for (const p of [-10, 0, 10]) {
    const py = (-p * Math.PI / 180) * 130 + ac.pitch * 110, g = 22, l = p === 0 ? 48 : 26;
    c.beginPath(); c.moveTo(-g - l, py); c.lineTo(-g, py); c.moveTo(g, py); c.lineTo(g + l, py); c.stroke();
  }
  c.strokeStyle = 'rgba(56,189,248,.72)'; c.beginPath(); c.arc(0, 10, 7, 0, Math.PI * 2);
  c.moveTo(-14, 10); c.lineTo(-7, 10); c.moveTo(7, 10); c.lineTo(14, 10); c.stroke();
  c.restore();
}
