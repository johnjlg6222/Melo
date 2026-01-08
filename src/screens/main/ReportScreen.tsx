/**
 * Report Screen - The Dynamics Report
 * Displays radar chart, patterns, and attachment style
 */

import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useUserStore } from '@/stores';
import { colors, typography, spacing, sizes, shadows } from '@/theme';

// Mock data for the dynamics report
const mockReport = {
  intimacy: 65,
  communication: 72,
  stability: 78,
  communicationStyle: {
    type: 'The Pursuer / Distancer Dynamic',
    description:
      'Based on your answers, you often seek connection (Pursuer) when anxious, which may cause your partner to withdraw (Distancer) to regulate their emotions. This creates a cycle.',
  },
  attachmentLean: {
    primary: 'anxious' as const,
    score: 35, // 0 = full anxious, 50 = secure, 100 = full avoidant
    description:
      'You lean slightly Anxious, meaning you value frequent reassurance and may feel concerned when your partner seems distant.',
  },
  recommendations: [
    'Practice pausing before seeking reassurance',
    'Notice physical sensations when feeling anxious',
    'Share feelings using "I" statements',
    'Create a daily connection ritual',
  ],
};

export default function ReportScreen() {
  const insets = useSafeAreaInsets();
  const { profile } = useUserStore();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Your Dynamics Report</Text>
          <Text style={styles.headerSubtitle}>
            Understanding your relationship with {profile.partnerName || 'your partner'}
          </Text>
        </View>

        {/* Radar Chart Placeholder */}
        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>Relationship Health</Text>
          <View style={styles.chartPlaceholder}>
            <View style={styles.radarContainer}>
              {/* Simplified radar visualization */}
              <View style={styles.radarCenter}>
                <Text style={styles.radarLabel}>Intimacy</Text>
                <Text style={styles.radarValue}>{mockReport.intimacy}%</Text>
              </View>
              <View style={[styles.radarPoint, styles.radarPointTop]}>
                <Text style={styles.radarPointLabel}>Communication</Text>
                <Text style={styles.radarPointValue}>{mockReport.communication}%</Text>
              </View>
              <View style={[styles.radarPoint, styles.radarPointLeft]}>
                <Text style={styles.radarPointLabel}>Intimacy</Text>
                <Text style={styles.radarPointValue}>{mockReport.intimacy}%</Text>
              </View>
              <View style={[styles.radarPoint, styles.radarPointRight]}>
                <Text style={styles.radarPointLabel}>Stability</Text>
                <Text style={styles.radarPointValue}>{mockReport.stability}%</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Communication Style */}
        <View style={styles.patternCard}>
          <View style={styles.patternHeader}>
            <Text style={styles.patternIcon}>🗣️</Text>
            <Text style={styles.patternCategory}>Communication Style</Text>
          </View>
          <Text style={styles.patternType}>{mockReport.communicationStyle.type}</Text>
          <Text style={styles.patternDescription}>{mockReport.communicationStyle.description}</Text>
        </View>

        {/* Attachment Lean */}
        <View style={styles.attachmentCard}>
          <Text style={styles.attachmentTitle}>Your Attachment Lean</Text>

          {/* Spectrum Bar */}
          <View style={styles.spectrumContainer}>
            <View style={styles.spectrumBar}>
              <View
                style={[
                  styles.spectrumIndicator,
                  { left: `${mockReport.attachmentLean.score}%` },
                ]}
              />
            </View>
            <View style={styles.spectrumLabels}>
              <Text style={styles.spectrumLabel}>Anxious</Text>
              <Text style={styles.spectrumLabel}>Secure</Text>
              <Text style={styles.spectrumLabel}>Avoidant</Text>
            </View>
          </View>

          <Text style={styles.attachmentDescription}>
            {mockReport.attachmentLean.description}
          </Text>
        </View>

        {/* Recommendations */}
        <View style={styles.recommendationsCard}>
          <Text style={styles.recommendationsTitle}>Growth Opportunities</Text>
          {mockReport.recommendations.map((rec, index) => (
            <View key={index} style={styles.recommendationItem}>
              <Text style={styles.recommendationBullet}>💡</Text>
              <Text style={styles.recommendationText}>{rec}</Text>
            </View>
          ))}
        </View>

        {/* Disclaimer */}
        <Text style={styles.disclaimer}>
          This report is for self-reflection purposes only and is not a clinical diagnosis.
        </Text>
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
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    ...typography.bodyMedium,
    color: colors.text.secondary,
  },
  chartCard: {
    backgroundColor: colors.secondary.cream,
    borderRadius: sizes.cardRadius.large,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.medium,
  },
  chartTitle: {
    ...typography.titleMedium,
    color: colors.text.primary,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  chartPlaceholder: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radarContainer: {
    width: 180,
    height: 180,
    position: 'relative',
  },
  radarCenter: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -40 }, { translateY: -30 }],
    width: 80,
    height: 60,
    backgroundColor: colors.glass.whiteMedium,
    borderRadius: sizes.cardRadius.small,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radarLabel: {
    ...typography.labelSmall,
    color: colors.text.tertiary,
  },
  radarValue: {
    ...typography.titleLarge,
    color: colors.accent.coral,
  },
  radarPoint: {
    position: 'absolute',
    alignItems: 'center',
  },
  radarPointTop: {
    top: 0,
    left: '50%',
    transform: [{ translateX: -30 }],
  },
  radarPointLeft: {
    bottom: 20,
    left: 0,
  },
  radarPointRight: {
    bottom: 20,
    right: 0,
  },
  radarPointLabel: {
    ...typography.labelSmall,
    color: colors.text.tertiary,
  },
  radarPointValue: {
    ...typography.titleSmall,
    color: colors.text.primary,
  },
  patternCard: {
    backgroundColor: colors.secondary.cream,
    borderRadius: sizes.cardRadius.large,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.medium,
  },
  patternHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  patternIcon: {
    fontSize: 24,
    marginRight: spacing.sm,
  },
  patternCategory: {
    ...typography.labelMedium,
    color: colors.text.tertiary,
    textTransform: 'uppercase',
  },
  patternType: {
    ...typography.titleLarge,
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  patternDescription: {
    ...typography.bodyMedium,
    color: colors.text.secondary,
    lineHeight: 22,
  },
  attachmentCard: {
    backgroundColor: colors.secondary.cream,
    borderRadius: sizes.cardRadius.large,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.medium,
  },
  attachmentTitle: {
    ...typography.titleMedium,
    color: colors.text.primary,
    marginBottom: spacing.lg,
  },
  spectrumContainer: {
    marginBottom: spacing.lg,
  },
  spectrumBar: {
    height: 12,
    backgroundColor: colors.ui.borderLight,
    borderRadius: 6,
    position: 'relative',
    overflow: 'visible',
  },
  spectrumIndicator: {
    position: 'absolute',
    top: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.accent.coral,
    borderWidth: 3,
    borderColor: colors.secondary.cream,
    transform: [{ translateX: -10 }],
  },
  spectrumLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  spectrumLabel: {
    ...typography.labelSmall,
    color: colors.text.tertiary,
  },
  attachmentDescription: {
    ...typography.bodyMedium,
    color: colors.text.secondary,
    lineHeight: 22,
  },
  recommendationsCard: {
    backgroundColor: colors.secondary.cream,
    borderRadius: sizes.cardRadius.large,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.medium,
  },
  recommendationsTitle: {
    ...typography.titleMedium,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  recommendationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  recommendationBullet: {
    fontSize: 16,
    marginRight: spacing.sm,
  },
  recommendationText: {
    ...typography.bodyMedium,
    color: colors.text.secondary,
    flex: 1,
  },
  disclaimer: {
    ...typography.labelSmall,
    color: colors.text.tertiary,
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: spacing.xxl,
  },
});
