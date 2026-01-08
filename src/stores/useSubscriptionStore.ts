/**
 * Subscription Store - Manages trial and subscription state
 * Currently simulated - will be replaced with RevenueCat integration
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import * as SecureStore from 'expo-secure-store';
import type { SubscriptionStatus } from '@/types';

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

// Trial duration in days
const TRIAL_DURATION_DAYS = 3;

interface SubscriptionState {
  // Subscription data
  subscription: SubscriptionStatus;

  // Actions
  startFreeTrial: () => void;
  subscribe: (type: 'weekly' | 'yearly') => void;
  cancelSubscription: () => void;
  checkTrialStatus: () => void;
  isAccessGranted: () => boolean;
  getTrialDaysRemaining: () => number;
  resetSubscription: () => void;
}

const initialSubscription: SubscriptionStatus = {
  isSubscribed: false,
  isTrial: false,
  trialStartDate: null,
  trialEndDate: null,
  trialDaysRemaining: TRIAL_DURATION_DAYS,
  subscriptionType: null,
};

// Helper to calculate days between two dates
const daysBetween = (date1: Date, date2: Date): number => {
  const diffTime = Math.abs(date2.getTime() - date1.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

export const useSubscriptionStore = create<SubscriptionState>()(
  persist(
    (set, get) => ({
      subscription: initialSubscription,

      startFreeTrial: () => {
        const now = new Date();
        const endDate = new Date(now);
        endDate.setDate(endDate.getDate() + TRIAL_DURATION_DAYS);

        set({
          subscription: {
            isSubscribed: false,
            isTrial: true,
            trialStartDate: now.toISOString(),
            trialEndDate: endDate.toISOString(),
            trialDaysRemaining: TRIAL_DURATION_DAYS,
            subscriptionType: null,
          },
        });
      },

      subscribe: (type: 'weekly' | 'yearly') => {
        set({
          subscription: {
            isSubscribed: true,
            isTrial: false,
            trialStartDate: null,
            trialEndDate: null,
            trialDaysRemaining: 0,
            subscriptionType: type,
          },
        });
      },

      cancelSubscription: () => {
        set({
          subscription: {
            ...get().subscription,
            isSubscribed: false,
            subscriptionType: null,
          },
        });
      },

      checkTrialStatus: () => {
        const state = get();
        const { subscription } = state;

        if (!subscription.isTrial || !subscription.trialEndDate) {
          return;
        }

        const now = new Date();
        const endDate = new Date(subscription.trialEndDate);

        if (now > endDate) {
          // Trial has expired
          set({
            subscription: {
              ...subscription,
              isTrial: false,
              trialDaysRemaining: 0,
            },
          });
        } else {
          // Update remaining days
          const daysRemaining = daysBetween(now, endDate);
          set({
            subscription: {
              ...subscription,
              trialDaysRemaining: Math.max(0, daysRemaining),
            },
          });
        }
      },

      isAccessGranted: () => {
        const state = get();
        const { subscription } = state;

        if (subscription.isSubscribed) {
          return true;
        }

        if (subscription.isTrial && subscription.trialEndDate) {
          const now = new Date();
          const endDate = new Date(subscription.trialEndDate);
          return now <= endDate;
        }

        return false;
      },

      getTrialDaysRemaining: () => {
        const state = get();
        const { subscription } = state;

        if (!subscription.isTrial || !subscription.trialEndDate) {
          return 0;
        }

        const now = new Date();
        const endDate = new Date(subscription.trialEndDate);

        if (now > endDate) {
          return 0;
        }

        return Math.max(0, daysBetween(now, endDate));
      },

      resetSubscription: () => {
        set({
          subscription: initialSubscription,
        });
      },
    }),
    {
      name: 'melo-subscription-store',
      storage: createJSONStorage(() => secureStoreAdapter),
    }
  )
);
