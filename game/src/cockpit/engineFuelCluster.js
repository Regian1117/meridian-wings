import { clamp } from '../core/mathUtils.js';

export function drawEngineFuelCluster(ctx, x, y, w, h, ac) {
  ctx.save();
  ctx.fillStyle = '#091322';
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 10);
  ctx.fill();
  ctx.stroke();

  const fuelPct = Math.round(clamp((ac.fuel / ac.maxFuel) * 100, 0, 100));
  const rpmPct = Math.round(clamp(ac.rpm * 100, 0, 100));
  const bars = [
    { lbl: 'RPM', val: rpmPct, color: '#38bdf8' },
    { lbl: 'FUEL', val: fuelPct, color: fuelPct < 20 ? '#ef4444' : '#f59e0b' },
    { lbl: 'FRAME', val: ac.airframe, color: ac.airframe < 75 ? '#ef4444' : '#34d399' },
  ];

  bars.forEach((b, idx) => {
    const by = y + 14 + idx * 24;
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 10px Segoe UI, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(b.lbl, x + 10, by + 9);

    const barX = x + 52;
    const barW = w - 98;
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(barX, by, barW, 10);
    ctx.fillStyle = b.color;
    ctx.fillRect(barX, by, (barW * clamp(b.val, 0, 100)) / 100, 10);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 11px Consolas, monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`${b.val}%`, x + w - 10, by + 9);
  });

  const gearOn = ac.gearDown;
  ctx.fillStyle = gearOn ? '#14532d' : '#451a03';
  ctx.fillRect(x + 10, y + h - 26, (w - 26) / 2, 18);
  ctx.fillStyle = gearOn ? '#4ade80' : '#fbbf24';
  ctx.font = 'bold 11px Consolas, monospace';
  ctx.textAlign = 'center';
  ctx.fillText(gearOn ? 'GEAR DN' : 'GEAR UP', x + 10 + (w - 26) / 4, y + h - 13);

  ctx.fillStyle = '#172554';
  ctx.fillRect(x + 16 + (w - 26) / 2, y + h - 26, (w - 26) / 2, 18);
  ctx.fillStyle = '#7dd3fc';
  ctx.fillText(`FLAP ${Math.round(ac.flapsDeg)}°`, x + 16 + ((w - 26) * 3) / 4, y + h - 13);
  ctx.restore();
}
