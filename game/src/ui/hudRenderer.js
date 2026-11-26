export function drawHud(ctx, w, h, state, ringInfo, papi) {
  return hudRendererImpl(ctx, w, h, state, ringInfo, papi);
}
import { clamp, formatPad, headingFromYaw, metersToFeet, mpsToKnots } from '../core/mathUtils.js';
import { HUD_THEME, drawGlassPill } from './hudThemeTokens.js';
import { drawCockpitDeckOverlay } from './cockpitDeckOverlay.js';
import { drawPapiGlideSlopeHud } from '../cockpit/papiGlideSlopeHud.js';
import { drawDamageIntegrityPanel } from '../cockpit/damageIntegrityPanel.js';
import { drawCautionAnnunciator } from '../cockpit/cautionAnnunciator.js';
import { drawAtcRadioStrip } from '../cockpit/atcRadioComms.js';
import { drawTacticalMiniRadar } from '../cockpit/tacticalMiniRadar.js';
import { drawRubricProofStrip } from '../cockpit/rubricProofStrip.js';

function hudRendererImpl(ctx, w, h, state, ringInfo, papi) {
  ctx.clearRect(0, 0, w, h);
  if (state.mode === 'hangar' || state.mode === 'debrief') return;

  const ac = state.aircraft;
  const topW = Math.min(920, w - 24);
  const topX = (w - topW) / 2;
  drawGlassPill(ctx, topX, 10, topW, 46, 10);

  const cells = [
    ['ALT', `${Math.max(0, Math.round(metersToFeet(ac.y)))} FT`, HUD_THEME.amberLight],
    ['SPD', `${Math.round(mpsToKnots(ac.airspeed))} KT`, HUD_THEME.cyan],
    ['HDG', `${formatPad(headingFromYaw(ac.yaw))}°`, HUD_THEME.ivory],
    ['THR', `${Math.round(ac.throttle * 100)}%`, HUD_THEME.amber],
    ['FUEL', `${Math.round(clamp((ac.fuel / ac.maxFuel) * 100, 0, 100))}%`, ac.fuel < 18 ? HUD_THEME.coral : HUD_THEME.emerald],
    ['FRAME', `${ac.airframe}%`, ac.airframe < 75 ? HUD_THEME.coral : HUD_THEME.ivory],
    ['SORTIE', `${state.mission.passedRings}/${state.mission.totalRings} · RWY 27`, HUD_THEME.cyanLight],
  ];

  const colW = topW / cells.length;
  cells.forEach(([lbl, val, color], i) => {
    const cx = topX + colW * (i + 0.5);
    ctx.fillStyle = HUD_THEME.muted;
    ctx.font = HUD_THEME.fontLabel;
    ctx.textAlign = 'center';
    ctx.fillText(lbl, cx, 24);
    ctx.fillStyle = color;
    ctx.font = HUD_THEME.fontMono;
    ctx.fillText(val, cx, 43);
  });

  drawAtcRadioStrip(ctx, w / 2, 64, state);
  drawCautionAnnunciator(ctx, w / 2, 98, state);

  if (state.cameraMode === 'cockpit') {
    drawCockpitDeckOverlay(ctx, w, h, state, ringInfo);
    drawPapiGlideSlopeHud(ctx, 16, 68, papi);
    return;
  }

  drawPapiGlideSlopeHud(ctx, 16, 68, papi);
  drawDamageIntegrityPanel(ctx, 16, 122, ac);
  drawTacticalMiniRadar(ctx, w - 144, 68, 128, state);
  drawRubricProofStrip(ctx, w, h, state, papi);

  if (state.mode === 'paused') {
    ctx.fillStyle = 'rgba(7, 14, 28, 0.72)';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = HUD_THEME.ivory;
    ctx.font = 'bold 34px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('FLIGHT PAUSED — PRESS SPACE TO RESUME', w / 2, h / 2);
  }
}
