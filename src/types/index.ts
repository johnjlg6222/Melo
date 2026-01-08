/**
 * Melo App Type Definitions
 */

// Relationship duration options
export type RelationshipDuration =
  | 'less_than_6_months'
  | '6_months_to_2_years'
  | '2_to_5_years'
  | '5_plus_years'
  | 'complicated';

// Relationship status options
export type RelationshipStatus =
  | 'dating'
  | 'living_together'
  | 'married'
  | 'long_distance'
  | 'engaged'
  | 'separated';

// Pain points (multi-select)
export type PainPoint =
  | 'communication'
  | 'recurring_cycles'
  | 'emotional_distance'
  | 'trust_safety'
  | 'reactivity';

// Attachment style lean
export type AttachmentLean = 'anxious' | 'secure' | 'avoidant';

// Melo mascot states
export type MeloState = 'welcome' | 'listening' | 'empathy';

// User profile data
export interface UserProfile {
  partnerName: string;
  relationshipDuration: RelationshipDuration | null;
  relationshipStatus: RelationshipStatus | null;
  painPoints: PainPoint[];
  relatabilityResponse: boolean | null;
  createdAt: string;
  updatedAt: string;
}

// Onboarding progress
export interface OnboardingProgress {
  currentStep: number;
  totalSteps: number;
  isCompleted: boolean;
  answers: Partial<UserProfile>;
}

// Subscription/Trial status
export interface SubscriptionStatus {
  isSubscribed: boolean;
  isTrial: boolean;
  trialStartDate: string | null;
  trialEndDate: string | null;
  trialDaysRemaining: number;
  subscriptionType: 'weekly' | 'yearly' | null;
}

// Daily mood entry
export interface MoodEntry {
  id: string;
  date: string;
  moodScore: number; // 1-10
  notes?: string;
}

// Journal entry
export interface JournalEntry {
  id: string;
  date: string;
  prompt: string;
  response: string;
  mood?: number;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

// Dynamics Report data
export interface DynamicsReport {
  // Radar chart values (0-100)
  intimacy: number;
  communication: number;
  stability: number;

  // Pattern identification
  communicationStyle: {
    type: string;
    description: string;
  };

  // Attachment lean
  attachmentLean: {
    primary: AttachmentLean;
    score: number; // 0-100 on spectrum
    description: string;
  };

  // Generated recommendations
  recommendations: string[];

  // Last updated
  generatedAt: string;
}

// Chat message for AI Coach
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

// Action/Tip item
export interface ActionTip {
  id: string;
  title: string;
  description: string;
  category: PainPoint;
  isCompleted: boolean;
  dueDate?: string;
}

// Compatibility assessment
export interface CompatibilityData {
  overallScore: number;
  strengths: string[];
  growthAreas: string[];
  tips: string[];
}

// Navigation types will be defined in navigation folder
export type RootStackParamList = {
  Onboarding: undefined;
  Main: undefined;
  Paywall: undefined;
};

export type OnboardingStackParamList = {
  Promise: undefined;
  Hook: undefined;
  Duration: undefined;
  PartnerName: undefined;
  Status: undefined;
  Validation: undefined;
  PainPoints: undefined;
  Mirror: undefined;
  Vision: undefined;
  Analysis: undefined;
  Paywall: undefined;
};

export type MainTabParamList = {
  Dashboard: undefined;
  Report: undefined;
  Journal: undefined;
  Coach: undefined;
  Profile: undefined;
};
