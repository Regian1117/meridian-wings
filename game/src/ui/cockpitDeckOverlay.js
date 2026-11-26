export function drawCockpitDeckOverlay(ctx, w, h, state, ringInfo) {
  return renderDeck(ctx, w, h, state, ringInfo);
}
import { drawAirspeedDial } from '../cockpit/airspeedTape.js';
import { drawAttitudeHorizon } from '../cockpit/attitudeHorizonGauge.js';
import { drawAltitudeVsiDial, drawVsiGDial } from '../cockpit/altitudeVsiTape.js';
import { drawHeadingCompass } from '../cockpit/headingCompassBug.js';
import { drawFuelRpmDial } from '../cockpit/engineFuelCluster.js';

function renderDeck(c, w, h, s, rI) {
  const dH = Math.round(Math.min(198, h * .31)), dY = h - dH, ac = s.aircraft, qY = dY + 34;
  const rR = (x, y, ww, hh, f, st) => { c.fillStyle = f; c.strokeStyle = st; c.beginPath(); c.roundRect(x, y, ww, hh, 7); c.fill(); c.stroke(); };
  const fr = (x, y, ww, hh, cl) => { c.fillStyle = cl; c.fillRect(x, y, ww, hh); };
  const dot = (x, y, r = 2.2) => { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
  const txt = (t, x, y, cl, al = 'center', sz = 9) => { c.fillStyle = cl; c.font = `bold ${sz}px Consolas,monospace`; c.textAlign = al; c.fillText(t, x, y); };
  c.save();
  c.fillStyle = '#0b1220';
  c.beginPath(); c.moveTo(0, 0); c.lineTo(66, 0); c.lineTo(28, dY + 4); c.lineTo(0, dY + 4); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(w, 0); c.lineTo(w - 66, 0); c.lineTo(w - 28, dY + 4); c.lineTo(w, dY + 4); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(0, 0); c.lineTo(w, 0); c.lineTo(w - 58, 16); c.quadraticCurveTo(w / 2, 4, 58, 16); c.closePath(); c.fill();
  c.strokeStyle = '#475569'; c.lineWidth = 2.5;
  c.beginPath(); c.moveTo(28, dY + 4); c.lineTo(58, 16); c.quadraticCurveTo(w / 2, 4, w - 58, 16); c.lineTo(w - 28, dY + 4); c.stroke();
  c.fillStyle = '#64748b';
  for (let i = 1; i <= 4; i++) { const t = i / 5, py = dY * (1 - t) + 12 * t, lx = 18 + t * 28; dot(lx, py); dot(w - lx, py); }
  const g = c.createLinearGradient(0, dY, 0, h);
  g.addColorStop(0, '#1e293b'); g.addColorStop(.14, '#0f172a'); g.addColorStop(1, '#060c17');
  fr(0, dY, w, dH, g); fr(0, dY - 6, w, 10, '#334155');
  c.strokeStyle = '#64748b'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, dY - 6); c.lineTo(w, dY - 6); c.stroke();
  c.fillStyle = '#64748b'; for (let rx0 = 160; rx0 < w - 150; rx0 += 92) dot(rx0, dY - 1);
  ['CITY CORRIDOR', `FLAPS ${Math.round(ac.flapsDeg)}°`, 'PORT TWR · CLEAR', `FUEL ${Math.round((ac.fuel / ac.maxFuel) * 100)}%`].forEach((p, i) => {
    const px = w / 2 - 230 + i * 118;
    c.fillStyle = '#040b16'; c.strokeStyle = i === 0 ? '#38bdf8' : '#f59e0b'; c.lineWidth = 1.2;
    c.beginPath(); c.roundRect(px, dY + 7, 110, 19, 4); c.fill(); c.stroke();
    txt(p, px + 55, dY + 20, i === 0 ? '#7dd3fc' : '#fde68a', 'center', 10);
  });
  c.lineWidth = 1.4; rR(20, qY, 88, dH - 46, '#09111e', '#475569');
  [['THR', ac.throttle, '#ef4444', 45], ['FLAP', ac.flapsDeg / 30, '#f59e0b', 82]].forEach(([l, v, col, ox]) => {
    fr(ox - 5, qY + 14, 10, dH - 84, '#020617');
    fr(ox - 11, qY + 14 + (1 - v) * (dH - 98), 22, 13, col);
    txt(l, ox, qY + dH - 54, '#cbd5e1');
  });
  const r = Math.min(48, Math.floor((dH - 52) * .48)), cy = dY + 32 + (dH - 38) * .5, sw = Math.min(w - 244, 720), sx = (w - sw) / 2;
  [drawAirspeedDial, drawAttitudeHorizon, drawAltitudeVsiDial, (x, a, b, rad, cr) => drawHeadingCompass(x, a, b, rad, cr, rI?.bearingDeg ?? 270), drawFuelRpmDial, drawVsiGDial]
    .forEach((fn, i) => fn(c, sx + sw * (.08 + i * .17), cy, i === 1 ? r + 2 : r, ac));
  const rx = w - 114;
  rR(rx, qY, 94, dH - 46, '#09111e', '#475569'); fr(rx + 12, qY + 12, 16, dH - 78, '#334155');
  for (let ty = qY + 16; ty < qY + dH - 70; ty += 8) fr(rx + 12, ty, 16, 2, '#94a3b8');
  txt('TRIM', rx + 20, qY + dH - 54, '#cbd5e1');
  [['NAV', '#34d399', 0], ['GEAR', ac.gearDown ? '#34d399' : '#f59e0b', 1], ['STRB', '#38bdf8', 2]].forEach(([l, col, i]) => {
    const sy = qY + 18 + i * 34; c.fillStyle = col; dot(rx + 52, sy, 3.8);
    fr(rx + 62, sy - 5, 16, 11, '#cbd5e1'); txt(l, rx + 42, sy + 14, '#e2e8f0', 'left');
  });
  c.restore();
}
