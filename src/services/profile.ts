import { supabase } from './supabase';
import { Profile } from '@/types';

export const fetchProfile = async (userId: string): Promise<Profile | null> => {
  const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single();
  if (error) {
    console.error('fetchProfile', error);
    return null;
  }
  return data as Profile;
};

export const upsertProfile = async (profile: Profile): Promise<Profile | null> => {
  const { data, error } = await supabase.from('profiles').upsert(profile, { onConflict: 'id' }).select().single();
  if (error) {
    console.error('upsertProfile', error);
    throw error;
  }
  return data as Profile;
};

export const uploadAvatar = async (fileUri: string, userId: string): Promise<string | undefined> => {
  try {
    const response = await fetch(fileUri);
    const blob = await response.blob();
    const fileName = `${userId}/${Date.now()}.jpg`;
    const { data, error } = await supabase.storage.from('avatars').upload(fileName, blob, {
      cacheControl: '3600',
      upsert: true,
      contentType: blob.type || 'image/jpeg'
    });
    if (error) throw error;
    const { data: publicData } = supabase.storage.from('avatars').getPublicUrl(data?.path || fileName);
    return publicData.publicUrl;
  } catch (error) {
    console.error('uploadAvatar', error);
    return undefined;
  }
};
