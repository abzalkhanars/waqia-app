import { supabase } from './supabase';
import { AnalyticsSnapshot } from '@/types';

export const fetchAnalytics = async (userId: string): Promise<AnalyticsSnapshot | null> => {
  const { data, error } = await supabase.from('analytics').select('*').eq('user_id', userId).single();
  if (error) {
    if (error.code === 'PGRST116') return null;
    console.error('fetchAnalytics', error);
    throw error;
  }
  return data as AnalyticsSnapshot;
};

export const upsertAnalytics = async (payload: AnalyticsSnapshot) => {
  const { error } = await supabase.from('analytics').upsert(payload, { onConflict: 'user_id' });
  if (error) {
    console.error('upsertAnalytics', error);
    throw error;
  }
};

export const incrementAnalytics = async (userId: string, testedDelta = 0, mistakesDelta = 0) => {
  if (!userId) return;
  const fallback: AnalyticsSnapshot = {
    user_id: userId,
    daily_goal: 10,
    streak: 0,
    tested_today: 0,
    mistakes_today: 0,
    correct_percentage: 0,
    surahs_completed: 0,
    history: []
  };
  const current = (await fetchAnalytics(userId)) || fallback;
  const tested_today = (current.tested_today || 0) + testedDelta;
  const mistakes_today = (current.mistakes_today || 0) + mistakesDelta;
  const correct_percentage = tested_today === 0 ? 0 : Math.max(0, ((tested_today - mistakes_today) / tested_today) * 100);
  const history = [...(current.history || []), { date: new Date().toISOString(), tested: tested_today, mistakes: mistakes_today }].slice(-14);
  await upsertAnalytics({ ...current, tested_today, mistakes_today, correct_percentage, history });
};
