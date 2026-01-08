/**
 * Screen 7: The Diagnosis - Pain Points
 * Visual: "What feels heaviest right now?" (Multi-select)
 */

import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { OnboardingScreenProps } from '@/navigation/types';
import type { PainPoint } from '@/types';
import { useUserStore } from '@/stores';
import { colors, typography, spacing, sizes, shadows } from '@/theme';

type Props = OnboardingScreenProps<'PainPoints'>;

interface PainPointOption {
  id: PainPoint;
  emoji: string;
  label: string;
  description: string;
}

const painPointOptions: PainPointOption[] = [
  {
    id: 'communication',
    emoji: '🗣️',
    label: 'Communication',
    description: 'Feeling unheard or misunderstood',
  },
  {
    id: 'recurring_cycles',
    emoji: '🔄',
    label: 'Recurring Cycles',
    description: 'Having the same fight over and over',
  },
  {
    id: 'emotional_distance',
    emoji: '❄️',
    label: 'Emotional Distance',
    description: 'Feeling like roommates',
  },
  {
    id: 'trust_safety',
    emoji: '🤝',
    label: 'Trust & Safety',
    description: 'Jealousy, doubt, or insecurity',
  },
  {
    id: 'reactivity',
    emoji: '🔥',
    label: 'Reactivity',
    description: 'Small things turning into big explosions',
  },
];

export default function PainPointsScreen() {
  const navigation = useNavigation<Props['navigation']>();
  const insets = useSafeAreaInsets();
  const { profile, togglePainPoint } = useUserStore();

  const handleSelect = (painPoint: PainPoint) => {
    togglePainPoint(painPoint);
  };

  const handleContinue = () => {
    if (profile.painPoints.length > 0) {
      navigation.navigate('Mirror');
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing.xl }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Text style={styles.header}>What feels heaviest right now?</Text>
        <Text style={styles.subtext}>Select all that apply</Text>

        {/* Options */}
        <View style={styles.optionsContainer}>
          {painPointOptions.map((option) => {
            const isSelected = profile.painPoints.includes(option.id);
            return (
              <Pressable
                key={option.id}
                style={[styles.optionCard, isSelected && styles.optionCardSelected]}
                onPress={() => handleSelect(option.id)}
              >
                <View style={styles.checkboxContainer}>
                  <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
                    {isSelected && <Text style={styles.checkmark}>✓</Text>}
                  </View>
                </View>
                <Text style={styles.optionEmoji}>{option.emoji}</Text>
                <View style={styles.optionTextContainer}>
                  <Text style={[styles.optionLabel, isSelected && styles.optionLabelSelected]}>
                    {option.label}
                  </Text>
                  <Text style={styles.optionDescription}>{option.description}</Text>
                </View>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      {/* Bottom Button */}
      <View style={[styles.buttonContainer, { paddingBottom: insets.bottom + spacing.lg }]}>
        <Pressable
          style={[styles.button, profile.painPoints.length === 0 && styles.buttonDisabled]}
          onPress={handleContinue}
          disabled={profile.painPoints.length === 0}
        >
          <Text style={styles.buttonText}>Continue</Text>
          <Text style={styles.buttonArrow}>→</Text>
        </Pressable>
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
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xxl,
  },
  header: {
    ...typography.headlineLarge,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  subtext: {
    ...typography.bodyMedium,
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: spacing.xxl,
  },
  optionsContainer: {
    gap: spacing.sm,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.secondary.cream,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: sizes.cardRadius.medium,
    borderWidth: 2,
    borderColor: 'transparent',
    ...shadows.small,
  },
  optionCardSelected: {
    borderColor: colors.accent.coral,
    backgroundColor: colors.secondary.warmWhite,
  },
  checkboxContainer: {
    marginRight: spacing.sm,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.ui.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    backgroundColor: colors.accent.coral,
    borderColor: colors.accent.coral,
  },
  checkmark: {
    color: colors.text.light,
    fontSize: 14,
    fontWeight: 'bold',
  },
  optionEmoji: {
    fontSize: 28,
    marginRight: spacing.md,
  },
  optionTextContainer: {
    flex: 1,
  },
  optionLabel: {
    ...typography.titleMedium,
    color: colors.text.primary,
    marginBottom: 2,
  },
  optionLabelSelected: {
    fontWeight: '700',
  },
  optionDescription: {
    ...typography.bodySmall,
    color: colors.text.secondary,
  },
  buttonContainer: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    backgroundColor: colors.secondary.softSand,
  },
  button: {
    flexDirection: 'row',
    backgroundColor: colors.accent.coral,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xxl,
    borderRadius: sizes.buttonRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    backgroundColor: colors.ui.disabled,
  },
  buttonText: {
    ...typography.button,
    color: colors.text.light,
    marginRight: spacing.xs,
  },
  buttonArrow: {
    ...typography.button,
    color: colors.text.light,
  },
});
