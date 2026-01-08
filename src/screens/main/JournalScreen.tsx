/**
 * Journal Screen
 * Guided daily journaling with prompts
 */

import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useUserStore } from '@/stores';
import { colors, typography, spacing, sizes, shadows } from '@/theme';

// Guided prompts for journaling
const dailyPrompts = [
  'What moment made you feel most connected to {partnerName} today?',
  'What is something you appreciated about {partnerName} this week?',
  'Describe a challenge you faced together recently. How did you navigate it?',
  'What do you wish {partnerName} understood better about you?',
  'What is one thing you could do differently to improve your communication?',
  'How did you feel when you last disagreed with {partnerName}?',
  'What does emotional safety look like in your relationship?',
];

// Get today's prompt based on day of week
const getTodaysPrompt = (partnerName: string) => {
  const dayIndex = new Date().getDay();
  return dailyPrompts[dayIndex].replace('{partnerName}', partnerName || 'your partner');
};

export default function JournalScreen() {
  const insets = useSafeAreaInsets();
  const { profile } = useUserStore();

  const [journalEntry, setJournalEntry] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  const todaysPrompt = getTodaysPrompt(profile.partnerName);

  const handleSave = () => {
    if (journalEntry.trim()) {
      // In a real app, this would save to storage
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2000);
    }
  };

  // Format today's date
  const formatDate = () => {
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Daily Journal</Text>
            <Text style={styles.headerDate}>{formatDate()}</Text>
          </View>

          {/* Today's Prompt */}
          <View style={styles.promptCard}>
            <View style={styles.promptHeader}>
              <Text style={styles.promptIcon}>✨</Text>
              <Text style={styles.promptLabel}>Today's Reflection</Text>
            </View>
            <Text style={styles.promptText}>{todaysPrompt}</Text>
          </View>

          {/* Journal Entry */}
          <View style={styles.entryCard}>
            <TextInput
              style={styles.entryInput}
              placeholder="Start writing your thoughts..."
              placeholderTextColor={colors.text.tertiary}
              value={journalEntry}
              onChangeText={setJournalEntry}
              multiline
              textAlignVertical="top"
            />
          </View>

          {/* Word Count */}
          <Text style={styles.wordCount}>
            {journalEntry.split(/\s+/).filter(Boolean).length} words
          </Text>

          {/* Save Button */}
          <Pressable
            style={[styles.saveButton, !journalEntry.trim() && styles.saveButtonDisabled]}
            onPress={handleSave}
            disabled={!journalEntry.trim()}
          >
            <Text style={styles.saveButtonText}>{isSaved ? 'Saved!' : 'Save Entry'}</Text>
          </Pressable>

          {/* Past Entries Preview */}
          <View style={styles.pastEntriesSection}>
            <Text style={styles.sectionTitle}>Past Entries</Text>

            {/* Placeholder for past entries */}
            <View style={styles.pastEntryCard}>
              <Text style={styles.pastEntryDate}>Yesterday</Text>
              <Text style={styles.pastEntryPreview} numberOfLines={2}>
                Today I realized that when I feel anxious, I tend to ask more questions...
              </Text>
            </View>

            <View style={styles.pastEntryCard}>
              <Text style={styles.pastEntryDate}>2 days ago</Text>
              <Text style={styles.pastEntryPreview} numberOfLines={2}>
                We had a great conversation about our future plans. It felt...
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.secondary.softSand,
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.massive,
  },
  header: {
    paddingVertical: spacing.xl,
  },
  headerTitle: {
    ...typography.headlineLarge,
    color: colors.text.primary,
    marginBottom: spacing.xxs,
  },
  headerDate: {
    ...typography.bodyMedium,
    color: colors.text.secondary,
  },
  promptCard: {
    backgroundColor: colors.melo.empathy.end,
    borderRadius: sizes.cardRadius.large,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  promptHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  promptIcon: {
    fontSize: 18,
    marginRight: spacing.xs,
  },
  promptLabel: {
    ...typography.labelMedium,
    color: colors.primary.warmPlum,
  },
  promptText: {
    ...typography.bodyLarge,
    color: colors.text.primary,
    lineHeight: 26,
    fontStyle: 'italic',
  },
  entryCard: {
    backgroundColor: colors.secondary.cream,
    borderRadius: sizes.cardRadius.large,
    padding: spacing.lg,
    marginBottom: spacing.sm,
    minHeight: 200,
    ...shadows.medium,
  },
  entryInput: {
    ...typography.bodyLarge,
    color: colors.text.primary,
    lineHeight: 26,
    flex: 1,
    minHeight: 160,
  },
  wordCount: {
    ...typography.labelSmall,
    color: colors.text.tertiary,
    textAlign: 'right',
    marginBottom: spacing.lg,
  },
  saveButton: {
    backgroundColor: colors.accent.coral,
    paddingVertical: spacing.md,
    borderRadius: sizes.buttonRadius.full,
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  saveButtonDisabled: {
    backgroundColor: colors.ui.disabled,
  },
  saveButtonText: {
    ...typography.button,
    color: colors.text.light,
  },
  pastEntriesSection: {
    marginTop: spacing.lg,
  },
  sectionTitle: {
    ...typography.titleMedium,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  pastEntryCard: {
    backgroundColor: colors.secondary.cream,
    borderRadius: sizes.cardRadius.medium,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...shadows.small,
  },
  pastEntryDate: {
    ...typography.labelSmall,
    color: colors.text.tertiary,
    marginBottom: spacing.xxs,
  },
  pastEntryPreview: {
    ...typography.bodyMedium,
    color: colors.text.secondary,
  },
});
