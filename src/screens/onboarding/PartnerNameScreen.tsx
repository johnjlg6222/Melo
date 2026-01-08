/**
 * Screen 4: Personalization - The Anchor
 * Visual: "What is your partner's name?"
 */

import { useState } from 'react';
import { View, Text, StyleSheet, Pressable, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { OnboardingScreenProps } from '@/navigation/types';
import { useUserStore } from '@/stores';
import { colors, typography, spacing, sizes } from '@/theme';

type Props = OnboardingScreenProps<'PartnerName'>;

export default function PartnerNameScreen() {
  const navigation = useNavigation<Props['navigation']>();
  const insets = useSafeAreaInsets();
  const { profile, setPartnerName } = useUserStore();
  const [name, setName] = useState(profile.partnerName);

  const handleContinue = () => {
    if (name.trim()) {
      setPartnerName(name.trim());
      navigation.navigate('Status');
    }
  };

  return (
    <LinearGradient
      colors={[colors.secondary.lightPeach, colors.secondary.softSand]}
      style={styles.container}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        {/* Header */}
        <View style={[styles.header, { paddingTop: insets.top + spacing.md }]}>
          <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backArrow}>←</Text>
          </Pressable>
          <Text style={styles.headerLabel}>PERSONALIZATION</Text>
          <View style={styles.progressDots}>
            <View style={styles.dot} />
            <View style={styles.dot} />
            <View style={[styles.dot, styles.dotActive]} />
            <View style={styles.dot} />
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Melo Peek Animation Placeholder */}
          <View style={styles.meloContainer}>
            <Text style={styles.meloEmoji}>😊</Text>
          </View>

          <Text style={styles.title}>
            What is your{'\n'}
            <Text style={styles.titleAccent}>partner's name</Text>?
          </Text>

          <Text style={styles.subtext}>
            We'll use this to personalize your journey.
          </Text>

          {/* Input Field */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Type name..."
              placeholderTextColor={colors.text.tertiary}
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
              autoCorrect={false}
            />
            <Text style={styles.inputIcon}>✏️</Text>
          </View>
        </View>

        {/* Bottom */}
        <View style={[styles.bottomContainer, { paddingBottom: insets.bottom + spacing.lg }]}>
          <Pressable
            style={[styles.button, !name.trim() && styles.buttonDisabled]}
            onPress={handleContinue}
            disabled={!name.trim()}
          >
            <Text style={styles.buttonText}>Continue</Text>
            <Text style={styles.buttonArrow}>→</Text>
          </Pressable>

          <View style={styles.privacyRow}>
            <Text style={styles.lockIcon}>🔒</Text>
            <Text style={styles.privacyText}>Your privacy is protected</Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
  },
  backButton: {
    position: 'absolute',
    left: spacing.lg,
    top: spacing.md,
    padding: spacing.xs,
  },
  backArrow: {
    fontSize: 24,
    color: colors.text.secondary,
  },
  headerLabel: {
    ...typography.labelSmall,
    color: colors.text.tertiary,
    letterSpacing: 2,
    marginBottom: spacing.sm,
  },
  progressDots: {
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.ui.borderLight,
  },
  dotActive: {
    backgroundColor: colors.accent.coral,
    width: 24,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    justifyContent: 'center',
    alignItems: 'center',
  },
  meloContainer: {
    marginBottom: spacing.xxl,
  },
  meloEmoji: {
    fontSize: 60,
  },
  title: {
    ...typography.headlineLarge,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  titleAccent: {
    color: colors.accent.coral,
  },
  subtext: {
    ...typography.bodyMedium,
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: spacing.xxl,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.secondary.cream,
    borderRadius: sizes.inputRadius,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    width: '100%',
    maxWidth: 300,
  },
  input: {
    ...typography.bodyLarge,
    flex: 1,
    color: colors.text.primary,
  },
  inputIcon: {
    fontSize: 18,
    marginLeft: spacing.sm,
  },
  bottomContainer: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
  },
  button: {
    flexDirection: 'row',
    backgroundColor: colors.accent.coral,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xxl,
    borderRadius: sizes.buttonRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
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
  privacyRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  lockIcon: {
    fontSize: 12,
    marginRight: spacing.xs,
  },
  privacyText: {
    ...typography.labelSmall,
    color: colors.text.tertiary,
  },
});
