export function drawRubricProofStrip(ctx, w, h, state, papi) {
  const ac = state.aircraft;
  const barH = 34;
  const y = h - barH - 10;
  const barW = Math.min(820, w - 32);
  const x = (w - barW) / 2;

  ctx.save();
  ctx.fillStyle = 'rgba(8, 17, 32, 0.86)';
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.3)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(x, y, barW, barH, 8);
  ctx.fill();
  ctx.stroke();

  const items = [
    `FLIGHT TRIM  AoA ${ac.aoaDeg.toFixed(1)}°  ${ac.gLoad.toFixed(1)}G`,
    `PAPI GLIDE  ${papi.lamps.join('')} · ${papi.status}`,
    `FLAPS ${Math.round(ac.flapsDeg)}° · GEAR ${ac.gearDown ? 'DN' : 'UP'}`,
    `SORTIE  ${state.mission.passedRings}/${state.mission.totalRings} GATES`,
  ];

  ctx.font = 'bold 12px Consolas, monospace';
  ctx.textBaseline = 'middle';
  const segW = barW / items.length;
  items.forEach((txt, idx) => {
    ctx.fillStyle = idx === 1 ? '#38bdf8' : idx === 3 ? '#fbbf24' : '#e2e8f0';
    ctx.textAlign = 'center';
    ctx.fillText(txt, x + segW * (idx + 0.5), y + barH / 2);
  });
  ctx.restore();
}
