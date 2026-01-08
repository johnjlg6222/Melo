/**
 * Profile Screen
 * User settings and profile management
 */

import { View, Text, StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@/navigation/types';
import { useUserStore, useSubscriptionStore, useOnboardingStore } from '@/stores';
import { colors, typography, spacing, sizes, shadows } from '@/theme';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function ProfileScreen() {
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const { profile, resetProfile } = useUserStore();
  const { subscription, resetSubscription, getTrialDaysRemaining } = useSubscriptionStore();
  const { resetOnboarding } = useOnboardingStore();

  const handleManageSubscription = () => {
    Alert.alert(
      'Subscription',
      subscription.isSubscribed
        ? 'You have an active subscription. Manage in App Store settings.'
        : subscription.isTrial
          ? `You have ${getTrialDaysRemaining()} days left in your trial.`
          : 'Start a subscription to unlock all features.',
      [{ text: 'OK' }]
    );
  };

  const handleRestorePurchases = () => {
    Alert.alert('Restore', 'Checking for previous purchases...', [{ text: 'OK' }]);
  };

  const handleResetApp = () => {
    Alert.alert('Reset App', 'This will clear all your data and start fresh. Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Reset',
        style: 'destructive',
        onPress: () => {
          resetProfile();
          resetSubscription();
          resetOnboarding();
          navigation.reset({
            index: 0,
            routes: [{ name: 'Onboarding' }],
          });
        },
      },
    ]);
  };

  // Format relationship info
  const formatDuration = (duration: string | null) => {
    const map: Record<string, string> = {
      less_than_6_months: 'Less than 6 months',
      '6_months_to_2_years': '6 months to 2 years',
      '2_to_5_years': '2 to 5 years',
      '5_plus_years': '5+ years',
      complicated: "It's complicated",
    };
    return duration ? map[duration] || duration : 'Not set';
  };

  const formatStatus = (status: string | null) => {
    const map: Record<string, string> = {
      dating: 'Dating',
      living_together: 'Living Together',
      married: 'Married',
      long_distance: 'Long Distance',
      engaged: 'Engaged',
      separated: 'Separated',
    };
    return status ? map[status] || status : 'Not set';
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profile</Text>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarLarge}>
            <Text style={styles.avatarEmoji}>👤</Text>
          </View>
          <Text style={styles.partnerLabel}>Your Partner</Text>
          <Text style={styles.partnerName}>{profile.partnerName || 'Not set'}</Text>
        </View>

        {/* Relationship Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Relationship Info</Text>

          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Duration</Text>
              <Text style={styles.infoValue}>
                {formatDuration(profile.relationshipDuration)}
              </Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Status</Text>
              <Text style={styles.infoValue}>{formatStatus(profile.relationshipStatus)}</Text>
            </View>
          </View>
        </View>

        {/* Subscription */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Subscription</Text>

          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Plan</Text>
              <Text style={styles.infoValue}>
                {subscription.isSubscribed
                  ? subscription.subscriptionType === 'yearly'
                    ? 'Yearly'
                    : 'Weekly'
                  : subscription.isTrial
                    ? 'Free Trial'
                    : 'None'}
              </Text>
            </View>
            {subscription.isTrial && (
              <>
                <View style={styles.divider} />
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Days Remaining</Text>
                  <Text style={[styles.infoValue, styles.trialValue]}>
                    {getTrialDaysRemaining()} days
                  </Text>
                </View>
              </>
            )}
          </View>

          <Pressable style={styles.actionButton} onPress={handleManageSubscription}>
            <Text style={styles.actionButtonText}>Manage Subscription</Text>
          </Pressable>

          <Pressable style={styles.linkButton} onPress={handleRestorePurchases}>
            <Text style={styles.linkButtonText}>Restore Purchases</Text>
          </Pressable>
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>

          <Pressable style={styles.settingItem}>
            <Text style={styles.settingIcon}>🔔</Text>
            <Text style={styles.settingLabel}>Notifications</Text>
            <Text style={styles.settingArrow}>→</Text>
          </Pressable>

          <Pressable style={styles.settingItem}>
            <Text style={styles.settingIcon}>🔒</Text>
            <Text style={styles.settingLabel}>Privacy</Text>
            <Text style={styles.settingArrow}>→</Text>
          </Pressable>

          <Pressable style={styles.settingItem}>
            <Text style={styles.settingIcon}>📄</Text>
            <Text style={styles.settingLabel}>Terms of Service</Text>
            <Text style={styles.settingArrow}>→</Text>
          </Pressable>

          <Pressable style={styles.settingItem}>
            <Text style={styles.settingIcon}>❓</Text>
            <Text style={styles.settingLabel}>Help & Support</Text>
            <Text style={styles.settingArrow}>→</Text>
          </Pressable>
        </View>

        {/* Danger Zone */}
        <View style={styles.section}>
          <Pressable style={styles.dangerButton} onPress={handleResetApp}>
            <Text style={styles.dangerButtonText}>Reset App Data</Text>
          </Pressable>
        </View>

        {/* Version */}
        <Text style={styles.versionText}>Melo v1.0.0</Text>
      </ScrollView>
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
  header: {
    paddingVertical: spacing.xl,
  },
  headerTitle: {
    ...typography.headlineLarge,
    color: colors.text.primary,
  },
  profileCard: {
    backgroundColor: colors.secondary.cream,
    borderRadius: sizes.cardRadius.large,
    padding: spacing.xl,
    alignItems: 'center',
    marginBottom: spacing.xl,
    ...shadows.medium,
  },
  avatarLarge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.melo.empathy.end,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  avatarEmoji: {
    fontSize: 40,
  },
  partnerLabel: {
    ...typography.labelSmall,
    color: colors.text.tertiary,
    marginBottom: spacing.xxs,
  },
  partnerName: {
    ...typography.headlineMedium,
    color: colors.text.primary,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.titleMedium,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  infoCard: {
    backgroundColor: colors.secondary.cream,
    borderRadius: sizes.cardRadius.medium,
    padding: spacing.md,
    ...shadows.small,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  infoLabel: {
    ...typography.bodyMedium,
    color: colors.text.secondary,
  },
  infoValue: {
    ...typography.bodyMedium,
    color: colors.text.primary,
    fontWeight: '500',
  },
  trialValue: {
    color: colors.accent.coral,
  },
  divider: {
    height: 1,
    backgroundColor: colors.ui.borderLight,
  },
  actionButton: {
    backgroundColor: colors.accent.coral,
    paddingVertical: spacing.md,
    borderRadius: sizes.buttonRadius.large,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  actionButtonText: {
    ...typography.button,
    color: colors.text.light,
  },
  linkButton: {
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  linkButtonText: {
    ...typography.bodyMedium,
    color: colors.accent.coral,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.secondary.cream,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: sizes.cardRadius.medium,
    marginBottom: spacing.sm,
    ...shadows.small,
  },
  settingIcon: {
    fontSize: 20,
    marginRight: spacing.md,
  },
  settingLabel: {
    ...typography.bodyMedium,
    color: colors.text.primary,
    flex: 1,
  },
  settingArrow: {
    ...typography.bodyMedium,
    color: colors.text.tertiary,
  },
  dangerButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.ui.error,
    paddingVertical: spacing.md,
    borderRadius: sizes.buttonRadius.large,
    alignItems: 'center',
  },
  dangerButtonText: {
    ...typography.button,
    color: colors.ui.error,
  },
  versionText: {
    ...typography.labelSmall,
    color: colors.text.tertiary,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
});
