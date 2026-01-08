/**
 * Melo App Color Palette
 * Design System: Warm, earthy tones - "warm hug" combined with "clarity session"
 */

export const colors = {
  // Primary Backgrounds (Onboarding - Deep immersion)
  primary: {
    terracotta: '#C05850',
    warmPlum: '#4A235A',
    terracottaDark: '#A04840',
    warmPlumLight: '#6A3580',
  },

  // Secondary Backgrounds (Dashboard - Reduced eye strain)
  secondary: {
    softSand: '#FDF6E3',
    cream: '#FFFDD0',
    warmWhite: '#FAF8F5',
    lightPeach: '#FFF5EE',
  },

  // Accent Colors
  accent: {
    coral: '#FF6F61', // Primary action buttons (High emphasis)
    coralDark: '#E65A4F',
    coralLight: '#FF8A7A',
    sageGreen: '#88B04B', // Success states, growth
    sageGreenDark: '#6D9338',
    sageGreenLight: '#A3C76A',
  },

  // Melo Mascot Gradient States
  melo: {
    welcome: {
      start: '#FF8C69', // Warm orange
      end: '#FFB347', // Soft orange/pink
    },
    listening: {
      start: '#5F9EA0', // Calm teal
      end: '#4682B4', // Steel blue
    },
    empathy: {
      start: '#DDA0DD', // Plum
      end: '#E6E6FA', // Lavender
    },
  },

  // Glassmorphism
  glass: {
    white: 'rgba(255, 255, 255, 0.2)',
    whiteMedium: 'rgba(255, 255, 255, 0.4)',
    whiteSolid: 'rgba(255, 255, 255, 0.85)',
    border: 'rgba(255, 255, 255, 0.3)',
    borderLight: 'rgba(255, 255, 255, 0.15)',
    dark: 'rgba(0, 0, 0, 0.1)',
  },

  // Text Colors
  text: {
    primary: '#2D2D2D',
    secondary: '#5A5A5A',
    tertiary: '#8A8A8A',
    light: '#FFFFFF',
    lightSecondary: 'rgba(255, 255, 255, 0.8)',
    lightTertiary: 'rgba(255, 255, 255, 0.6)',
  },

  // UI Elements
  ui: {
    border: '#E5E5E5',
    borderLight: '#F0F0F0',
    divider: '#EEEEEE',
    disabled: '#CCCCCC',
    error: '#E53935',
    warning: '#FFA726',
    success: '#66BB6A',
    info: '#42A5F5',
  },

  // Shadows
  shadow: {
    light: 'rgba(0, 0, 0, 0.08)',
    medium: 'rgba(0, 0, 0, 0.12)',
    dark: 'rgba(0, 0, 0, 0.2)',
  },
} as const;

// Gradient presets for LinearGradient
export const gradients = {
  onboardingBackground: [colors.primary.terracotta, colors.primary.warmPlum],
  meloWelcome: [colors.melo.welcome.start, colors.melo.welcome.end],
  meloListening: [colors.melo.listening.start, colors.melo.listening.end],
  meloEmpathy: [colors.melo.empathy.start, colors.melo.empathy.end],
  coralButton: [colors.accent.coral, colors.accent.coralDark],
  sageSuccess: [colors.accent.sageGreen, colors.accent.sageGreenDark],
} as const;

export type ColorKeys = keyof typeof colors;
export type GradientKeys = keyof typeof gradients;
