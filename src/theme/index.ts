/**
 * Melo App Theme
 * Central export for all theme constants
 */

export { colors, gradients } from './colors';
export type { ColorKeys, GradientKeys } from './colors';

export { typography, fontFamilies } from './typography';
export type { TypographyKeys } from './typography';

export { spacing, screenPadding, sizes, shadows, blur } from './spacing';
export type { SpacingKeys, SizeKeys } from './spacing';

// Theme object for easy access
export const theme = {
  colors: require('./colors').colors,
  gradients: require('./colors').gradients,
  typography: require('./typography').typography,
  fontFamilies: require('./typography').fontFamilies,
  spacing: require('./spacing').spacing,
  screenPadding: require('./spacing').screenPadding,
  sizes: require('./spacing').sizes,
  shadows: require('./spacing').shadows,
  blur: require('./spacing').blur,
} as const;

export default theme;
