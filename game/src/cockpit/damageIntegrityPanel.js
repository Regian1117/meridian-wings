import { clamp } from '../core/mathUtils.js';

export function drawDamageIntegrityPanel(c, x, y, ac) {
  drawPressuresCard(c, x, y, { aircraft: ac, weather: { crosswindKt: 12 }, loadout: { fuelRatio: .62 } });
}

export function drawPressuresCard(c, x, y, st) {
  const ac = st.aircraft;
  const f = Math.round(clamp((ac.fuel / ac.maxFuel) * 100, 0, 100));
  const fm = Math.round((f / 100) * 29);
  const dmg = clamp(100 - ac.airframe, 0, 100);
  const ld = Math.round((1 - clamp(st.loadout?.fuelRatio ?? .62, .2, .9)) * 420);
  const xw = Math.round(st.weather?.crosswindKt ?? 12);
  const w = 244, h = 90;
  c.save();
  c.fillStyle = 'rgba(7,14,28,.88)';
  c.strokeStyle = dmg > 15 ? 'rgba(239,68,68,.75)' : 'rgba(148,163,184,.42)';
  c.lineWidth = 1.3;
  c.beginPath(); c.roundRect(x, y, w, h, 7); c.fill(); c.stroke();
  c.font = 'bold 10.5px Consolas,monospace'; c.textAlign = 'left';
  c.fillStyle = '#f8fafc'; c.fillText(`LOAD ${ld} KG · STALL 52 KT`, x + 10, y + 16);
  c.fillStyle = f < 20 ? '#fca5a5' : '#fde68a'; c.fillText(`FUEL ${f}% · ${fm} MIN`, x + 10, y + 34);
  c.fillStyle = '#1e293b'; c.fillRect(x + 10, y + 38, w - 20, 6);
  c.fillStyle = f < 20 ? '#ef4444' : '#34d399'; c.fillRect(x + 10, y + 38, ((w - 20) * f) / 100, 6);
  c.fillStyle = dmg > 15 ? '#fca5a5' : '#f8fafc'; c.fillText(`DAMAGE ${dmg}% · LIMIT 20%`, x + 10, y + 58);
  c.fillStyle = '#1e293b'; c.fillRect(x + 10, y + 62, w - 20, 6);
  c.fillStyle = dmg > 15 ? '#ef4444' : '#38bdf8'; c.fillRect(x + 10, y + 62, (w - 20) * clamp(dmg / 20, 0, 1), 6);
  c.fillStyle = xw >= 15 ? '#fbbf24' : '#7dd3fc'; c.fillText(`X-WIND ${xw} KT · GUST ${xw + 4}`, x + 10, y + 82);
  c.restore();
}
