/**
 * Screen 2: The Hook
 * Visual: High-quality illustration of a couple, looking thoughtful.
 */

import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { OnboardingScreenProps } from '@/navigation/types';
import { colors, typography, spacing, sizes } from '@/theme';

type Props = OnboardingScreenProps<'Hook'>;

export default function HookScreen() {
  const navigation = useNavigation<Props['navigation']>();
  const insets = useSafeAreaInsets();

  const handleContinue = () => {
    navigation.navigate('Duration');
  };

  return (
    <View style={styles.container}>
      {/* Illustration Placeholder */}
      <View style={styles.imageContainer}>
        <View style={styles.imagePlaceholder}>
          <Text style={styles.placeholderText}>Couple Illustration</Text>
          <Text style={styles.placeholderEmoji}>👫</Text>
        </View>
      </View>

      {/* Text Content */}
      <View style={[styles.content, { paddingBottom: insets.bottom + spacing.lg }]}>
        {/* Progress Dots */}
        <View style={styles.progressContainer}>
          <View style={[styles.dot, styles.dotInactive]} />
          <View style={[styles.dot, styles.dotActive]} />
          <View style={[styles.dot, styles.dotInactive]} />
        </View>

        <Text style={styles.header}>
          Love is complex.{'\n'}
          <Text style={styles.headerAccent}>Understanding it</Text>
          {'\n'}shouldn't be.
        </Text>

        <Text style={styles.subtext}>
          Identify patterns, resolve hidden conflicts, and reconnect.
        </Text>

        {/* Button */}
        <Pressable style={styles.button} onPress={handleContinue}>
          <Text style={styles.buttonText}>Start Reflection</Text>
          <Text style={styles.buttonArrow}>→</Text>
        </Pressable>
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
    flex: 0.5,
    backgroundColor: colors.ui.borderLight,
  },
  imagePlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E8E0D8',
  },
  placeholderText: {
    ...typography.bodyMedium,
    color: colors.text.tertiary,
    marginBottom: spacing.sm,
  },
  placeholderEmoji: {
    fontSize: 60,
  },
  content: {
    flex: 0.5,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl,
    alignItems: 'center',
  },
  progressContainer: {
    flexDirection: 'row',
    marginBottom: spacing.xxl,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  dotActive: {
    backgroundColor: colors.accent.coral,
  },
  dotInactive: {
    backgroundColor: colors.ui.disabled,
  },
  header: {
    ...typography.headlineLarge,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  headerAccent: {
    color: colors.accent.coral,
    fontStyle: 'italic',
  },
  subtext: {
    ...typography.bodyMedium,
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: spacing.xxl,
  },
  button: {
    flexDirection: 'row',
    backgroundColor: colors.accent.coral,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xxl,
    borderRadius: sizes.buttonRadius.full,
    alignItems: 'center',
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
