import { supabase } from './supabase';
import { Buddy, Profile } from '@/types';

export const fetchBuddy = async (userId: string): Promise<Buddy | null> => {
  const { data, error } = await supabase
    .from('buddies')
    .select('*, buddy_profile:profiles!buddies_buddy_id_fkey(*)')
    .eq('user_id', userId)
    .single();
  if (error) {
    console.warn('fetchBuddy', error.message);
    return null;
  }
  return data as unknown as Buddy;
};

export const searchProfiles = async (username: string): Promise<Profile[]> => {
  const { data, error } = await supabase.from('profiles').select('*').ilike('username', `%${username}%`).limit(10);
  if (error) throw error;
  return data as Profile[];
};

export const addBuddy = async (userId: string, buddyId: string) => {
  const { error } = await supabase.from('buddies').insert({ user_id: userId, buddy_id: buddyId });
  if (error) throw error;
};
