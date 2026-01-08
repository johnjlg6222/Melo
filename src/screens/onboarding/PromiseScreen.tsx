/**
 * Screen 1: The Promise (Splash)
 * Visual: Deep Terracotta background. Melo (Happy state) floats in the center.
 */

import { View, Text, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { OnboardingScreenProps } from '@/navigation/types';
import { colors, gradients, typography, spacing, sizes } from '@/theme';

type Props = OnboardingScreenProps<'Promise'>;

export default function PromiseScreen() {
  const navigation = useNavigation<Props['navigation']>();
  const insets = useSafeAreaInsets();

  const handleStart = () => {
    navigation.navigate('Hook');
  };

  return (
    <LinearGradient colors={gradients.onboardingBackground} style={styles.container}>
      <View style={[styles.content, { paddingTop: insets.top + spacing.xl }]}>
        {/* Melo Mascot Placeholder */}
        <View style={styles.mascotContainer}>
          <View style={styles.mascotPlaceholder}>
            <Text style={styles.mascotEmoji}>🫧</Text>
          </View>
        </View>

        {/* Text Content */}
        <View style={styles.textContainer}>
          <Text style={styles.header}>Decode Your Relationship.</Text>
          <Text style={styles.subtext}>
            A safe, solo space to understand your dynamics with clarity and compassion.
          </Text>
        </View>
      </View>

      {/* Bottom Button */}
      <View style={[styles.buttonContainer, { paddingBottom: insets.bottom + spacing.lg }]}>
        <Pressable style={styles.button} onPress={handleStart}>
          <Text style={styles.buttonText}>Start Journey</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  mascotContainer: {
    marginBottom: spacing.xxxl,
  },
  mascotPlaceholder: {
    width: sizes.meloSize.xlarge,
    height: sizes.meloSize.xlarge,
    borderRadius: sizes.meloSize.xlarge / 2,
    backgroundColor: colors.glass.whiteMedium,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mascotEmoji: {
    fontSize: 80,
  },
  textContainer: {
    alignItems: 'center',
  },
  header: {
    ...typography.displayLarge,
    color: colors.text.light,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  subtext: {
    ...typography.bodyLarge,
    color: colors.text.lightSecondary,
    textAlign: 'center',
    maxWidth: 280,
  },
  buttonContainer: {
    paddingHorizontal: spacing.xl,
  },
  button: {
    backgroundColor: colors.accent.coral,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xxl,
    borderRadius: sizes.buttonRadius.full,
    alignItems: 'center',
  },
  buttonText: {
    ...typography.button,
    color: colors.text.light,
  },
});
