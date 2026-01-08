/**
 * Screen 11: The Paywall (Conversion)
 * Header: "Your Profile is Ready."
 */

import { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, Switch } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '@/navigation/types';
import { useSubscriptionStore, useOnboardingStore } from '@/stores';
import { colors, typography, spacing, sizes, shadows } from '@/theme';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function PaywallScreen() {
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const { startFreeTrial, subscribe } = useSubscriptionStore();
  const { completeOnboarding } = useOnboardingStore();

  const [isTrialEnabled, setIsTrialEnabled] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<'yearly' | 'weekly'>('yearly');

  const handleStartTrial = () => {
    if (isTrialEnabled) {
      startFreeTrial();
    } else {
      subscribe(selectedPlan);
    }
    completeOnboarding();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Main' }],
    });
  };

  const handleRestore = () => {
    // Placeholder for restore purchases
    console.log('Restore purchases');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing.lg }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Text style={styles.header}>Your Profile is Ready.</Text>
        <Text style={styles.subtext}>Unlock your psychology-backed insights.</Text>

        {/* Blurred Report Preview */}
        <View style={styles.previewContainer}>
          <View style={styles.blurredPreview}>
            <View style={styles.lockIconContainer}>
              <Text style={styles.lockIcon}>🔒</Text>
            </View>
            <Text style={styles.confidentialBadge}>CONFIDENTIAL</Text>
          </View>
        </View>

        {/* Value List */}
        <View style={styles.valueList}>
          <View style={styles.valueItem}>
            <Text style={styles.valueIcon}>📊</Text>
            <View style={styles.valueTextContainer}>
              <Text style={styles.valueTitle}>Full Dynamics Report</Text>
              <Text style={styles.valueDescription}>
                Understand your "Dance" and core patterns.
              </Text>
            </View>
          </View>

          <View style={styles.valueItem}>
            <Text style={styles.valueIcon}>🤖</Text>
            <View style={styles.valueTextContainer}>
              <Text style={styles.valueTitle}>Melo AI Coach</Text>
              <Text style={styles.valueDescription}>
                24/7 Guidance for difficult relationship moments.
              </Text>
            </View>
          </View>

          <View style={styles.valueItem}>
            <Text style={styles.valueIcon}>🔍</Text>
            <View style={styles.valueTextContainer}>
              <Text style={styles.valueTitle}>Blindspot Detector</Text>
              <Text style={styles.valueDescription}>
                Reveal hidden issues with psychology-backed insights.
              </Text>
            </View>
          </View>
        </View>

        {/* Trial Toggle */}
        <View style={styles.trialToggle}>
          <Text style={styles.trialLabel}>Enable Free Trial</Text>
          <Switch
            value={isTrialEnabled}
            onValueChange={setIsTrialEnabled}
            trackColor={{ false: colors.ui.border, true: colors.accent.coral }}
            thumbColor={colors.text.light}
          />
        </View>

        {/* Pricing Options */}
        <View style={styles.pricingContainer}>
          {/* Yearly Plan */}
          <Pressable
            style={[styles.pricingCard, selectedPlan === 'yearly' && styles.pricingCardSelected]}
            onPress={() => setSelectedPlan('yearly')}
          >
            <View style={styles.bestValueBadge}>
              <Text style={styles.bestValueText}>BEST VALUE</Text>
            </View>
            <View style={styles.pricingContent}>
              <Text style={styles.pricingTitle}>Yearly Access</Text>
              <Text style={styles.pricingPrice}>$39.99/year</Text>
              <Text style={styles.pricingSubtext}>($0.76/week)</Text>
            </View>
            <View
              style={[styles.radioOuter, selectedPlan === 'yearly' && styles.radioOuterSelected]}
            >
              {selectedPlan === 'yearly' && <View style={styles.radioInner} />}
            </View>
          </Pressable>

          {/* Weekly Plan */}
          <Pressable
            style={[styles.pricingCard, selectedPlan === 'weekly' && styles.pricingCardSelected]}
            onPress={() => setSelectedPlan('weekly')}
          >
            <View style={styles.pricingContent}>
              <Text style={styles.pricingTitle}>Weekly Access</Text>
              <Text style={styles.pricingPrice}>$6.99/week</Text>
            </View>
            <View
              style={[styles.radioOuter, selectedPlan === 'weekly' && styles.radioOuterSelected]}
            >
              {selectedPlan === 'weekly' && <View style={styles.radioInner} />}
            </View>
          </Pressable>
        </View>
      </ScrollView>

      {/* Bottom Section */}
      <View style={[styles.bottomContainer, { paddingBottom: insets.bottom + spacing.sm }]}>
        <Pressable style={styles.ctaButton} onPress={handleStartTrial}>
          <Text style={styles.ctaButtonText}>
            {isTrialEnabled ? 'Start Free Trial' : 'Unlock Now'}
          </Text>
          <Text style={styles.ctaArrow}>→</Text>
        </Pressable>

        {/* Footer Links */}
        <View style={styles.footerLinks}>
          <Pressable onPress={handleRestore}>
            <Text style={styles.footerLink}>RESTORE</Text>
          </Pressable>
          <Text style={styles.footerDivider}>•</Text>
          <Pressable>
            <Text style={styles.footerLink}>TERMS</Text>
          </Pressable>
          <Text style={styles.footerDivider}>•</Text>
          <Pressable>
            <Text style={styles.footerLink}>PRIVACY</Text>
          </Pressable>
        </View>
      </View>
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
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
  },
  header: {
    ...typography.displayMedium,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  subtext: {
    ...typography.bodyMedium,
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  previewContainer: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  blurredPreview: {
    width: 150,
    height: 100,
    backgroundColor: colors.glass.whiteMedium,
    borderRadius: sizes.cardRadius.large,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.medium,
  },
  lockIconContainer: {
    marginBottom: spacing.xs,
  },
  lockIcon: {
    fontSize: 28,
  },
  confidentialBadge: {
    ...typography.labelSmall,
    color: colors.text.tertiary,
    backgroundColor: colors.ui.borderLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 4,
  },
  valueList: {
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  valueItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  valueIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  valueTextContainer: {
    flex: 1,
  },
  valueTitle: {
    ...typography.titleMedium,
    color: colors.text.primary,
    marginBottom: 2,
  },
  valueDescription: {
    ...typography.bodySmall,
    color: colors.text.secondary,
  },
  trialToggle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.secondary.cream,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: sizes.cardRadius.medium,
    marginBottom: spacing.lg,
  },
  trialLabel: {
    ...typography.titleMedium,
    color: colors.text.primary,
  },
  pricingContainer: {
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  pricingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.secondary.cream,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: sizes.cardRadius.medium,
    borderWidth: 2,
    borderColor: 'transparent',
    position: 'relative',
    overflow: 'visible',
  },
  pricingCardSelected: {
    borderColor: colors.accent.coral,
    backgroundColor: colors.secondary.warmWhite,
  },
  bestValueBadge: {
    position: 'absolute',
    top: -10,
    left: spacing.md,
    backgroundColor: '#FFB74D',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 4,
  },
  bestValueText: {
    ...typography.labelSmall,
    color: colors.text.primary,
    fontWeight: '700',
  },
  pricingContent: {
    flex: 1,
  },
  pricingTitle: {
    ...typography.titleMedium,
    color: colors.text.primary,
  },
  pricingPrice: {
    ...typography.bodyMedium,
    color: colors.text.secondary,
  },
  pricingSubtext: {
    ...typography.labelSmall,
    color: colors.accent.sageGreen,
  },
  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.ui.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioOuterSelected: {
    borderColor: colors.accent.coral,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.accent.coral,
  },
  bottomContainer: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    backgroundColor: colors.secondary.softSand,
  },
  ctaButton: {
    flexDirection: 'row',
    backgroundColor: colors.accent.coral,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xxl,
    borderRadius: sizes.buttonRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  ctaButtonText: {
    ...typography.button,
    color: colors.text.light,
    marginRight: spacing.xs,
  },
  ctaArrow: {
    ...typography.button,
    color: colors.text.light,
  },
  footerLinks: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerLink: {
    ...typography.labelSmall,
    color: colors.text.tertiary,
  },
  footerDivider: {
    ...typography.labelSmall,
    color: colors.text.tertiary,
    marginHorizontal: spacing.sm,
  },
});
