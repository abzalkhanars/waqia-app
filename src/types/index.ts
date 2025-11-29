import { Session } from '@supabase/supabase-js';

export type AppSession = Session | null;

export type Gender = 'male' | 'female' | 'other';

export interface Profile {
  id: string;
  name?: string;
  username?: string;
  email?: string;
  phone?: string;
  gender?: Gender;
  riwaya?: string;
  preferred_surahs?: string[];
  avatar_url?: string;
  created_at?: string;
  updated_at?: string;
}

export interface ScheduleMatrix {
  morning: boolean[];
  afternoon: boolean[];
  evening: boolean[];
}

export interface Mistake {
  id: string;
  user_id: string;
  surah: string;
  ayah_number: number;
  ayah_text: string;
  created_at: string;
}

export interface AnalyticsSnapshot {
  user_id: string;
  daily_goal: number;
  streak: number;
  tested_today: number;
  mistakes_today: number;
  correct_percentage: number;
  surahs_completed: number;
  history: { date: string; tested: number; mistakes: number }[];
}

export interface Buddy {
  id: string;
  user_id: string;
  buddy_id: string;
  created_at: string;
  buddy_profile?: Profile;
}

export type TesterMode = 'surah' | 'juz';

export interface TesterState {
  mode: TesterMode;
  startSurah: number;
  endSurah: number;
  startJuz: number;
  endJuz: number;
  currentAyah?: QuranAyah;
  answers: TesterAnswer[];
  pool?: QuranAyah[];
}

export interface TesterAnswer {
  ayah: QuranAyah;
  response: string;
  correct: boolean;
}

export interface QuranAyah {
  surah: number;
  ayah: number;
  text: string;
  juz?: number;
  surahName?: string;
}
