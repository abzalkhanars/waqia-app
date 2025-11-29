import { useEffect } from 'react';
import { supabase } from '@/services/supabase';
import { useAuthStore } from '@/store/useAuthStore';
import { fetchProfile } from '@/services/profile';

export const useSupabaseSession = () => {
  const { setSession, setProfile, setLoading } = useAuthStore();

  useEffect(() => {
    let mounted = true;
    const bootstrap = async () => {
      const {
        data: { session }
      } = await supabase.auth.getSession();
      if (!mounted) return;
      setSession(session);
      if (session?.user?.id) {
        const profile = await fetchProfile(session.user.id);
        if (mounted) setProfile(profile);
      }
      setLoading(false);
    };

    const { data: listener } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setSession(session);
      if (session?.user?.id) {
        const profile = await fetchProfile(session.user.id);
        setProfile(profile);
      } else {
        setProfile(null);
      }
    });

    bootstrap();

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, [setProfile, setSession, setLoading]);
};
