/**
 * Melo App Spacing & Layout System
 * Consistent spacing scale for margins, padding, and gaps
 */

// Base spacing unit (4px)
const BASE = 4;

export const spacing = {
  // Core spacing scale
  none: 0,
  xxs: BASE, // 4
  xs: BASE * 2, // 8
  sm: BASE * 3, // 12
  md: BASE * 4, // 16
  lg: BASE * 5, // 20
  xl: BASE * 6, // 24
  xxl: BASE * 8, // 32
  xxxl: BASE * 10, // 40
  huge: BASE * 12, // 48
  massive: BASE * 16, // 64
} as const;

// Screen padding
export const screenPadding = {
  horizontal: spacing.lg, // 20
  vertical: spacing.md, // 16
  bottom: spacing.xxxl, // 40 (for bottom navigation)
} as const;

// Component sizes
export const sizes = {
  // Buttons
  buttonHeight: {
    small: 36,
    medium: 48,
    large: 56,
  },
  buttonRadius: {
    small: 8,
    medium: 12,
    large: 24, // Pill shape
    full: 9999, // Fully rounded
  },

  // Cards
  cardRadius: {
    small: 12,
    medium: 16,
    large: 24,
  },
  cardPadding: {
    small: spacing.sm,
    medium: spacing.md,
    large: spacing.xl,
  },

  // Inputs
  inputHeight: 52,
  inputRadius: 12,
  inputPadding: spacing.md,

  // Icons
  iconSize: {
    small: 16,
    medium: 24,
    large: 32,
    xlarge: 48,
  },

  // Avatar/Profile
  avatarSize: {
    small: 32,
    medium: 48,
    large: 80,
    xlarge: 120,
  },

  // Mascot (Melo)
  meloSize: {
    small: 60,
    medium: 100,
    large: 150,
    xlarge: 200,
  },

  // Bottom sheet
  bottomSheetRadius: 24,

  // Navigation
  tabBarHeight: 80,
  headerHeight: 56,
} as const;

// Shadow presets
export const shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 16,
    elevation: 8,
  },
  glow: (color: string) => ({
    shadowColor: color,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 6,
  }),
} as const;

// Glassmorphism blur
export const blur = {
  light: 8,
  medium: 12,
  heavy: 20,
} as const;

export type SpacingKeys = keyof typeof spacing;
export type SizeKeys = keyof typeof sizes;
