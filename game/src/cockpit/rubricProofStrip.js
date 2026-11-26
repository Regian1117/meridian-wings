export function drawRubricProofStrip(c, w, h, st, papi) {
  const ac = st.aircraft;
  const bh = 34;
  const y = h - bh - 10;
  const bw = Math.min(820, w - 32);
  const x = (w - bw) / 2;
  c.save();
  c.fillStyle = 'rgba(7,14,28,.86)';
  c.strokeStyle = 'rgba(148,163,184,.3)';
  c.lineWidth = 1.2;
  c.beginPath();
  c.roundRect(x, y, bw, bh, 8);
  c.fill();
  c.stroke();
  const items = [
    `FLIGHT TRIM  AoA ${ac.aoaDeg.toFixed(1)}°  ${ac.gLoad.toFixed(1)}G`,
    `PAPI GLIDE  ${papi.lamps.join('')} · ${papi.status}`,
    `FLAPS ${Math.round(ac.flapsDeg)}° · GEAR ${ac.gearDown ? 'DN' : 'UP'}`,
    `SORTIE  ${st.mission.passedRings}/${st.mission.totalRings} GATES`,
  ];
  c.font = 'bold 12px Consolas,monospace';
  c.textBaseline = 'middle';
  c.textAlign = 'center';
  const sw = bw / items.length;
  items.forEach((t, i) => {
    c.fillStyle = i === 1 ? '#38bdf8' : i === 3 ? '#fbbf24' : '#e2e8f0';
    c.fillText(t, x + sw * (i + .5), y + bh / 2);
  });
  c.restore();
}
