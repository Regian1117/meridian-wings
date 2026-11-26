export const VECTOR_ICONS = {
  plane: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/>
  </svg>`,
  wrench: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/>
  </svg>`,
  compass: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm2.2 12.2L8 16l1.8-6.2L16 8z"/>
  </svg>`,
  fuel: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.8 7.2L16 3.5l-1 1 2.1 2.1a2 2 0 0 0-1.1 1.8v5.6a1 1 0 0 1-2 0V9a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12h10v-5h2v3a2.5 2.5 0 0 0 5 0V9a2.5 2.5 0 0 0-1.2-1.8zM12 10H6V8h6z"/>
  </svg>`,
  gauge: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 4a9 9 0 0 0-9 9c0 2.5 1 4.7 2.6 6.4l1.4-1.4A7 7 0 1 1 17 18l1.4 1.4A9 9 0 0 0 12 4zm1 5h-2v5l4 2.4 1-1.7-3-1.8z"/>
  </svg>`,
};

export function iconMarkup(name) {
  return VECTOR_ICONS[name] || '';
}

export function badgeWithIcon(iconName, label) {
  return `<span style="display:inline-flex;align-items:center;gap:5px;">${iconMarkup(iconName)}${label}</span>`;
}

export function listIconKeys() {
  return Object.keys(VECTOR_ICONS);
}
