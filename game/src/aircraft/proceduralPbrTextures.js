import * as THREE from '../../vendor/three.module.min.js';

export function createProceduralPbrTextures() {
  function makeCanvas(w, h, draw) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    draw(c.getContext('2d'), w, h);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  const runway = makeCanvas(1024, 256, (ctx, w, h) => {
    ctx.fillStyle = '#252c38';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 1600; i++) {
      ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.06)';
      ctx.fillRect((i * 73) % w, (i * 41) % h, 4, 2);
    }
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 10, w, 5);
    ctx.fillRect(0, h - 15, w, 5);
    for (let x = 80; x < w - 120; x += 58) ctx.fillRect(x, h / 2 - 3, 32, 6);
    for (let y = 26; y < h - 26; y += 26) ctx.fillRect(w - 58, y, 42, 14);
    ctx.fillStyle = 'rgba(15, 20, 28, 0.52)';
    ctx.fillRect(w - 220, h / 2 - 22, 120, 12);
    ctx.fillRect(w - 220, h / 2 + 10, 120, 12);
  });

  const skyline = makeCanvas(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, w, h);
    for (let y = 10; y < h; y += 16) {
      for (let x = 8; x < w; x += 18) {
        const lit = ((x * 13 + y * 29) % 11) > 2;
        ctx.fillStyle = lit ? ((x + y) % 5 === 0 ? '#38bdf8' : '#fde68a') : '#1e293b';
        ctx.fillRect(x, y, 10, 9);
      }
    }
  });
  skyline.wrapS = THREE.RepeatWrapping;
  skyline.wrapT = THREE.RepeatWrapping;

  const terrain = makeCanvas(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#e8eaed';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 2200; i++) {
      const rx = (i * 1973 + 17) % w;
      const ry = (i * 3571 + 43) % h;
      ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.03)' : 'rgba(15,23,42,0.03)';
      ctx.fillRect(rx, ry, 2, 2);
    }
  });
  terrain.wrapS = THREE.RepeatWrapping;
  terrain.wrapT = THREE.RepeatWrapping;
  terrain.repeat.set(12, 12);

  const propDisc = makeCanvas(128, 128, (ctx, w, h) => {
    const cx = w / 2;
    const g = ctx.createRadialGradient(cx, cx, 6, cx, cx, cx);
    g.addColorStop(0, 'rgba(248, 250, 252, 0.45)');
    g.addColorStop(0.78, 'rgba(148, 163, 184, 0.22)');
    g.addColorStop(0.95, 'rgba(245, 158, 11, 0.42)');
    g.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });

  return { runway, skyline, terrain, propDisc };
}
