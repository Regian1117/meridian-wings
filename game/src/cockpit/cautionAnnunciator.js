import { metersToFeet } from '../core/mathUtils.js';

export function getActiveCautions(state) {
  const ac = state.aircraft;
  const pills = [];
  if (ac.stalling) pills.push({ text: 'STALL · NOSE DOWN', level: 'danger' });
  if (Math.abs(ac.roll) > 0.72) pills.push({ text: 'BANK ANGLE', level: 'warn' });
  if (ac.fuel <= 18) pills.push({ text: 'LOW FUEL', level: 'danger' });
  if (!ac.gearDown && ac.x < 520 && metersToFeet(ac.y) < 340 && !ac.onGround) {
    pills.push({ text: 'GEAR UP [G]', level: 'warn' });
  }
  if (ac.flapsStage === 2 && ac.airspeed * 1.94384 > 118) {
    pills.push({ text: 'FLAP OVERSPEED', level: 'danger' });
  }
  return pills;
}

export function drawCautionAnnunciator(ctx, cx, y, state) {
  const pills = getActiveCautions(state);
  if (pills.length === 0) return;
  ctx.save();
  let curY = y;
  for (const pill of pills.slice(0, 3)) {
    const w = 176;
    ctx.fillStyle = pill.level === 'danger' ? 'rgba(185, 28, 28, 0.92)' : 'rgba(180, 83, 9, 0.92)';
    ctx.strokeStyle = pill.level === 'danger' ? '#fca5a5' : '#fde68a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(cx - w / 2, curY, w, 24, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(pill.text, cx, curY + 16);
    curY += 30;
  }
  ctx.restore();
}
