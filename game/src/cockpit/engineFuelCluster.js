import { clamp } from '../core/mathUtils.js';
import { drawBezel, drawGaugeNeedle } from '../ui/hudThemeTokens.js';

export function drawEngineFuelCluster(c, x, y, w, h, ac) {
  c.save(); c.fillStyle = '#091322'; c.strokeStyle = '#334155'; c.lineWidth = 1.8;
  c.beginPath(); c.roundRect(x, y, w, h, 8); c.fill(); c.stroke();
  const f = Math.round(clamp((ac.fuel / ac.maxFuel) * 100, 0, 100)), rpm = Math.round(clamp(ac.rpm * 100, 0, 100));
  [['RPM', rpm, '#38bdf8'], ['FUEL', f, f < 20 ? '#ef4444' : '#f59e0b'], ['FRM', ac.airframe, ac.airframe < 75 ? '#ef4444' : '#34d399']]
    .forEach(([l, v, col], i) => {
      const by = y + 10 + i * 21, bx = x + 44, bw = w - 84;
      c.fillStyle = '#cbd5e1'; c.font = 'bold 9.5px sans-serif'; c.textAlign = 'left'; c.fillText(l, x + 8, by + 9);
      c.fillStyle = '#1e293b'; c.fillRect(bx, by, bw, 9);
      c.fillStyle = col; c.fillRect(bx, by, (bw * clamp(v, 0, 100)) / 100, 9);
      c.fillStyle = '#f8fafc'; c.font = 'bold 11px Consolas,monospace'; c.textAlign = 'right'; c.fillText(`${v}%`, x + w - 8, by + 9);
    });
  c.restore();
}

export function drawFuelRpmDial(c, cx, cy, r, ac) {
  const f = Math.round(clamp((ac.fuel / ac.maxFuel) * 100, 0, 100)), s = Math.PI * .75, sp = Math.PI * 1.5;
  c.save(); drawBezel(c, cx, cy, r);
  c.beginPath(); c.arc(cx, cy, r - 4, s, s + (f / 100) * sp);
  c.strokeStyle = f < 20 ? '#ef4444' : '#f59e0b'; c.lineWidth = 3; c.stroke();
  drawGaugeNeedle(c, cx, cy, s + clamp(ac.rpm, 0, 1) * sp, r - 7, '#38bdf8');
  c.fillStyle = '#fde68a'; c.font = `bold ${Math.max(9.5, Math.round(r * .32))}px Consolas,monospace`; c.textAlign = 'center';
  c.fillText(`${f}%`, cx, cy + r * .56);
  c.fillStyle = '#94a3b8'; c.font = 'bold 8px sans-serif'; c.fillText('FUEL', cx, cy - r * .32);
  c.restore();
}
