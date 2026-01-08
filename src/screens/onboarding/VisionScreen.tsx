/**
 * Screen 9: The Vision - Graph Animation
 * Visual: An animated line graph showing improvement over time
 */

import { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Pressable, Animated } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { OnboardingScreenProps } from '@/navigation/types';
import { colors, typography, spacing, sizes } from '@/theme';

type Props = OnboardingScreenProps<'Vision'>;

export default function VisionScreen() {
  const navigation = useNavigation<Props['navigation']>();
  const insets = useSafeAreaInsets();

  // Animation for the graph line
  const lineWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animate the line drawing
    Animated.timing(lineWidth, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: false,
    }).start();
  }, [lineWidth]);

  const handleContinue = () => {
    navigation.navigate('Analysis');
  };

  // Calculate line width percentage
  const animatedWidth = lineWidth.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing.xxxl }]}>
      {/* Graph Container */}
      <View style={styles.graphContainer}>
        {/* Y-Axis Label */}
        <View style={styles.yAxisContainer}>
          <Text style={styles.axisLabel}>Emotional{'\n'}Clarity</Text>
        </View>

        {/* Graph Area */}
        <View style={styles.graphArea}>
          {/* Grid Lines */}
          <View style={styles.gridLines}>
            {[...Array(5)].map((_, i) => (
              <View key={i} style={styles.gridLine} />
            ))}
          </View>

          {/* Animated Line */}
          <Animated.View style={[styles.graphLine, { width: animatedWidth }]}>
            <View style={styles.lineGradient} />
            <View style={styles.lineDot} />
          </Animated.View>
        </View>

        {/* X-Axis Label */}
        <View style={styles.xAxisContainer}>
          <Text style={styles.axisLabel}>Time</Text>
        </View>
      </View>

      {/* Stats Text */}
      <View style={styles.statsContainer}>
        <Text style={styles.statsText}>
          Users report{' '}
          <Text style={styles.statsHighlight}>3x better communication</Text>
          {'\n'}after just 2 weeks of guided reflection.
        </Text>
      </View>

      {/* Bottom Button */}
      <View style={[styles.buttonContainer, { paddingBottom: insets.bottom + spacing.lg }]}>
        <Pressable style={styles.button} onPress={handleContinue}>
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
    paddingHorizontal: spacing.xl,
  },
  graphContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  yAxisContainer: {
    position: 'absolute',
    left: 0,
    top: '30%',
  },
  axisLabel: {
    ...typography.labelSmall,
    color: colors.text.tertiary,
    textAlign: 'center',
  },
  graphArea: {
    width: '80%',
    height: 200,
    position: 'relative',
    justifyContent: 'flex-end',
  },
  gridLines: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'space-between',
  },
  gridLine: {
    height: 1,
    backgroundColor: colors.ui.borderLight,
  },
  graphLine: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    height: 150,
    justifyContent: 'flex-end',
  },
  lineGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '100%',
    backgroundColor: colors.accent.sageGreen,
    opacity: 0.3,
    borderTopRightRadius: 100,
  },
  lineDot: {
    position: 'absolute',
    right: -8,
    top: 0,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.accent.sageGreen,
    borderWidth: 3,
    borderColor: colors.secondary.softSand,
  },
  xAxisContainer: {
    marginTop: spacing.md,
  },
  statsContainer: {
    paddingVertical: spacing.xxl,
    alignItems: 'center',
  },
  statsText: {
    ...typography.bodyLarge,
    color: colors.text.secondary,
    textAlign: 'center',
    lineHeight: 26,
  },
  statsHighlight: {
    color: colors.accent.sageGreen,
    fontWeight: '700',
  },
  buttonContainer: {
    paddingTop: spacing.md,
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
