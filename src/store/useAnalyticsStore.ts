import { create } from 'zustand';
import { AnalyticsSnapshot } from '@/types';

interface AnalyticsState {
  analytics: AnalyticsSnapshot | null;
  setAnalytics: (snapshot: AnalyticsSnapshot | null) => void;
}

export const useAnalyticsStore = create<AnalyticsState>((set) => ({
  analytics: null,
  setAnalytics: (analytics) => set({ analytics })
}));
