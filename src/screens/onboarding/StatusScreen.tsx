/**
 * Screen 5: Context - Status
 * Visual: "How would you describe your current status?"
 * UI Component: 2-Column Grid of Pill Buttons
 */

import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { OnboardingScreenProps } from '@/navigation/types';
import type { RelationshipStatus } from '@/types';
import { useUserStore } from '@/stores';
import { colors, typography, spacing, sizes, shadows } from '@/theme';

type Props = OnboardingScreenProps<'Status'>;

interface StatusOption {
  id: RelationshipStatus;
  label: string;
}

const statusOptions: StatusOption[] = [
  { id: 'dating', label: 'Dating' },
  { id: 'living_together', label: 'Living Together' },
  { id: 'married', label: 'Married' },
  { id: 'long_distance', label: 'Long Distance' },
  { id: 'engaged', label: 'Engaged' },
  { id: 'separated', label: 'Separated' },
];

export default function StatusScreen() {
  const navigation = useNavigation<Props['navigation']>();
  const insets = useSafeAreaInsets();
  const { profile, setRelationshipStatus } = useUserStore();

  const handleSelect = (status: RelationshipStatus) => {
    setRelationshipStatus(status);
  };

  const handleContinue = () => {
    if (profile.relationshipStatus) {
      navigation.navigate('Validation');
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
        <Text style={styles.header}>How would you describe your current status?</Text>

        {/* Grid Options */}
        <View style={styles.gridContainer}>
          {statusOptions.map((option) => {
            const isSelected = profile.relationshipStatus === option.id;
            return (
              <Pressable
                key={option.id}
                style={[styles.pillButton, isSelected && styles.pillButtonSelected]}
                onPress={() => handleSelect(option.id)}
              >
                <Text style={[styles.pillText, isSelected && styles.pillTextSelected]}>
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      {/* Bottom Button */}
      <View style={[styles.buttonContainer, { paddingBottom: insets.bottom + spacing.lg }]}>
        <Pressable
          style={[styles.button, !profile.relationshipStatus && styles.buttonDisabled]}
          onPress={handleContinue}
          disabled={!profile.relationshipStatus}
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
    marginBottom: spacing.xxl,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  pillButton: {
    width: '48%',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: sizes.buttonRadius.large,
    backgroundColor: colors.glass.whiteMedium,
    borderWidth: 1,
    borderColor: colors.glass.border,
    alignItems: 'center',
    ...shadows.small,
  },
  pillButtonSelected: {
    backgroundColor: colors.secondary.warmWhite,
    borderColor: colors.accent.coral,
    borderWidth: 2,
  },
  pillText: {
    ...typography.bodyMedium,
    color: colors.text.secondary,
  },
  pillTextSelected: {
    ...typography.titleMedium,
    color: colors.text.primary,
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
