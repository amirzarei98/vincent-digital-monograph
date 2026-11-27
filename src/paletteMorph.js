import gsap from 'gsap';
import { PALETTE_TOKENS, formatColor, parseColor } from './palette.js';

const ARTWORK_KEYS = {
  '--bg-canvas': 'bgCanvas',
  '--bg-elevated': 'bgElevated',
  '--text-primary': 'textPrimary',
  '--text-secondary': 'textSecondary',
  '--accent-stroke': 'accentStroke',
  '--text-on-accent': 'textOnAccent',
  '--border-hairline': 'borderHairline',
};

const scopes = new WeakMap();

export function paletteVarsFromArtwork(palette) {
  const vars = {};
  PALETTE_TOKENS.forEach((token) => {
    const value = palette?.[ARTWORK_KEYS[token]];
    if (value) vars[token] = value;
  });
  return vars;
}

export function morphElementPalette(element, vars, { duration = 0.55 } = {}) {
  if (!element) return;

  let scope = scopes.get(element);
  if (!scope) {
    scope = {
      channels: Object.fromEntries(
        PALETTE_TOKENS.map((token) => [token, { r: 0, g: 0, b: 0, a: 1 }]),
      ),
      tweens: [],
    };
    scopes.set(element, scope);
  }

  scope.tweens.forEach((tween) => tween.kill());
  scope.tweens = [];

  const computed = getComputedStyle(element);

  PALETTE_TOKENS.forEach((token) => {
    const target = vars?.[token];
    if (!target) return;

    const from = parseColor(computed.getPropertyValue(token) || '#000000');
    const to = parseColor(target);
    Object.assign(scope.channels[token], from);

    const write = () => element.style.setProperty(token, formatColor(scope.channels[token]));

    if (duration <= 0) {
      Object.assign(scope.channels[token], to);
      write();
      return;
    }

    scope.tweens.push(
      gsap.to(scope.channels[token], {
        ...to,
        duration,
        ease: 'power2.out',
        onUpdate: write,
        onComplete: write,
      }),
    );
  });
}
