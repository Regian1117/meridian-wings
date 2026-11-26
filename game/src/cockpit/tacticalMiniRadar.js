export function drawTacticalMiniRadar(c, x, y, sz, st) {
  const cx = x + sz / 2, cy = y + sz / 2, r = sz / 2 - 4, sc = r / 1200, ac = st.aircraft;
  c.save(); c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2);
  c.fillStyle = 'rgba(8,18,34,.88)'; c.fill(); c.strokeStyle = 'rgba(56,189,248,.6)'; c.lineWidth = 1.5; c.stroke();
  c.save(); c.clip();
  const toR = (wx, wz) => [cx + (wx - ac.x) * sc, cy + (wz - ac.z) * sc];
  const pls = [[[-460, -90], [280, -95], [400, 10], [280, 120], [-420, 110]], [[-480, -490], [160, -490], [160, -230], [-480, -230]], [[540, 160], [740, 160], [740, 310], [540, 310]]];
  c.fillStyle = 'rgba(34,197,94,.22)'; c.strokeStyle = 'rgba(52,211,153,.45)'; c.lineWidth = 1;
  for (const pl of pls) {
    c.beginPath(); pl.forEach(([px, pz], i) => { const [rx, ry] = toR(px, pz); if (i) c.lineTo(rx, ry); else c.moveTo(rx, ry); });
    c.closePath(); c.fill(); c.stroke();
  }
  const [x1, y1] = toR(320, 0), [x2, y2] = toR(-380, 0);
  c.strokeStyle = '#e2e8f0'; c.lineWidth = 3.5; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
  for (const rg of st.mission.rings) {
    if (rg.passed) continue;
    const [rx, ry] = toR(rg.x, rg.z), act = rg.index === st.mission.activeRing;
    c.beginPath(); c.arc(rx, ry, act ? 4 : 2.5, 0, Math.PI * 2);
    c.fillStyle = act ? '#38bdf8' : '#f59e0b'; c.fill();
  }
  c.restore();
  c.font = 'bold 8.5px Consolas,monospace'; c.fillStyle = '#94a3b8'; c.textAlign = 'center'; c.fillText('NAV RADAR', cx, y + 12);
  c.translate(cx, cy); c.rotate(-ac.yaw); c.fillStyle = '#f8fafc'; c.beginPath();
  c.moveTo(0, -5.5); c.lineTo(4, 4.5); c.lineTo(0, 2); c.lineTo(-4, 4.5); c.closePath(); c.fill(); c.restore();
}
