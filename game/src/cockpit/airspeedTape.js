import { clamp, mpsToKnots } from '../core/mathUtils.js';
import { drawBezel, drawGaugeNeedle } from '../ui/hudThemeTokens.js';

export function drawAirspeedDial(c, cx, cy, r, ac) {
  const kts = Math.round(mpsToKnots(ac.airspeed)), s = Math.PI * .75, sp = Math.PI * 1.5;
  c.save(); drawBezel(c, cx, cy, r);
  for (const [a, b, col] of [[0, .28, '#ef4444'], [.28, .56, '#e2e8f0'], [.56, .88, '#22c55e'], [.88, 1, '#f59e0b']]) {
    c.beginPath(); c.arc(cx, cy, r - 4, s + a * sp, s + b * sp); c.strokeStyle = col; c.lineWidth = 3; c.stroke();
  }
  drawGaugeNeedle(c, cx, cy, s + clamp(kts / 180, 0, 1) * sp, r - 6, '#f8fafc');
  c.fillStyle = '#7dd3fc'; c.font = `bold ${Math.max(11, Math.round(r * .38))}px Consolas,monospace`; c.textAlign = 'center';
  c.fillText(String(kts), cx, cy + r * .58);
  c.fillStyle = '#94a3b8'; c.font = 'bold 8px sans-serif'; c.fillText('SPD', cx, cy - r * .32); c.restore();
}

export function drawAirspeedTape(c, x, y, h, ac) {
  const kts = Math.round(mpsToKnots(ac.airspeed)), w = 64, cy = y + h * .5;
  c.save(); c.fillStyle = 'rgba(7,14,28,.86)'; c.strokeStyle = 'rgba(56,189,248,.48)'; c.lineWidth = 1.3;
  c.beginPath(); c.roundRect(x, y, w, h, 7); c.fill(); c.stroke();
  c.save(); c.beginPath(); c.rect(x + 2, y + 18, w - 4, h - 38); c.clip();
  for (let v = 30; v <= 170; v += 10) {
    const ty = cy - (v - kts) * 3; if (ty < y + 14 || ty > y + h - 18) continue;
    c.strokeStyle = v <= 52 ? '#ef4444' : v <= 120 ? '#34d399' : '#f59e0b'; c.lineWidth = 1.8;
    c.beginPath(); c.moveTo(x + w - 10, ty); c.lineTo(x + w - 3, ty); c.stroke();
    c.fillStyle = '#cbd5e1'; c.font = 'bold 10.5px Consolas,monospace'; c.textAlign = 'right'; c.fillText(String(v), x + w - 13, ty + 4);
  }
  c.restore(); c.fillStyle = '#040b16'; c.strokeStyle = '#38bdf8'; c.lineWidth = 1.5;
  c.fillRect(x + 4, cy - 12, w - 8, 24); c.strokeRect(x + 4, cy - 12, w - 8, 24);
  c.fillStyle = '#f8fafc'; c.font = 'bold 15px Consolas,monospace'; c.textAlign = 'center'; c.fillText(String(kts), x + w / 2, cy + 5);
  c.fillStyle = '#7dd3fc'; c.font = 'bold 9.5px Consolas,monospace'; c.fillText('SPD KT', x + w / 2, y + 13);
  c.fillStyle = '#fde68a'; c.fillText(`AoA ${ac.aoaDeg.toFixed(1)}°`, x + w / 2, y + h - 6); c.restore();
}
