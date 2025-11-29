import { create } from 'zustand';
import { AppSession, Profile } from '@/types';

interface AuthState {
  session: AppSession;
  profile: Profile | null;
  loading: boolean;
  setSession: (session: AppSession) => void;
  setProfile: (profile: Profile | null) => void;
  setLoading: (loading: boolean) => void;
  reset: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  profile: null,
  loading: true,
  setSession: (session) => set({ session }),
  setProfile: (profile) => set({ profile }),
  setLoading: (loading) => set({ loading }),
  reset: () => set({ session: null, profile: null })
}));
