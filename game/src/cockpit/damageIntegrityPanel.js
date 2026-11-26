import { clamp } from '../core/mathUtils.js';

export function drawDamageIntegrityPanel(c, x, y, ac) {
  drawPressuresCard(c, x, y, { aircraft: ac, weather: { crosswindKt: 12 }, loadout: { fuelRatio: .62 } });
}

export function drawPressuresCard(c, x, y, st) {
  const ac = st.aircraft, f = Math.round(clamp((ac.fuel / ac.maxFuel) * 100, 0, 100)), fm = Math.round((f / 100) * 29);
  const dmg = clamp(100 - ac.airframe, 0, 100), ld = Math.round((1 - clamp(st.loadout?.fuelRatio ?? .62, .2, .9)) * 420);
  const xw = Math.round(st.weather?.crosswindKt ?? 12), w = 222, h = 88;
  c.save(); c.fillStyle = 'rgba(8,17,32,.86)';
  c.strokeStyle = dmg > 15 ? 'rgba(239,68,68,.7)' : 'rgba(148,163,184,.38)'; c.lineWidth = 1.3;
  c.beginPath(); c.roundRect(x, y, w, h, 7); c.fill(); c.stroke();
  c.font = 'bold 10px Consolas,monospace'; c.textAlign = 'left';
  c.fillStyle = '#cbd5e1'; c.fillText(`LOAD ${ld} KG · STALL 52 KT`, x + 9, y + 16);
  c.fillStyle = f < 20 ? '#fca5a5' : '#fde68a'; c.fillText(`FUEL ${f}% · ${fm} MIN`, x + 9, y + 34);
  c.fillStyle = '#1e293b'; c.fillRect(x + 9, y + 38, w - 18, 5);
  c.fillStyle = f < 20 ? '#ef4444' : '#34d399'; c.fillRect(x + 9, y + 38, ((w - 18) * f) / 100, 5);
  c.fillStyle = dmg > 15 ? '#fca5a5' : '#e2e8f0'; c.fillText(`DMG ${dmg}% / 20%`, x + 9, y + 58);
  c.fillStyle = '#1e293b'; c.fillRect(x + 9, y + 62, w - 18, 5);
  c.fillStyle = dmg > 15 ? '#ef4444' : '#38bdf8'; c.fillRect(x + 9, y + 62, (w - 18) * clamp(dmg / 20, 0, 1), 5);
  c.fillStyle = xw >= 15 ? '#fbbf24' : '#7dd3fc'; c.fillText(`XWIND ${xw} KT R · GUST ${xw + 4}`, x + 9, y + 80);
  c.restore();
}
