import { clamp, metersToFeet, mpsToFpm } from '../core/mathUtils.js';
import { drawBezel, drawGaugeNeedle } from '../ui/hudThemeTokens.js';

export function drawAltitudeVsiDial(c, cx, cy, r, ac) {
  const alt = Math.max(0, Math.round(metersToFeet(ac.y))), vs = Math.round(mpsToFpm(ac.vy));
  c.save(); drawBezel(c, cx, cy, r);
  drawGaugeNeedle(c, cx, cy, -Math.PI / 2 + ((alt % 1000) / 1000) * Math.PI * 2, r - 7, '#f8fafc');
  c.fillStyle = '#fde68a'; c.font = `bold ${Math.max(10, Math.round(r * .34))}px Consolas,monospace`; c.textAlign = 'center';
  c.fillText(String(alt), cx, cy + r * .56);
  c.fillStyle = '#94a3b8'; c.font = 'bold 8px sans-serif'; c.fillText(r > 35 ? `VS ${vs}` : 'ALT', cx, cy - r * .32); c.restore();
}

export function drawVsiGDial(c, cx, cy, r, ac) {
  const vs = Math.round(mpsToFpm(ac.vy));
  c.save(); drawBezel(c, cx, cy, r);
  drawGaugeNeedle(c, cx, cy, Math.PI + clamp(vs / 1200, -1, 1) * 1.1, r - 7, vs < -450 ? '#ef4444' : '#34d399');
  c.fillStyle = '#f8fafc'; c.font = `bold ${Math.max(9.5, Math.round(r * .3))}px Consolas,monospace`; c.textAlign = 'center';
  c.fillText(`${ac.gLoad.toFixed(1)}G`, cx, cy + r * .56);
  c.fillStyle = '#94a3b8'; c.font = 'bold 8px sans-serif'; c.fillText('VSI/G', cx, cy - r * .32); c.restore();
}

export function drawAltitudeTape(c, x, y, h, ac) {
  const alt = Math.max(0, Math.round(metersToFeet(ac.y))), vs = Math.round(mpsToFpm(ac.vy)), w = 68, cy = y + h * .5;
  c.save(); c.fillStyle = 'rgba(8,17,32,.78)'; c.strokeStyle = 'rgba(245,158,11,.45)'; c.lineWidth = 1.3;
  c.beginPath(); c.roundRect(x, y, w, h, 7); c.fill(); c.stroke();
  c.save(); c.beginPath(); c.rect(x + 2, y + 18, w - 4, h - 38); c.clip();
  const base = Math.floor(alt / 50) * 50;
  for (let a = Math.max(0, base - 250); a <= base + 250; a += 50) {
    const ty = cy - (a - alt) * .58; if (ty < y + 14 || ty > y + h - 18) continue;
    c.strokeStyle = a % 100 === 0 ? '#f59e0b' : '#64748b'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(x + 3, ty); c.lineTo(x + 11, ty); c.stroke();
    if (a % 100 === 0) { c.fillStyle = '#e2e8f0'; c.font = 'bold 10.5px Consolas,monospace'; c.textAlign = 'left'; c.fillText(String(a), x + 13, ty + 4); }
  }
  c.restore(); c.fillStyle = '#040b16'; c.strokeStyle = '#f59e0b'; c.lineWidth = 1.5;
  c.fillRect(x + 4, cy - 12, w - 8, 24); c.strokeRect(x + 4, cy - 12, w - 8, 24);
  c.fillStyle = '#fde68a'; c.font = 'bold 15px Consolas,monospace'; c.textAlign = 'center'; c.fillText(String(alt), x + w / 2, cy + 5);
  c.fillStyle = '#f59e0b'; c.font = 'bold 9.5px Consolas,monospace'; c.fillText('ALT FT', x + w / 2, y + 13);
  c.fillStyle = vs < -450 ? '#fca5a5' : '#34d399'; c.fillText(`VS ${vs}`, x + w / 2, y + h - 6); c.restore();
}
