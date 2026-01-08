/**
 * Screen 8: The "Mirror" - Relatability Scenario
 * Visual: A large, emotive photo/illustration with a relatability question
 */

import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { OnboardingScreenProps } from '@/navigation/types';
import { useUserStore } from '@/stores';
import { colors, typography, spacing, sizes, shadows } from '@/theme';

type Props = OnboardingScreenProps<'Mirror'>;

export default function MirrorScreen() {
  const navigation = useNavigation<Props['navigation']>();
  const insets = useSafeAreaInsets();
  const { profile, setRelatabilityResponse } = useUserStore();

  const handleResponse = (response: boolean) => {
    setRelatabilityResponse(response);
    navigation.navigate('Vision');
  };

  return (
    <View style={styles.container}>
      {/* Image Placeholder */}
      <View style={styles.imageContainer}>
        <View style={styles.imagePlaceholder}>
          <Text style={styles.placeholderText}>Person looking at phone</Text>
          <Text style={styles.placeholderEmoji}>📱😔</Text>
        </View>
      </View>

      {/* Content */}
      <View style={[styles.content, { paddingBottom: insets.bottom + spacing.lg }]}>
        <Text style={styles.header}>Do you relate to the statement below?</Text>

        {/* Quote Card */}
        <View style={styles.quoteCard}>
          <Text style={styles.quoteText}>
            "Sometimes I feel like I have to walk on eggshells around{' '}
            {profile.partnerName || 'my partner'} to avoid a conflict."
          </Text>
        </View>

        {/* Buttons */}
        <View style={styles.buttonRow}>
          <Pressable
            style={[styles.responseButton, styles.noButton]}
            onPress={() => handleResponse(false)}
          >
            <Text style={styles.noButtonText}>NO</Text>
          </Pressable>

          <Pressable
            style={[styles.responseButton, styles.yesButton]}
            onPress={() => handleResponse(true)}
          >
            <Text style={styles.yesButtonText}>YES</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.secondary.warmWhite,
  },
  imageContainer: {
    flex: 0.45,
    backgroundColor: colors.ui.borderLight,
  },
  imagePlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#D8D0C8',
  },
  placeholderText: {
    ...typography.bodyMedium,
    color: colors.text.tertiary,
    marginBottom: spacing.sm,
  },
  placeholderEmoji: {
    fontSize: 50,
  },
  content: {
    flex: 0.55,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl,
  },
  header: {
    ...typography.headlineMedium,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  quoteCard: {
    backgroundColor: colors.secondary.cream,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
    borderRadius: sizes.cardRadius.large,
    marginBottom: spacing.xxl,
    ...shadows.medium,
  },
  quoteText: {
    ...typography.bodyLarge,
    color: colors.text.primary,
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: 26,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.lg,
  },
  responseButton: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: sizes.buttonRadius.full,
    alignItems: 'center',
    maxWidth: 140,
  },
  noButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: colors.text.secondary,
  },
  yesButton: {
    backgroundColor: colors.accent.coral,
  },
  noButtonText: {
    ...typography.button,
    color: colors.text.secondary,
  },
  yesButtonText: {
    ...typography.button,
    color: colors.text.light,
  },
});
