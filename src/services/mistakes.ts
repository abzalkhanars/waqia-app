import { supabase } from './supabase';
import { Mistake } from '@/types';

export const logMistake = async (payload: Omit<Mistake, 'id' | 'created_at'>) => {
  const { error } = await supabase.from('mistakes').insert(payload);
  if (error) {
    console.error('logMistake', error);
    throw error;
  }
};

export const fetchMistakes = async (userId: string): Promise<Mistake[]> => {
  const { data, error } = await supabase
    .from('mistakes')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) {
    console.error('fetchMistakes', error);
    throw error;
  }
  return data as Mistake[];
};
