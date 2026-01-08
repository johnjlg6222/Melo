/**
 * Screen 10: The Analysis (Simulated Loading)
 * Visual: A "Processing" screen with progress bars and testimonials
 */

import { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { OnboardingScreenProps } from '@/navigation/types';
import { useUserStore } from '@/stores';
import { colors, typography, spacing } from '@/theme';

type Props = OnboardingScreenProps<'Analysis'>;

const { width } = Dimensions.get('window');

interface AnalysisStep {
  label: string;
  duration: number;
}

const testimonials = [
  { text: '"This app helped me articulate feelings I didn\'t know I had."', author: 'Sarah, 29' },
  { text: '"Finally understood why we keep having the same fights."', author: 'Marcus, 34' },
  { text: '"Melo is like having a therapist in my pocket."', author: 'Jennifer, 27' },
  { text: '"My communication with my partner improved within days."', author: 'Alex, 31' },
  { text: '"I wish I had this app years ago."', author: 'Diana, 38' },
];

export default function AnalysisScreen() {
  const navigation = useNavigation<Props['navigation']>();
  const insets = useSafeAreaInsets();
  const { profile } = useUserStore();

  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<boolean[]>([false, false, false]);

  // Progress animations
  const progress1 = useRef(new Animated.Value(0)).current;
  const progress2 = useRef(new Animated.Value(0)).current;
  const progress3 = useRef(new Animated.Value(0)).current;

  // Testimonial scroll animation
  const testimonialOpacity = useRef(new Animated.Value(1)).current;

  const analysisSteps: AnalysisStep[] = [
    { label: `Analyzing communication patterns with ${profile.partnerName || 'your partner'}...`, duration: 1500 },
    { label: 'Identifying attachment triggers...', duration: 1500 },
    { label: 'Generating your customized roadmap...', duration: 2000 },
  ];

  useEffect(() => {
    // Run analysis animations sequentially
    const runAnalysis = async () => {
      // Step 1
      Animated.timing(progress1, {
        toValue: 1,
        duration: analysisSteps[0].duration,
        useNativeDriver: false,
      }).start(() => {
        setCompletedSteps((prev) => [true, prev[1], prev[2]]);
      });

      await new Promise((resolve) => setTimeout(resolve, analysisSteps[0].duration + 200));

      // Step 2
      Animated.timing(progress2, {
        toValue: 1,
        duration: analysisSteps[1].duration,
        useNativeDriver: false,
      }).start(() => {
        setCompletedSteps((prev) => [prev[0], true, prev[2]]);
      });

      await new Promise((resolve) => setTimeout(resolve, analysisSteps[1].duration + 200));

      // Step 3 (keep spinning)
      Animated.timing(progress3, {
        toValue: 0.8,
        duration: analysisSteps[2].duration,
        useNativeDriver: false,
      }).start();

      await new Promise((resolve) => setTimeout(resolve, analysisSteps[2].duration));

      // Navigate to paywall
      navigation.navigate('PaywallScreen');
    };

    runAnalysis();
  }, [navigation, progress1, progress2, progress3]);

  // Cycle through testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      Animated.sequence([
        Animated.timing(testimonialOpacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(testimonialOpacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();

      setTimeout(() => {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
      }, 300);
    }, 3000);

    return () => clearInterval(interval);
  }, [testimonialOpacity]);

  const renderProgressBar = (
    progress: Animated.Value,
    step: AnalysisStep,
    index: number,
    isCompleted: boolean
  ) => {
    const progressWidth = progress.interpolate({
      inputRange: [0, 1],
      outputRange: ['0%', '100%'],
    });

    return (
      <View key={index} style={styles.progressItem}>
        <View style={styles.progressRow}>
          <Text style={styles.progressLabel}>{step.label}</Text>
          {isCompleted ? (
            <Text style={styles.checkmark}>✓</Text>
          ) : (
            <Text style={styles.spinner}>⟳</Text>
          )}
        </View>
        <View style={styles.progressBarContainer}>
          <Animated.View
            style={[
              styles.progressBar,
              { width: progressWidth },
              isCompleted && styles.progressBarComplete,
            ]}
          />
        </View>
      </View>
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing.xxxl }]}>
      {/* Melo Animation */}
      <View style={styles.meloContainer}>
        <Text style={styles.meloEmoji}>🧠</Text>
      </View>

      {/* Progress Section */}
      <View style={styles.progressSection}>
        {analysisSteps.map((step, index) =>
          renderProgressBar(
            index === 0 ? progress1 : index === 1 ? progress2 : progress3,
            step,
            index,
            completedSteps[index]
          )
        )}
      </View>

      {/* Testimonial Carousel */}
      <View style={[styles.testimonialContainer, { paddingBottom: insets.bottom + spacing.xxl }]}>
        <Animated.View style={[styles.testimonialCard, { opacity: testimonialOpacity }]}>
          <View style={styles.starsRow}>
            <Text style={styles.stars}>⭐⭐⭐⭐⭐</Text>
          </View>
          <Text style={styles.testimonialText}>{testimonials[currentTestimonial].text}</Text>
          <Text style={styles.testimonialAuthor}>— {testimonials[currentTestimonial].author}</Text>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.secondary.softSand,
    paddingHorizontal: spacing.xl,
  },
  meloContainer: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  meloEmoji: {
    fontSize: 80,
  },
  progressSection: {
    flex: 1,
    gap: spacing.lg,
  },
  progressItem: {
    gap: spacing.xs,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressLabel: {
    ...typography.bodyMedium,
    color: colors.text.secondary,
    flex: 1,
  },
  checkmark: {
    fontSize: 18,
    color: colors.accent.sageGreen,
    fontWeight: 'bold',
  },
  spinner: {
    fontSize: 18,
    color: colors.accent.coral,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: colors.ui.borderLight,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: colors.accent.coral,
    borderRadius: 4,
  },
  progressBarComplete: {
    backgroundColor: colors.accent.sageGreen,
  },
  testimonialContainer: {
    alignItems: 'center',
  },
  testimonialCard: {
    backgroundColor: colors.secondary.cream,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
    borderRadius: 16,
    alignItems: 'center',
    width: width - spacing.xl * 2,
  },
  starsRow: {
    marginBottom: spacing.sm,
  },
  stars: {
    fontSize: 16,
  },
  testimonialText: {
    ...typography.bodyMedium,
    color: colors.text.primary,
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: spacing.xs,
  },
  testimonialAuthor: {
    ...typography.labelMedium,
    color: colors.text.tertiary,
  },
});
