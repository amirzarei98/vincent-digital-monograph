export const STAGE_PALETTES = {
  chronicles: {
    '--bg-canvas': '#0E1726',
    '--bg-elevated': 'rgba(14, 23, 38, 0.80)',
    '--text-primary': '#F6F1E3',
    '--text-secondary': '#C7C0B2',
    '--accent-stroke': '#E8C168',
    '--text-on-accent': '#0E1726',
    '--border-hairline': 'rgba(246, 241, 227, 0.17)',
  },
  'chapter-1': {
    '--bg-canvas': '#E5E7EB',
    '--bg-elevated': 'rgba(229, 231, 235, 0.88)',
    '--text-primary': '#141923',
    '--text-secondary': '#4B5362',
    '--accent-stroke': '#7C461E',
    '--text-on-accent': '#FFFFFF',
    '--border-hairline': 'rgba(20, 25, 35, 0.14)',
  },
  'chapter-2': {
    '--bg-canvas': '#ECEBE8',
    '--bg-elevated': 'rgba(236, 235, 232, 0.88)',
    '--text-primary': '#181C24',
    '--text-secondary': '#525763',
    '--accent-stroke': '#8A4F0E',
    '--text-on-accent': '#FFFFFF',
    '--border-hairline': 'rgba(24, 28, 36, 0.14)',
  },
  'chapter-3': {
    '--bg-canvas': '#121D2F',
    '--bg-elevated': 'rgba(18, 29, 47, 0.86)',
    '--text-primary': '#F5F2EB',
    '--text-secondary': '#B8C2D4',
    '--accent-stroke': '#E5B84B',
    '--text-on-accent': '#121D2F',
    '--border-hairline': 'rgba(245, 242, 235, 0.16)',
  },
  atelier: {
    '--bg-canvas': '#E8E6E1',
    '--bg-elevated': 'rgba(232, 230, 225, 0.90)',
    '--text-primary': '#181A20',
    '--text-secondary': '#4E535E',
    '--accent-stroke': '#2B4C7E',
    '--text-on-accent': '#FFFFFF',
    '--border-hairline': 'rgba(24, 26, 32, 0.14)',
  },
};

export const BIOGRAPHY_PALETTE = {
  '--bg-canvas': '#0D151F',
  '--bg-elevated': 'rgba(13, 21, 31, 0.84)',
  '--text-primary': '#F4EBD9',
  '--text-secondary': '#C8BFAE',
  '--accent-stroke': '#E3B968',
  '--text-on-accent': '#0D151F',
  '--border-hairline': 'rgba(244, 235, 217, 0.17)',
};

export const PALETTE_TOKENS = [
  '--bg-canvas',
  '--bg-elevated',
  '--text-primary',
  '--text-secondary',
  '--accent-stroke',
  '--text-on-accent',
  '--border-hairline',
];

export const SECTION_ORDER = ['chronicles', 'chapter-1', 'chapter-2', 'chapter-3', 'atelier'];

export function parseColor(input) {
  const value = String(input).trim();
  const hex = value.match(/^#([\da-f]{3}|[\da-f]{6})$/i);
  if (hex) {
    const raw = hex[1].length === 3 ? hex[1].replace(/./g, (c) => c + c) : hex[1];
    return {
      r: parseInt(raw.slice(0, 2), 16),
      g: parseInt(raw.slice(2, 4), 16),
      b: parseInt(raw.slice(4, 6), 16),
      a: 1,
    };
  }
  const rgba = value.match(/^rgba?\(([^)]+)\)$/i);
  if (rgba) {
    const parts = rgba[1].split(',').map((part) => parseFloat(part.trim()));
    return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
  }
  return { r: 0, g: 0, b: 0, a: 1 };
}

export function formatColor({ r, g, b, a }) {
  const channel = (value) => Math.round(Math.min(255, Math.max(0, value)));
  if (a >= 0.999) return `rgb(${channel(r)}, ${channel(g)}, ${channel(b)})`;
  return `rgba(${channel(r)}, ${channel(g)}, ${channel(b)}, ${Math.min(1, Math.max(0, a)).toFixed(3)})`;
}

export function paletteToChannels(palette) {
  return Object.fromEntries(
    Object.entries(palette).map(([token, color]) => [token, parseColor(color)]),
  );
}

export function applyPaletteTokens(palette, root = document.documentElement) {
  Object.entries(palette).forEach(([token, value]) => {
    root.style.setProperty(token, value);
  });
}

export function setThemeColor(color) {
  if (typeof document === 'undefined') return;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', color);
}
