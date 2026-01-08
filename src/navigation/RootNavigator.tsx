/**
 * Root Navigator - Main navigation container
 * Handles routing between Onboarding and Main app
 */

import { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import type { RootStackParamList } from './types';
import { colors } from '@/theme';
import { useOnboardingStore, useSubscriptionStore } from '@/stores';

import { OnboardingNavigator } from './OnboardingNavigator';
import { MainNavigator } from './MainNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const [isLoading, setIsLoading] = useState(true);
  const { progress } = useOnboardingStore();
  const { subscription, checkTrialStatus, isAccessGranted } = useSubscriptionStore();

  useEffect(() => {
    // Check subscription/trial status on mount
    checkTrialStatus();
    // Small delay to allow stores to hydrate from SecureStore
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [checkTrialStatus]);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.accent.coral} />
      </View>
    );
  }

  // Determine initial route based on onboarding and subscription status
  const hasCompletedOnboarding = progress.isCompleted;
  const hasAccess = isAccessGranted();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'fade',
      }}
      initialRouteName={hasCompletedOnboarding && hasAccess ? 'Main' : 'Onboarding'}
    >
      <Stack.Screen name="Onboarding" component={OnboardingNavigator} />
      <Stack.Screen name="Main" component={MainNavigator} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary.terracotta,
  },
});

export default RootNavigator;
