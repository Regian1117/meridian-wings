export function drawPapiGlideSlopeHud(c, x, y, p) {
  c.save();
  c.fillStyle = 'rgba(11,21,38,.85)';
  c.strokeStyle = 'rgba(148,163,184,.3)';
  c.lineWidth = 1.2;
  c.beginPath();
  c.roundRect(x, y, 168, 46, 8);
  c.fill();
  c.stroke();
  c.font = 'bold 10px Segoe UI,sans-serif';
  c.fillStyle = '#cbd5e1';
  c.textAlign = 'left';
  c.fillText(`PAPI ${p.angleDeg.toFixed(1)}°`, x + 10, y + 16);
  c.fillStyle = p.status === 'ON GLIDE' ? '#34d399' : '#f59e0b';
  c.textAlign = 'right';
  c.fillText(p.status, x + 158, y + 16);
  (p.lamps || ['W', 'W', 'R', 'R']).forEach((l, i) => {
    const w = l === 'W';
    c.beginPath();
    c.arc(x + 24 + i * 36, y + 31, 6.5, 0, Math.PI * 2);
    c.fillStyle = w ? '#f8fafc' : '#ef4444';
    c.fill();
    c.lineWidth = 1.4;
    c.strokeStyle = w ? '#bae6fd' : '#fca5a5';
    c.stroke();
  });
  c.restore();
}
