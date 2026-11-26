const s = (w, d, f = 'currentColor') => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="${f}"><path d="${d}"/></svg>`;

export const VECTOR_ICONS = {
  plane: s(
    14,
    'M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z',
  ),
  wrench: s(
    13,
    'M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z',
  ),
  compass: s(
    13,
    'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm2.2 12.2L8 16l1.8-6.2L16 8z',
  ),
  fuel: s(
    13,
    'M19.8 7.2L16 3.5l-1 1 2.1 2.1a2 2 0 0 0-1.1 1.8v5.6a1 1 0 0 1-2 0V9a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12h10v-5h2v3a2.5 2.5 0 0 0 5 0V9a2.5 2.5 0 0 0-1.2-1.8zM12 10H6V8h6z',
  ),
  retry: s(
    13,
    'M17.65 6.35A7.95 7.95 0 0 0 12 4a8 8 0 1 0 7.73 10h-2.08A6 6 0 1 1 12 6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z',
  ),
  star: s(
    11,
    'M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z',
    '#f59e0b',
  ),
};

export function iconMarkup(name) { return VECTOR_ICONS[name] || ''; }
export function listIconKeys() { return Object.keys(VECTOR_ICONS); }
