/**
 * Onboarding Store - Manages onboarding flow state and progress
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import * as SecureStore from 'expo-secure-store';
import type { OnboardingProgress } from '@/types';

// SecureStore adapter for Zustand persist
const secureStoreAdapter = {
  getItem: async (name: string): Promise<string | null> => {
    try {
      return await SecureStore.getItemAsync(name);
    } catch {
      return null;
    }
  },
  setItem: async (name: string, value: string): Promise<void> => {
    try {
      await SecureStore.setItemAsync(name, value);
    } catch (error) {
      console.error('SecureStore setItem error:', error);
    }
  },
  removeItem: async (name: string): Promise<void> => {
    try {
      await SecureStore.deleteItemAsync(name);
    } catch (error) {
      console.error('SecureStore removeItem error:', error);
    }
  },
};

// Total number of onboarding screens
const TOTAL_ONBOARDING_STEPS = 11;

interface OnboardingState {
  // Progress tracking
  progress: OnboardingProgress;

  // Actions
  setCurrentStep: (step: number) => void;
  nextStep: () => void;
  previousStep: () => void;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
  hasCompletedOnboarding: () => boolean;
}

const initialProgress: OnboardingProgress = {
  currentStep: 0,
  totalSteps: TOTAL_ONBOARDING_STEPS,
  isCompleted: false,
  answers: {},
};

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set, get) => ({
      progress: initialProgress,

      setCurrentStep: (step: number) =>
        set((state) => ({
          progress: {
            ...state.progress,
            currentStep: Math.max(0, Math.min(step, TOTAL_ONBOARDING_STEPS - 1)),
          },
        })),

      nextStep: () =>
        set((state) => {
          const nextStep = state.progress.currentStep + 1;
          if (nextStep >= TOTAL_ONBOARDING_STEPS) {
            return {
              progress: {
                ...state.progress,
                currentStep: TOTAL_ONBOARDING_STEPS - 1,
                isCompleted: true,
              },
            };
          }
          return {
            progress: {
              ...state.progress,
              currentStep: nextStep,
            },
          };
        }),

      previousStep: () =>
        set((state) => ({
          progress: {
            ...state.progress,
            currentStep: Math.max(0, state.progress.currentStep - 1),
          },
        })),

      completeOnboarding: () =>
        set((state) => ({
          progress: {
            ...state.progress,
            isCompleted: true,
          },
        })),

      resetOnboarding: () =>
        set({
          progress: initialProgress,
        }),

      hasCompletedOnboarding: () => get().progress.isCompleted,
    }),
    {
      name: 'melo-onboarding-store',
      storage: createJSONStorage(() => secureStoreAdapter),
    }
  )
);
