import { supabase } from './supabase';
import { ScheduleMatrix } from '@/types';

const defaultRow = () => Array(7).fill(false) as boolean[];

export const defaultSchedule = (): ScheduleMatrix => ({
  morning: defaultRow(),
  afternoon: defaultRow(),
  evening: defaultRow()
});

export const fetchSchedule = async (userId: string): Promise<ScheduleMatrix> => {
  const { data, error } = await supabase.from('schedule').select('*').eq('user_id', userId).single();
  if (error) {
    if (error.code === 'PGRST116' || error.message?.includes('No rows')) {
      return defaultSchedule();
    }
    console.error('fetchSchedule', error);
    throw error;
  }
  return {
    morning: data.morning ?? defaultRow(),
    afternoon: data.afternoon ?? defaultRow(),
    evening: data.evening ?? defaultRow()
  };
};

export const upsertSchedule = async (userId: string, schedule: ScheduleMatrix) => {
  const payload = { user_id: userId, ...schedule };
  const { error } = await supabase.from('schedule').upsert(payload, { onConflict: 'user_id' });
  if (error) {
    console.error('upsertSchedule', error);
    throw error;
  }
};
