export const HUD_THEME = {
  glassBg: 'rgba(11, 21, 38, 0.84)',
  glassBorder: 'rgba(148, 163, 184, 0.3)',
  amber: '#f59e0b',
  amberLight: '#fde68a',
  cyan: '#38bdf8',
  cyanLight: '#bae6fd',
  coral: '#ef4444',
  emerald: '#34d399',
  ivory: '#f8fafc',
  muted: '#94a3b8',
  fontMono: 'bold 15px Consolas, monospace',
  fontLabel: 'bold 10px Segoe UI, sans-serif',
};

export function drawGlassPill(ctx, x, y, w, h, radius = 8) {
  ctx.save();
  ctx.fillStyle = HUD_THEME.glassBg;
  ctx.strokeStyle = HUD_THEME.glassBorder;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

export function statusColor(value, warnBelow = 30, dangerBelow = 15) {
  if (value <= dangerBelow) return HUD_THEME.coral;
  if (value <= warnBelow) return HUD_THEME.amber;
  return HUD_THEME.emerald;
}
