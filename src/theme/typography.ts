/**
 * Melo App Typography System
 * Headings: Nunito / Outfit (Bold, rounded sans-serif) - Friendly and approachable
 * Body: Lato / Inter (Medium weight) - Highly legible for reading analysis
 */

import { TextStyle } from 'react-native';

// Font family names as loaded by expo-google-fonts
export const fontFamilies = {
  // Headings
  nunito: {
    regular: 'Nunito_400Regular',
    medium: 'Nunito_500Medium',
    semiBold: 'Nunito_600SemiBold',
    bold: 'Nunito_700Bold',
    extraBold: 'Nunito_800ExtraBold',
  },
  outfit: {
    regular: 'Outfit_400Regular',
    medium: 'Outfit_500Medium',
    semiBold: 'Outfit_600SemiBold',
    bold: 'Outfit_700Bold',
  },
  // Body text
  lato: {
    regular: 'Lato_400Regular',
    bold: 'Lato_700Bold',
  },
  inter: {
    regular: 'Inter_400Regular',
    medium: 'Inter_500Medium',
    semiBold: 'Inter_600SemiBold',
    bold: 'Inter_700Bold',
  },
} as const;

// Typography scale
export const typography = {
  // Display - Large headlines (Splash screens)
  displayLarge: {
    fontFamily: fontFamilies.nunito.bold,
    fontSize: 36,
    lineHeight: 44,
    letterSpacing: -0.5,
  } as TextStyle,

  displayMedium: {
    fontFamily: fontFamilies.nunito.bold,
    fontSize: 32,
    lineHeight: 40,
    letterSpacing: -0.25,
  } as TextStyle,

  // Headlines
  headlineLarge: {
    fontFamily: fontFamilies.nunito.bold,
    fontSize: 28,
    lineHeight: 36,
  } as TextStyle,

  headlineMedium: {
    fontFamily: fontFamilies.nunito.semiBold,
    fontSize: 24,
    lineHeight: 32,
  } as TextStyle,

  headlineSmall: {
    fontFamily: fontFamilies.nunito.semiBold,
    fontSize: 20,
    lineHeight: 28,
  } as TextStyle,

  // Titles
  titleLarge: {
    fontFamily: fontFamilies.nunito.semiBold,
    fontSize: 18,
    lineHeight: 26,
  } as TextStyle,

  titleMedium: {
    fontFamily: fontFamilies.nunito.medium,
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0.15,
  } as TextStyle,

  titleSmall: {
    fontFamily: fontFamilies.nunito.medium,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.1,
  } as TextStyle,

  // Body text
  bodyLarge: {
    fontFamily: fontFamilies.lato.regular,
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0.5,
  } as TextStyle,

  bodyMedium: {
    fontFamily: fontFamilies.lato.regular,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.25,
  } as TextStyle,

  bodySmall: {
    fontFamily: fontFamilies.lato.regular,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.4,
  } as TextStyle,

  // Labels
  labelLarge: {
    fontFamily: fontFamilies.inter.medium,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.1,
  } as TextStyle,

  labelMedium: {
    fontFamily: fontFamilies.inter.medium,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.5,
  } as TextStyle,

  labelSmall: {
    fontFamily: fontFamilies.inter.medium,
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 0.5,
  } as TextStyle,

  // Button text
  button: {
    fontFamily: fontFamilies.nunito.semiBold,
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0.5,
  } as TextStyle,

  buttonSmall: {
    fontFamily: fontFamilies.nunito.semiBold,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.25,
  } as TextStyle,
} as const;

export type TypographyKeys = keyof typeof typography;
