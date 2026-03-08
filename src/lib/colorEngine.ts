// Color conversion and palette generation utilities

export interface HSL {
  h: number;
  s: number;
  l: number;
}

export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface ColorSwatch {
  name: string;
  hex: string;
  hsl: HSL;
  usage: string;
}

export interface ButtonStates {
  default: string;
  hover: string;
  pressed: string;
  disabled: string;
  gradient?: GradientDef;
  gradientHover?: GradientDef;
  gradientPressed?: GradientDef;
  gradientDisabled?: GradientDef;
}

export interface GradientDef {
  from: string;
  to: string;
  angle: number;
  css: string;
}

export interface GradientConfig {
  enabled: boolean;
  angle: number;
  customFrom?: string;
  customTo?: string;
}

export interface StorylinePalette {
  primary: ColorSwatch;
  secondary: ColorSwatch;
  accent: ColorSwatch;
  background: ColorSwatch;
  surface: ColorSwatch;
  text: ColorSwatch;
  textLight: ColorSwatch;
  navNext: ButtonStates;
  navPrev: ButtonStates;
  navSubmit: ButtonStates;
  progressBar: string;
  progressTrack: string;
  highlight: string;
}

export function hexToHSL(hex: string): HSL {
  hex = hex.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16) / 255;
  const g = parseInt(hex.substring(2, 4), 16) / 255;
  const b = parseInt(hex.substring(4, 6), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }

  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export function hslToHex(hsl: HSL): string {
  const { h, s, l } = hsl;
  const sN = s / 100;
  const lN = l / 100;
  const c = (1 - Math.abs(2 * lN - 1)) * sN;
  const x = c * (1 - Math.abs((h / 60) % 2 - 1));
  const m = lN - c / 2;
  let r = 0, g = 0, b = 0;

  if (h < 60) { r = c; g = x; }
  else if (h < 120) { r = x; g = c; }
  else if (h < 180) { g = c; b = x; }
  else if (h < 240) { g = x; b = c; }
  else if (h < 300) { r = x; b = c; }
  else { r = c; b = x; }

  const toHex = (n: number) => Math.round((n + m) * 255).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function hexToRGB(hex: string): RGB {
  hex = hex.replace('#', '');
  return {
    r: parseInt(hex.substring(0, 2), 16),
    g: parseInt(hex.substring(2, 4), 16),
    b: parseInt(hex.substring(4, 6), 16),
  };
}

function adjustHSL(base: HSL, hShift: number, sShift: number, lShift: number): HSL {
  return {
    h: (base.h + hShift + 360) % 360,
    s: Math.max(0, Math.min(100, base.s + sShift)),
    l: Math.max(0, Math.min(100, base.l + lShift)),
  };
}

function makeHex(base: HSL, hShift: number, sShift: number, lShift: number): string {
  return hslToHex(adjustHSL(base, hShift, sShift, lShift));
}

function makeGradient(from: string, to: string, angle: number): GradientDef {
  return { from, to, angle, css: `linear-gradient(${angle}deg, ${from}, ${to})` };
}

function generateButtonGradients(
  baseColor: string,
  secondColor: string,
  angle: number,
  darkMode: boolean
): Pick<ButtonStates, 'gradient' | 'gradientHover' | 'gradientPressed' | 'gradientDisabled'> {
  const baseHsl = hexToHSL(baseColor);
  const secHsl = hexToHSL(secondColor);

  const hoverFrom = hslToHex(adjustHSL(baseHsl, 0, 5, darkMode ? 5 : -5));
  const hoverTo = hslToHex(adjustHSL(secHsl, 0, 5, darkMode ? 5 : -5));
  const pressedFrom = hslToHex(adjustHSL(baseHsl, 0, 5, darkMode ? -5 : -12));
  const pressedTo = hslToHex(adjustHSL(secHsl, 0, 5, darkMode ? -5 : -12));
  const disabledFrom = hslToHex(adjustHSL(baseHsl, 0, -35, darkMode ? -10 : 20));
  const disabledTo = hslToHex(adjustHSL(secHsl, 0, -35, darkMode ? -10 : 20));

  return {
    gradient: makeGradient(baseColor, secondColor, angle),
    gradientHover: makeGradient(hoverFrom, hoverTo, angle),
    gradientPressed: makeGradient(pressedFrom, pressedTo, angle),
    gradientDisabled: makeGradient(disabledFrom, disabledTo, angle),
  };
}

export function generatePalette(baseHex: string, darkMode = false, gradientConfig?: GradientConfig): StorylinePalette {
  const base = hexToHSL(baseHex);

  const primary: ColorSwatch = {
    name: 'Primary',
    hex: darkMode ? makeHex(base, 0, 0, 10) : baseHex.toUpperCase(),
    hsl: darkMode ? adjustHSL(base, 0, 0, 10) : base,
    usage: 'Main brand color, headers, key buttons',
  };

  const secondary: ColorSwatch = {
    name: 'Secondary',
    hex: darkMode ? makeHex(base, 30, -15, -20) : makeHex(base, 30, -15, 10),
    hsl: darkMode ? adjustHSL(base, 30, -15, -20) : adjustHSL(base, 30, -15, 10),
    usage: 'Supporting elements, secondary buttons',
  };

  const accent: ColorSwatch = {
    name: 'Accent',
    hex: darkMode ? makeHex(base, 180, -5, 15) : makeHex(base, 180, -10, 5),
    hsl: darkMode ? adjustHSL(base, 180, -5, 15) : adjustHSL(base, 180, -10, 5),
    usage: 'Highlights, interactive elements, links',
  };

  const background: ColorSwatch = darkMode
    ? { name: 'Background', hex: makeHex(base, 0, -50, -35), hsl: adjustHSL(base, 0, -50, -35), usage: 'Slide background' }
    : { name: 'Background', hex: makeHex(base, 0, -60, 45), hsl: adjustHSL(base, 0, -60, 45), usage: 'Slide background' };

  const surface: ColorSwatch = darkMode
    ? { name: 'Surface', hex: makeHex(base, 0, -45, -28), hsl: adjustHSL(base, 0, -45, -28), usage: 'Cards, content blocks' }
    : { name: 'Surface', hex: makeHex(base, 0, -55, 40), hsl: adjustHSL(base, 0, -55, 40), usage: 'Cards, content blocks' };

  const textColor: ColorSwatch = darkMode
    ? { name: 'Text', hex: '#FFFFFF', hsl: { h: 0, s: 0, l: 100 }, usage: 'Body text, headings' }
    : { name: 'Text', hex: '#1A1A1A', hsl: { h: 0, s: 0, l: 10 }, usage: 'Body text, headings' };

  const textLight: ColorSwatch = darkMode
    ? { name: 'Text Light', hex: '#FFFFFF', hsl: { h: 0, s: 0, l: 100 }, usage: 'Secondary text, captions' }
    : { name: 'Text Light', hex: '#1A1A1A', hsl: { h: 0, s: 0, l: 10 }, usage: 'Secondary text, captions' };

  const navNext: ButtonStates = {
    default: darkMode ? makeHex(base, 0, 0, 10) : baseHex.toUpperCase(),
    hover: makeHex(base, 0, 5, darkMode ? 2 : -8),
    pressed: makeHex(base, 0, 5, darkMode ? -5 : -15),
    disabled: makeHex(base, 0, -40, darkMode ? -15 : 25),
  };

  const navPrev: ButtonStates = {
    default: darkMode ? makeHex(base, 0, -30, -20) : makeHex(base, 0, -30, 20),
    hover: darkMode ? makeHex(base, 0, -20, -12) : makeHex(base, 0, -20, 10),
    pressed: darkMode ? makeHex(base, 0, -15, -18) : makeHex(base, 0, -15, 5),
    disabled: darkMode ? makeHex(base, 0, -50, -25) : makeHex(base, 0, -50, 35),
  };

  const navSubmit: ButtonStates = {
    default: makeHex(base, 120, 10, darkMode ? 5 : 0),
    hover: makeHex(base, 120, 15, darkMode ? -2 : -8),
    pressed: makeHex(base, 120, 15, darkMode ? -10 : -15),
    disabled: makeHex(base, 120, -30, darkMode ? -10 : 25),
  };

  // Apply gradients if enabled
  if (gradientConfig?.enabled) {
    const angle = gradientConfig.angle;

    const nextFrom = gradientConfig.customFrom || navNext.default;
    const nextTo = gradientConfig.customTo || makeHex(hexToHSL(navNext.default), 30, 10, 8);
    Object.assign(navNext, generateButtonGradients(nextFrom, nextTo, angle, darkMode));

    const prevFrom = gradientConfig.customFrom || navPrev.default;
    const prevTo = gradientConfig.customTo || makeHex(hexToHSL(navPrev.default), 20, 5, 8);
    Object.assign(navPrev, generateButtonGradients(prevFrom, prevTo, angle, darkMode));

    const submitFrom = gradientConfig.customFrom || navSubmit.default;
    const submitTo = gradientConfig.customTo || makeHex(hexToHSL(navSubmit.default), 20, 10, 8);
    Object.assign(navSubmit, generateButtonGradients(submitFrom, submitTo, angle, darkMode));
  }

  return {
    primary,
    secondary,
    accent,
    background,
    surface,
    text: textColor,
    textLight,
    navNext,
    navPrev,
    navSubmit,
    progressBar: darkMode ? makeHex(base, 0, 0, 10) : baseHex.toUpperCase(),
    progressTrack: darkMode ? makeHex(base, 0, -40, -20) : makeHex(base, 0, -50, 35),
    highlight: makeHex(base, 45, 20, darkMode ? 15 : 10),
  };
}

// WCAG contrast ratio calculation
function luminance(rgb: RGB): number {
  const [rs, gs, bs] = [rgb.r, rgb.g, rgb.b].map(c => {
    c = c / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

export function contrastRatio(hex1: string, hex2: string): number {
  const l1 = luminance(hexToRGB(hex1));
  const l2 = luminance(hexToRGB(hex2));
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function wcagLevel(ratio: number): { level: string; pass: boolean } {
  if (ratio >= 7) return { level: 'AAA', pass: true };
  if (ratio >= 4.5) return { level: 'AA', pass: true };
  if (ratio >= 3) return { level: 'AA Large', pass: true };
  return { level: 'Fail', pass: false };
}

// Purpose-based button color presets (hue shifts relative to base)
const BUTTON_PURPOSE_PRESETS: Record<string, { hShift: number; sShift: number; lShift: number }> = {
  'primary': { hShift: 0, sShift: 0, lShift: 0 },
  'secondary': { hShift: 30, sShift: -15, lShift: 10 },
  'success': { hShift: 120, sShift: 10, lShift: 0 },
  'danger': { hShift: 0, sShift: 30, lShift: -5 },
  'warning': { hShift: 45, sShift: 20, lShift: 5 },
  'info': { hShift: 200, sShift: 5, lShift: 5 },
  'link': { hShift: 210, sShift: 10, lShift: 10 },
  'cta': { hShift: 150, sShift: 15, lShift: -5 },
  'neutral': { hShift: 0, sShift: -40, lShift: 15 },
};

export function getButtonPurposes(): string[] {
  return Object.keys(BUTTON_PURPOSE_PRESETS);
}

export function generateCustomButtonStates(
  baseHex: string,
  purpose: string,
  darkMode: boolean
): ButtonStates {
  const base = hexToHSL(baseHex);
  const preset = BUTTON_PURPOSE_PRESETS[purpose] || BUTTON_PURPOSE_PRESETS['primary'];

  // For "danger", use absolute red hue
  const defaultHsl = purpose === 'danger'
    ? { h: 0, s: Math.min(100, base.s + preset.sShift), l: Math.max(0, Math.min(100, 45 + (darkMode ? 10 : 0))) }
    : adjustHSL(base, preset.hShift, preset.sShift, darkMode ? preset.lShift + 10 : preset.lShift);

  const defaultHex = hslToHex(defaultHsl);

  return {
    default: defaultHex,
    hover: hslToHex(adjustHSL(defaultHsl, 0, 5, darkMode ? 5 : -8)),
    pressed: hslToHex(adjustHSL(defaultHsl, 0, 5, darkMode ? -5 : -15)),
    disabled: hslToHex(adjustHSL(defaultHsl, 0, -35, darkMode ? -10 : 25)),
  };
}
