import { darkColors, lightColors } from './colors';
import { fontSize, fontWeight, radius, spacing } from './tokens';

const shared = { spacing, radius, fontSize, fontWeight };

export const lightTheme = { ...shared, colors: lightColors, isDark: false };
export const darkTheme = { ...shared, colors: darkColors, isDark: true };

export type Theme = typeof lightTheme;