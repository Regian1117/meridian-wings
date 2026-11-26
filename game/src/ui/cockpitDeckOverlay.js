export function drawCockpitDeckOverlay(ctx, w, h, state, ringInfo) {
  return renderCockpitDeck(ctx, w, h, state, ringInfo);
}
import { drawAirspeedDial } from '../cockpit/airspeedTape.js';
import { drawAttitudeHorizon } from '../cockpit/attitudeHorizonGauge.js';
import { drawAltitudeVsiDial } from '../cockpit/altitudeVsiTape.js';
import { drawHeadingCompass } from '../cockpit/headingCompassBug.js';
import { drawEngineFuelCluster } from '../cockpit/engineFuelCluster.js';

function renderCockpitDeck(ctx, w, h, state, ringInfo) {
  const deckH = Math.round(Math.min(188, h * 0.28));
  const deckY = h - deckH;
  const ac = state.aircraft;

  ctx.save();
  const grad = ctx.createLinearGradient(0, deckY - 12, 0, h);
  grad.addColorStop(0, 'rgba(10, 18, 32, 0.92)');
  grad.addColorStop(1, 'rgba(6, 12, 22, 0.98)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, deckY, w, deckH);

  ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, deckY);
  ctx.lineTo(w, deckY);
  ctx.stroke();

  const dialR = Math.min(64, Math.floor((deckH - 22) * 0.5));
  const cy = deckY + deckH * 0.52;
  const spanW = Math.min(w - 40, 880);
  const startX = (w - spanW) / 2;

  drawAirspeedDial(ctx, startX + spanW * 0.1, cy, dialR, ac);
  drawAttitudeHorizon(ctx, startX + spanW * 0.3, cy, dialR + 4, ac);
  drawAltitudeVsiDial(ctx, startX + spanW * 0.5, cy, dialR, ac);
  drawHeadingCompass(ctx, startX + spanW * 0.7, cy, dialR, ac, ringInfo?.bearingDeg ?? 270);
  drawEngineFuelCluster(ctx, startX + spanW * 0.81, cy - dialR, Math.min(185, spanW * 0.21), dialR * 2, ac);
  ctx.restore();
}
