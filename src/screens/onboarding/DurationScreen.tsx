/**
 * Screen 3: Data Collection - Duration
 * Visual: "How long have you been together?"
 */

import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { OnboardingScreenProps } from '@/navigation/types';
import type { RelationshipDuration } from '@/types';
import { useUserStore } from '@/stores';
import { colors, typography, spacing, sizes, shadows } from '@/theme';

type Props = OnboardingScreenProps<'Duration'>;

interface DurationOption {
  id: RelationshipDuration;
  emoji: string;
  label: string;
}

const durationOptions: DurationOption[] = [
  { id: 'less_than_6_months', emoji: '🌱', label: 'Less than 6 months' },
  { id: '6_months_to_2_years', emoji: '🌿', label: '6 months to 2 years' },
  { id: '2_to_5_years', emoji: '🌳', label: '2 to 5 years' },
  { id: '5_plus_years', emoji: '⛰️', label: '5+ years' },
  { id: 'complicated', emoji: '🌀', label: "It's complicated / On a break" },
];

export default function DurationScreen() {
  const navigation = useNavigation<Props['navigation']>();
  const insets = useSafeAreaInsets();
  const { profile, setRelationshipDuration } = useUserStore();

  const handleSelect = (duration: RelationshipDuration) => {
    setRelationshipDuration(duration);
  };

  const handleContinue = () => {
    if (profile.relationshipDuration) {
      navigation.navigate('PartnerName');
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
        <Text style={styles.header}>How long have you been together?</Text>
        <Text style={styles.subtext}>
          Every relationship has its own timeline. Help us understand yours.
        </Text>

        {/* Options */}
        <View style={styles.optionsContainer}>
          {durationOptions.map((option) => {
            const isSelected = profile.relationshipDuration === option.id;
            return (
              <Pressable
                key={option.id}
                style={[styles.optionCard, isSelected && styles.optionCardSelected]}
                onPress={() => handleSelect(option.id)}
              >
                <Text style={styles.optionEmoji}>{option.emoji}</Text>
                <Text style={[styles.optionLabel, isSelected && styles.optionLabelSelected]}>
                  {option.label}
                </Text>
                <View style={[styles.radioOuter, isSelected && styles.radioOuterSelected]}>
                  {isSelected && <View style={styles.radioInner} />}
                </View>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      {/* Bottom Button */}
      <View style={[styles.buttonContainer, { paddingBottom: insets.bottom + spacing.lg }]}>
        <Pressable
          style={[styles.button, !profile.relationshipDuration && styles.buttonDisabled]}
          onPress={handleContinue}
          disabled={!profile.relationshipDuration}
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
  },
  header: {
    ...typography.headlineLarge,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.sm,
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
    paddingHorizontal: spacing.lg,
    borderRadius: sizes.cardRadius.medium,
    borderWidth: 2,
    borderColor: 'transparent',
    ...shadows.small,
  },
  optionCardSelected: {
    borderColor: colors.accent.coral,
    backgroundColor: colors.secondary.warmWhite,
  },
  optionEmoji: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  optionLabel: {
    ...typography.bodyLarge,
    color: colors.text.primary,
    flex: 1,
  },
  optionLabelSelected: {
    fontWeight: '600',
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
