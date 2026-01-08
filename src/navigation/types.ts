/**
 * Navigation Type Definitions
 */

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';

// Root Stack (contains Onboarding, Main Tabs, Paywall)
export type RootStackParamList = {
  Onboarding: NavigatorScreenParams<OnboardingStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
  Paywall: undefined;
};

// Onboarding Stack (11 screens)
export type OnboardingStackParamList = {
  Promise: undefined; // Screen 1: The Promise (Splash)
  Hook: undefined; // Screen 2: The Hook
  Duration: undefined; // Screen 3: Relationship Duration
  PartnerName: undefined; // Screen 4: Partner Name Input
  Status: undefined; // Screen 5: Relationship Status
  Validation: undefined; // Screen 6: Emotional Validation
  PainPoints: undefined; // Screen 7: Pain Points (multi-select)
  Mirror: undefined; // Screen 8: Relatability Scenario
  Vision: undefined; // Screen 9: Graph Animation
  Analysis: undefined; // Screen 10: Simulated Loading
  PaywallScreen: undefined; // Screen 11: Paywall
};

// Main Tab Navigator
export type MainTabParamList = {
  Dashboard: undefined;
  Report: undefined;
  Journal: undefined;
  Coach: undefined;
  Profile: undefined;
};

// Screen props types
export type RootStackScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  T
>;

export type OnboardingScreenProps<T extends keyof OnboardingStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<OnboardingStackParamList, T>,
  RootStackScreenProps<keyof RootStackParamList>
>;

export type MainTabScreenProps<T extends keyof MainTabParamList> = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, T>,
  RootStackScreenProps<keyof RootStackParamList>
>;

// Global declaration for typed navigation
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
