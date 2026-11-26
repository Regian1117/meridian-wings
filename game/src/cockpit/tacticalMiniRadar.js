export function drawTacticalMiniRadar(ctx, x, y, size, state) {
  const cx = x + size / 2;
  const cy = y + size / 2;
  const r = size / 2 - 4;
  const scale = r / 1400;
  const ac = state.aircraft;

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(8, 18, 34, 0.82)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.clip();

  const toRadar = (wx, wz) => [cx + (wx - ac.x) * scale, cy + (wz - ac.z) * scale];

  // Runway 27 strip
  const [r1x, r1y] = toRadar(320, 0);
  const [r2x, r2y] = toRadar(-380, 0);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(r1x, r1y);
  ctx.lineTo(r2x, r2y);
  ctx.stroke();

  // Rings
  for (const ring of state.mission.rings) {
    if (ring.passed) continue;
    const [rx, ry] = toRadar(ring.x, ring.z);
    const active = ring.index === state.mission.activeRing;
    ctx.beginPath();
    ctx.arc(rx, ry, active ? 4.5 : 3, 0, Math.PI * 2);
    ctx.fillStyle = active ? '#38bdf8' : '#f59e0b';
    ctx.fill();
  }

  // Own aircraft icon at center
  ctx.translate(cx, cy);
  ctx.rotate(-ac.yaw);
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.moveTo(0, -7);
  ctx.lineTo(5, 6);
  ctx.lineTo(0, 3);
  ctx.lineTo(-5, 6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
