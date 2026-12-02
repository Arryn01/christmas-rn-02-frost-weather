// ─── Layer 1: your palette ───────────────────────────────
export const neutrals = {
  black: '#323232',
  white: '#f2f2f2',
  paper: '#ffffff', // light-mode cards
  charcoal: '#3e3e3e', // dark-mode cards
  slate: '#5f5f5f', // light-mode muted text
} as const;

export const hues = {
  red:     { light: '#e89c9c', base: '#e05555', dark: '#b44c4c' },
  orange:  { light: '#f0b98e', base: '#ee8a3c', dark: '#bf743a' },
  yellow:  { light: '#f2db97', base: '#f2c94c', dark: '#c2a346' },
  green:   { light: '#a1d1a7', base: '#5fb66a', dark: '#54955c' },
  teal:    { light: '#90d0c9', base: '#3fb5a8', dark: '#3c948a' },
  sky:     { light: '#96c7e8', base: '#4aa3df', dark: '#4487b4' },
  blue:    { light: '#97b3e3', base: '#4d7fd6', dark: '#466cad' },
  purple:  { light: '#b9a3e1', base: '#8a62d3', dark: '#7456ab' },
  magenta: { light: '#d19fd9', base: '#b65bc4', dark: '#9551a0' },
  pink:    { light: '#e8a2c3', base: '#e0609c', dark: '#b45482' },
  brown:   { light: '#c2a896', base: '#9a6b4b', dark: '#805d45' },
  grey:    { light: '#b9b9b9', base: '#8a8a8a', dark: '#747474' },
} as const;

export type Hue = keyof typeof hues;
export type Shade = keyof (typeof hues)[Hue];

export type ColorTokens = {
  background: string;
  surface: string;
  text: string;
  textMuted: string;
  border: string;
  borderStrong: string;
  primary: string;
  onPrimary: string;
  secondary: string;
  onSecondary: string;
  danger: string;
  success: string;
};

export type ColorName = keyof ColorTokens;

// ─── Layer 2: semantic tokens ────────────────────────────
export const lightColors: ColorTokens = {
  background: neutrals.white,
  surface: neutrals.paper,
  text: neutrals.black,
  textMuted: neutrals.slate,
  border: hues.grey.light,
  borderStrong: hues.grey.base,
  primary: hues.blue.base,
  secondary: hues.blue.dark,
  onPrimary: neutrals.white,
  onSecondary: neutrals.white,
  danger: hues.red.dark,
  success: hues.green.dark,
};

export const darkColors: ColorTokens = {
  background: neutrals.black,
  surface: neutrals.charcoal,
  text: neutrals.white,
  textMuted: hues.grey.light,
  border: hues.grey.dark,
  borderStrong: hues.grey.base,
  primary: hues.blue.base,
  secondary: hues.blue.dark,
  onPrimary: neutrals.black,
  onSecondary: neutrals.black,
  danger: hues.red.light,
  success: hues.green.light,
};