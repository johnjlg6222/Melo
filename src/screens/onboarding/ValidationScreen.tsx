/**
 * Screen 6: Emotional Validation (Interstitial)
 * Visual: Full-screen soft gradient. Melo holds a glowing heart symbol.
 */

import { View, Text, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { OnboardingScreenProps } from '@/navigation/types';
import { useUserStore } from '@/stores';
import { colors, gradients, typography, spacing, sizes } from '@/theme';

type Props = OnboardingScreenProps<'Validation'>;

export default function ValidationScreen() {
  const navigation = useNavigation<Props['navigation']>();
  const insets = useSafeAreaInsets();
  const { profile } = useUserStore();

  const handleContinue = () => {
    navigation.navigate('PainPoints');
  };

  return (
    <LinearGradient
      colors={[colors.melo.empathy.start, colors.melo.empathy.end]}
      style={styles.container}
    >
      <View style={[styles.content, { paddingTop: insets.top + spacing.xxxl }]}>
        {/* Melo with Heart */}
        <View style={styles.meloContainer}>
          <View style={styles.meloWrapper}>
            <Text style={styles.meloEmoji}>🫧</Text>
            <View style={styles.heartContainer}>
              <Text style={styles.heartEmoji}>💖</Text>
            </View>
          </View>
        </View>

        {/* Text Content */}
        <View style={styles.textContainer}>
          <Text style={styles.header}>
            You and {profile.partnerName || 'your partner'} are on a unique path.
          </Text>
          <Text style={styles.subtext}>
            It is completely normal to face challenges. The fact that you are here shows you care.
            Let's find your balance.
          </Text>
        </View>
      </View>

      {/* Bottom Button */}
      <View style={[styles.buttonContainer, { paddingBottom: insets.bottom + spacing.lg }]}>
        <Pressable style={styles.button} onPress={handleContinue}>
          <Text style={styles.buttonText}>Continue</Text>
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
  meloContainer: {
    marginBottom: spacing.xxxl,
  },
  meloWrapper: {
    position: 'relative',
  },
  meloEmoji: {
    fontSize: 100,
  },
  heartContainer: {
    position: 'absolute',
    bottom: -10,
    right: -10,
  },
  heartEmoji: {
    fontSize: 40,
  },
  textContainer: {
    alignItems: 'center',
  },
  header: {
    ...typography.headlineLarge,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  subtext: {
    ...typography.bodyLarge,
    color: colors.text.secondary,
    textAlign: 'center',
    maxWidth: 300,
    lineHeight: 26,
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
