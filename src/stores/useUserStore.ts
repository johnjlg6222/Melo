/**
 * User Store - Manages user profile and relationship data
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import * as SecureStore from 'expo-secure-store';
import type {
  UserProfile,
  RelationshipDuration,
  RelationshipStatus,
  PainPoint,
  MoodEntry,
} from '@/types';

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

interface UserState {
  // Profile data
  profile: UserProfile;
  moodHistory: MoodEntry[];

  // Actions
  setPartnerName: (name: string) => void;
  setRelationshipDuration: (duration: RelationshipDuration) => void;
  setRelationshipStatus: (status: RelationshipStatus) => void;
  setPainPoints: (painPoints: PainPoint[]) => void;
  togglePainPoint: (painPoint: PainPoint) => void;
  setRelatabilityResponse: (response: boolean) => void;
  addMoodEntry: (entry: Omit<MoodEntry, 'id'>) => void;
  resetProfile: () => void;
}

const initialProfile: UserProfile = {
  partnerName: '',
  relationshipDuration: null,
  relationshipStatus: null,
  painPoints: [],
  relatabilityResponse: null,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      profile: initialProfile,
      moodHistory: [],

      setPartnerName: (name: string) =>
        set((state) => ({
          profile: {
            ...state.profile,
            partnerName: name,
            updatedAt: new Date().toISOString(),
          },
        })),

      setRelationshipDuration: (duration: RelationshipDuration) =>
        set((state) => ({
          profile: {
            ...state.profile,
            relationshipDuration: duration,
            updatedAt: new Date().toISOString(),
          },
        })),

      setRelationshipStatus: (status: RelationshipStatus) =>
        set((state) => ({
          profile: {
            ...state.profile,
            relationshipStatus: status,
            updatedAt: new Date().toISOString(),
          },
        })),

      setPainPoints: (painPoints: PainPoint[]) =>
        set((state) => ({
          profile: {
            ...state.profile,
            painPoints,
            updatedAt: new Date().toISOString(),
          },
        })),

      togglePainPoint: (painPoint: PainPoint) =>
        set((state) => {
          const current = state.profile.painPoints;
          const updated = current.includes(painPoint)
            ? current.filter((p) => p !== painPoint)
            : [...current, painPoint];

          return {
            profile: {
              ...state.profile,
              painPoints: updated,
              updatedAt: new Date().toISOString(),
            },
          };
        }),

      setRelatabilityResponse: (response: boolean) =>
        set((state) => ({
          profile: {
            ...state.profile,
            relatabilityResponse: response,
            updatedAt: new Date().toISOString(),
          },
        })),

      addMoodEntry: (entry: Omit<MoodEntry, 'id'>) =>
        set((state) => ({
          moodHistory: [
            ...state.moodHistory,
            {
              ...entry,
              id: `mood_${Date.now()}`,
            },
          ],
        })),

      resetProfile: () =>
        set({
          profile: {
            ...initialProfile,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
          moodHistory: [],
        }),
    }),
    {
      name: 'melo-user-store',
      storage: createJSONStorage(() => secureStoreAdapter),
    }
  )
);
