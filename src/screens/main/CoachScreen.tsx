/**
 * Coach Screen - AI Chat with Melo
 * Chat interface for the AI coaching feature
 */

import { useState, useRef, useEffect } from 'react';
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
import type { ChatMessage } from '@/types';

// Placeholder NVC-style responses
const nvcResponses = [
  "That sounds really difficult. When you say that, what feelings come up for you?",
  "I hear you. It sounds like you're feeling {emotion}. What need of yours isn't being met right now?",
  "Thank you for sharing that with me. Can you tell me more about what happened?",
  "It's completely understandable to feel that way. What would it look like if things were different?",
  "I sense some frustration there. What's the story you're telling yourself about this situation?",
  "That takes courage to admit. What do you think {partnerName} might be experiencing in this situation?",
];

// Get a random NVC response
const getAIResponse = (userMessage: string, partnerName: string): string => {
  const emotions = ['hurt', 'frustrated', 'overwhelmed', 'anxious', 'disconnected'];
  const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
  const randomResponse = nvcResponses[Math.floor(Math.random() * nvcResponses.length)];

  return randomResponse
    .replace('{emotion}', randomEmotion)
    .replace('{partnerName}', partnerName || 'your partner');
};

export default function CoachScreen() {
  const insets = useSafeAreaInsets();
  const { profile } = useUserStore();
  const scrollViewRef = useRef<ScrollView>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: `Hi there! I'm Melo, your relationship companion. I'm here to help you reflect and understand your feelings about your relationship with ${profile.partnerName || 'your partner'}. What's on your mind today?`,
      timestamp: new Date().toISOString(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMessage: ChatMessage = {
      id: `user_${Date.now()}`,
      role: 'user',
      content: inputText.trim(),
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: `ai_${Date.now()}`,
        role: 'assistant',
        content: getAIResponse(inputText, profile.partnerName),
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const renderMessage = (message: ChatMessage) => {
    const isUser = message.role === 'user';

    return (
      <View
        key={message.id}
        style={[styles.messageContainer, isUser ? styles.userMessageContainer : styles.aiMessageContainer]}
      >
        {!isUser && (
          <View style={styles.avatarContainer}>
            <Text style={styles.avatar}>🫧</Text>
          </View>
        )}
        <View style={[styles.messageBubble, isUser ? styles.userBubble : styles.aiBubble]}>
          <Text style={[styles.messageText, isUser ? styles.userMessageText : styles.aiMessageText]}>
            {message.content}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.headerAvatar}>🫧</Text>
          <View>
            <Text style={styles.headerTitle}>Melo</Text>
            <Text style={styles.headerSubtitle}>Your AI Coach</Text>
          </View>
        </View>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
        keyboardVerticalOffset={100}
      >
        {/* Messages */}
        <ScrollView
          ref={scrollViewRef}
          style={styles.messagesContainer}
          contentContainerStyle={styles.messagesContent}
          showsVerticalScrollIndicator={false}
        >
          {messages.map(renderMessage)}

          {/* Typing Indicator */}
          {isTyping && (
            <View style={[styles.messageContainer, styles.aiMessageContainer]}>
              <View style={styles.avatarContainer}>
                <Text style={styles.avatar}>🫧</Text>
              </View>
              <View style={[styles.messageBubble, styles.aiBubble, styles.typingBubble]}>
                <Text style={styles.typingDots}>...</Text>
              </View>
            </View>
          )}
        </ScrollView>

        {/* Input Area */}
        <View style={[styles.inputContainer, { paddingBottom: insets.bottom + spacing.sm }]}>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Share what's on your mind..."
              placeholderTextColor={colors.text.tertiary}
              value={inputText}
              onChangeText={setInputText}
              multiline
              maxLength={500}
            />
            <Pressable
              style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
              onPress={handleSend}
              disabled={!inputText.trim()}
            >
              <Text style={styles.sendButtonText}>↑</Text>
            </Pressable>
          </View>

          {/* Safety Note */}
          <Text style={styles.safetyNote}>
            Melo is not a substitute for professional therapy. If you're in crisis, please contact a helpline.
          </Text>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.secondary.softSand,
  },
  header: {
    backgroundColor: colors.secondary.cream,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.ui.borderLight,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerAvatar: {
    fontSize: 36,
    marginRight: spacing.sm,
  },
  headerTitle: {
    ...typography.titleLarge,
    color: colors.text.primary,
  },
  headerSubtitle: {
    ...typography.labelSmall,
    color: colors.text.tertiary,
  },
  keyboardView: {
    flex: 1,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: spacing.md,
    alignItems: 'flex-end',
  },
  userMessageContainer: {
    justifyContent: 'flex-end',
  },
  aiMessageContainer: {
    justifyContent: 'flex-start',
  },
  avatarContainer: {
    marginRight: spacing.xs,
  },
  avatar: {
    fontSize: 24,
  },
  messageBubble: {
    maxWidth: '75%',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: sizes.cardRadius.medium,
  },
  userBubble: {
    backgroundColor: colors.accent.coral,
    borderBottomRightRadius: 4,
  },
  aiBubble: {
    backgroundColor: colors.secondary.cream,
    borderBottomLeftRadius: 4,
    ...shadows.small,
  },
  messageText: {
    ...typography.bodyMedium,
    lineHeight: 22,
  },
  userMessageText: {
    color: colors.text.light,
  },
  aiMessageText: {
    color: colors.text.primary,
  },
  typingBubble: {
    paddingVertical: spacing.md,
  },
  typingDots: {
    ...typography.titleLarge,
    color: colors.text.tertiary,
    letterSpacing: 4,
  },
  inputContainer: {
    backgroundColor: colors.secondary.cream,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.ui.borderLight,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: colors.secondary.softSand,
    borderRadius: sizes.cardRadius.large,
    paddingLeft: spacing.md,
    paddingRight: spacing.xs,
    paddingVertical: spacing.xs,
  },
  input: {
    flex: 1,
    ...typography.bodyMedium,
    color: colors.text.primary,
    maxHeight: 100,
    paddingVertical: spacing.sm,
  },
  sendButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.accent.coral,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: colors.ui.disabled,
  },
  sendButtonText: {
    color: colors.text.light,
    fontSize: 18,
    fontWeight: 'bold',
  },
  safetyNote: {
    ...typography.labelSmall,
    color: colors.text.tertiary,
    textAlign: 'center',
    marginTop: spacing.sm,
    fontStyle: 'italic',
  },
});
