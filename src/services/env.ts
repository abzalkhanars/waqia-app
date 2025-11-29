import Constants from 'expo-constants';

const extra = Constants.expoConfig?.extra ?? (Constants.manifest as any)?.extra ?? {};

export const env = {
  supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL || extra.supabaseUrl || extra.supabaseUrlNative || '',
  supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || extra.supabaseAnonKey || extra.supabaseAnonKeyNative || ''
};

if (!env.supabaseUrl || !env.supabaseAnonKey) {
  console.warn('Supabase credentials are not set. Update .env or app.json extra.');
}
