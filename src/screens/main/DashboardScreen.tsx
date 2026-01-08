/**
 * Dashboard Screen (Home)
 * The main landing screen after paywall
 */

import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import Slider from '@react-native-community/slider';
import type { MainTabScreenProps } from '@/navigation/types';
import { useUserStore, useSubscriptionStore } from '@/stores';
import { colors, typography, spacing, sizes, shadows } from '@/theme';

type Props = MainTabScreenProps<'Dashboard'>;

export default function DashboardScreen() {
  const navigation = useNavigation<Props['navigation']>();
  const insets = useSafeAreaInsets();
  const { profile, addMoodEntry } = useUserStore();
  const { subscription, getTrialDaysRemaining } = useSubscriptionStore();

  const [moodScore, setMoodScore] = useState(5);

  // Get greeting based on time of day
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const handleMoodSubmit = () => {
    addMoodEntry({
      date: new Date().toISOString(),
      moodScore,
    });
  };

  const trialDays = getTrialDaysRemaining();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Trial Banner */}
        {subscription.isTrial && trialDays > 0 && (
          <View style={styles.trialBanner}>
            <Text style={styles.trialText}>
              🎉 {trialDays} day{trialDays !== 1 ? 's' : ''} left in your free trial
            </Text>
          </View>
        )}

        {/* Greeting */}
        <View style={styles.greetingContainer}>
          <Text style={styles.greeting}>
            {getGreeting()}. How are you and {profile.partnerName || 'your partner'} today?
          </Text>
        </View>

        {/* Mood Slider Card */}
        <View style={styles.moodCard}>
          <Text style={styles.moodTitle}>Daily Pulse</Text>
          <Text style={styles.moodSubtitle}>How connected do you feel right now?</Text>

          <View style={styles.sliderContainer}>
            <Text style={styles.sliderLabel}>😔</Text>
            <View style={styles.sliderWrapper}>
              <Slider
                style={styles.slider}
                minimumValue={1}
                maximumValue={10}
                step={1}
                value={moodScore}
                onValueChange={setMoodScore}
                minimumTrackTintColor={colors.accent.coral}
                maximumTrackTintColor={colors.ui.border}
                thumbTintColor={colors.accent.coral}
              />
              <View style={styles.sliderLabels}>
                <Text style={styles.sliderLabelText}>Disconnected</Text>
                <Text style={styles.sliderValue}>{moodScore}</Text>
                <Text style={styles.sliderLabelText}>In Sync</Text>
              </View>
            </View>
            <Text style={styles.sliderLabel}>🥰</Text>
          </View>

          <Pressable style={styles.moodButton} onPress={handleMoodSubmit}>
            <Text style={styles.moodButtonText}>Log Today's Pulse</Text>
          </Pressable>
        </View>

        {/* Quick Actions */}
        <View style={styles.actionsContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>

          <View style={styles.actionsGrid}>
            <Pressable
              style={styles.actionCard}
              onPress={() => navigation.navigate('Report' as never)}
            >
              <Text style={styles.actionIcon}>📊</Text>
              <Text style={styles.actionTitle}>View Report</Text>
              <Text style={styles.actionSubtitle}>Your dynamics analysis</Text>
            </Pressable>

            <Pressable
              style={styles.actionCard}
              onPress={() => navigation.navigate('Journal' as never)}
            >
              <Text style={styles.actionIcon}>📝</Text>
              <Text style={styles.actionTitle}>Journal</Text>
              <Text style={styles.actionSubtitle}>Guided reflection</Text>
            </Pressable>

            <Pressable
              style={styles.actionCard}
              onPress={() => navigation.navigate('Coach' as never)}
            >
              <Text style={styles.actionIcon}>💬</Text>
              <Text style={styles.actionTitle}>Talk to Melo</Text>
              <Text style={styles.actionSubtitle}>AI guidance</Text>
            </Pressable>

            <Pressable style={styles.actionCard}>
              <Text style={styles.actionIcon}>💡</Text>
              <Text style={styles.actionTitle}>Daily Tip</Text>
              <Text style={styles.actionSubtitle}>Grow together</Text>
            </Pressable>
          </View>
        </View>

        {/* Dynamics Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <Text style={styles.summaryTitle}>Your Dynamics Summary</Text>
            <Pressable onPress={() => navigation.navigate('Report' as never)}>
              <Text style={styles.viewAllLink}>View Full Report →</Text>
            </Pressable>
          </View>

          <View style={styles.summaryContent}>
            <View style={styles.summaryItem}>
              <View style={[styles.summaryDot, { backgroundColor: colors.accent.coral }]} />
              <Text style={styles.summaryLabel}>Communication</Text>
              <Text style={styles.summaryValue}>72%</Text>
            </View>
            <View style={styles.summaryItem}>
              <View style={[styles.summaryDot, { backgroundColor: colors.accent.sageGreen }]} />
              <Text style={styles.summaryLabel}>Intimacy</Text>
              <Text style={styles.summaryValue}>65%</Text>
            </View>
            <View style={styles.summaryItem}>
              <View style={[styles.summaryDot, { backgroundColor: colors.primary.warmPlum }]} />
              <Text style={styles.summaryLabel}>Stability</Text>
              <Text style={styles.summaryValue}>78%</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* FAB for AI Coach */}
      <Pressable
        style={[styles.fab, { bottom: insets.bottom + sizes.tabBarHeight + spacing.md }]}
        onPress={() => navigation.navigate('Coach' as never)}
      >
        <Text style={styles.fabIcon}>🫧</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.secondary.softSand,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.massive,
  },
  trialBanner: {
    backgroundColor: colors.accent.coral + '20',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: sizes.cardRadius.small,
    marginTop: spacing.md,
  },
  trialText: {
    ...typography.labelMedium,
    color: colors.accent.coral,
    textAlign: 'center',
  },
  greetingContainer: {
    paddingVertical: spacing.xl,
  },
  greeting: {
    ...typography.headlineMedium,
    color: colors.text.primary,
  },
  moodCard: {
    backgroundColor: colors.secondary.cream,
    borderRadius: sizes.cardRadius.large,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    ...shadows.medium,
  },
  moodTitle: {
    ...typography.titleLarge,
    color: colors.text.primary,
    marginBottom: spacing.xxs,
  },
  moodSubtitle: {
    ...typography.bodySmall,
    color: colors.text.secondary,
    marginBottom: spacing.lg,
  },
  sliderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  sliderLabel: {
    fontSize: 24,
  },
  sliderWrapper: {
    flex: 1,
    marginHorizontal: spacing.sm,
  },
  slider: {
    height: 40,
  },
  sliderLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sliderLabelText: {
    ...typography.labelSmall,
    color: colors.text.tertiary,
  },
  sliderValue: {
    ...typography.titleLarge,
    color: colors.accent.coral,
  },
  moodButton: {
    backgroundColor: colors.accent.coral,
    paddingVertical: spacing.sm,
    borderRadius: sizes.buttonRadius.large,
    alignItems: 'center',
  },
  moodButtonText: {
    ...typography.buttonSmall,
    color: colors.text.light,
  },
  actionsContainer: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.titleMedium,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  actionCard: {
    width: '48%',
    backgroundColor: colors.secondary.cream,
    borderRadius: sizes.cardRadius.medium,
    padding: spacing.md,
    ...shadows.small,
  },
  actionIcon: {
    fontSize: 28,
    marginBottom: spacing.xs,
  },
  actionTitle: {
    ...typography.titleSmall,
    color: colors.text.primary,
    marginBottom: 2,
  },
  actionSubtitle: {
    ...typography.labelSmall,
    color: colors.text.tertiary,
  },
  summaryCard: {
    backgroundColor: colors.secondary.cream,
    borderRadius: sizes.cardRadius.large,
    padding: spacing.lg,
    ...shadows.medium,
  },
  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  summaryTitle: {
    ...typography.titleMedium,
    color: colors.text.primary,
  },
  viewAllLink: {
    ...typography.labelMedium,
    color: colors.accent.coral,
  },
  summaryContent: {
    gap: spacing.md,
  },
  summaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  summaryDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: spacing.sm,
  },
  summaryLabel: {
    ...typography.bodyMedium,
    color: colors.text.secondary,
    flex: 1,
  },
  summaryValue: {
    ...typography.titleMedium,
    color: colors.text.primary,
  },
  fab: {
    position: 'absolute',
    right: spacing.lg,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.accent.coral,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.large,
  },
  fabIcon: {
    fontSize: 30,
  },
});
