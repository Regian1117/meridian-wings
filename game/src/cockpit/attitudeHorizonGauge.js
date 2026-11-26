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
  c.save(); c.translate(cx, cy - 26); c.rotate(-ac.roll * .7);
  c.strokeStyle = 'rgba(52,211,153,.55)'; c.fillStyle = 'rgba(52,211,153,.65)';
  c.font = 'bold 9.5px Consolas,monospace'; c.lineWidth = 1.5;
  for (const p of [-5, 0, 5]) {
    const py = (-p * Math.PI / 180) * 140 + ac.pitch * 110, g = 24, l = p === 0 ? 44 : 26, tk = p > 0 ? 5 : -5;
    c.beginPath();
    c.moveTo(-g - l, py); c.lineTo(-g, py); if (p) c.lineTo(-g, py + tk);
    c.moveTo(g, p ? py + tk : py); if (p) c.lineTo(g, py); c.lineTo(g + l, py); c.stroke();
    if (p) { c.textAlign = 'right'; c.fillText(p > 0 ? '+5' : '-5', -g - l - 4, py + 3); }
  }
  c.strokeStyle = 'rgba(56,189,248,.62)'; c.lineWidth = 1.8;
  c.beginPath(); c.arc(0, 10, 7.5, 0, Math.PI * 2);
  c.moveTo(-16, 10); c.lineTo(-7.5, 10); c.moveTo(7.5, 10); c.lineTo(16, 10); c.moveTo(0, 2.5); c.lineTo(0, -3); c.stroke();
  c.restore();
}
