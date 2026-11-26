export function createRng(seed = 1) {
  let s = (Number(seed) >>> 0) || 1;
  const next = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const range = (min, max) => min + (max - min) * next();
  const int = (min, max) => Math.floor(range(min, max + 1));
  const pick = (arr) => arr[Math.floor(next() * arr.length)];
  const hash2D = (ix, iz) => {
    const h = Math.sin(ix * 127.1 + iz * 311.7 + (seed % 97) * 19.3) * 43758.5453123;
    return h - Math.floor(h);
  };
  const noise2D = (x, z) => {
    const ix = Math.floor(x);
    const iz = Math.floor(z);
    const fx = x - ix;
    const fz = z - iz;
    const ux = fx * fx * (3 - 2 * fx);
    const uz = fz * fz * (3 - 2 * fz);
    const a = hash2D(ix, iz);
    const b = hash2D(ix + 1, iz);
    const c = hash2D(ix, iz + 1);
    const d = hash2D(ix + 1, iz + 1);
    return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
  };
  const fbm2D = (x, z, octaves = 4) => {
    let val = 0;
    let amp = 0.5;
    let freq = 1;
    for (let i = 0; i < octaves; i++) {
      val += amp * noise2D(x * freq, z * freq);
      freq *= 2.03;
      amp *= 0.5;
    }
    return val;
  };
  return { seed: s, next, range, int, pick, noise2D, fbm2D };
}
