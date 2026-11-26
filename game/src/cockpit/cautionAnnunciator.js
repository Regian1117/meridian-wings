import { metersToFeet } from '../core/mathUtils.js';

export function getActiveCautions(st) {
  const ac = st.aircraft;
  return [
    { key: 'STALL', lit: ac.stalling, level: 'danger' },
    { key: 'LOW FUEL', lit: ac.fuel <= 18, level: 'danger' },
    { key: 'OVER G', lit: ac.gLoad > 1.5, level: 'warn' },
    { key: 'GUST', lit: (st.weather?.crosswindKt ?? 0) >= 12, level: 'warn' },
    { key: 'SQUALL', lit: (st.weather?.squallIntensity ?? 0) > .1, level: 'warn' },
    { key: 'DMG', lit: ac.airframe < 88, level: 'danger' },
  ];
}

export function drawCautionAnnunciator(c, cx, y, st) {
  const act = getActiveCautions(st).filter((t) => t.lit && t.level === 'danger');
  if (!act.length) return;
  c.save();
  act.slice(0, 2).forEach((t, i) => {
    const py = y + i * 24;
    c.fillStyle = 'rgba(185,28,28,.9)'; c.strokeStyle = '#fca5a5'; c.lineWidth = 1.3;
    c.beginPath(); c.roundRect(cx - 58, py, 116, 20, 5); c.fill(); c.stroke();
    c.fillStyle = '#fff'; c.font = 'bold 10.5px Consolas,monospace'; c.textAlign = 'center'; c.fillText(t.key, cx, py + 14);
  });
  c.restore();
}

export function drawAnnunciatorGrid(c, x, y, st) {
  const w = 60, h = 20, gap = 4; c.save();
  getActiveCautions(st).forEach((t, i) => {
    const tx = x + (i % 3) * (w + gap), ty = y + Math.floor(i / 3) * (h + gap), dn = t.level === 'danger';
    c.fillStyle = t.lit ? (dn ? '#b91c1c' : '#b45309') : 'rgba(15,23,42,.85)';
    c.strokeStyle = t.lit ? (dn ? '#fca5a5' : '#fde68a') : '#334155';
    c.lineWidth = 1.1; c.beginPath(); c.roundRect(tx, ty, w, h, 4); c.fill(); c.stroke();
    c.fillStyle = t.lit ? '#fff' : '#64748b'; c.font = 'bold 9px Consolas,monospace'; c.textAlign = 'center'; c.fillText(t.key, tx + w / 2, ty + 13);
  });
  if (!st.aircraft.gearDown && metersToFeet(st.aircraft.y) < 300) {
    c.fillStyle = '#fbbf24'; c.font = 'bold 9.5px Consolas,monospace'; c.textAlign = 'left'; c.fillText('CHECK GEAR [G]', x, y + 54);
  }
  c.restore();
}
