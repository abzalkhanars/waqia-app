import { createClient } from '@supabase/supabase-js';
import { env } from './env';

if (!env.supabaseUrl || !env.supabaseAnonKey) {
  console.warn('Missing Supabase credentials.');
}

export const supabase = createClient(env.supabaseUrl || 'https://example.supabase.co', env.supabaseAnonKey || 'public-anon-key', {
  auth: {
    detectSessionInUrl: false,
    persistSession: true,
    storageKey: 'hifdh-app-session'
  }
});
