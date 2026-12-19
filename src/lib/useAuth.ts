import { useEffect, useState, useCallback } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';

interface AuthState {
  user: User | null;
  session: Session | null;
  loading: boolean;
  isAdmin: boolean;
  adminCheckLoading: boolean;
}

const EMPTY_STATE: AuthState = {
  user: null,
  session: null,
  loading: true,
  isAdmin: false,
  adminCheckLoading: false,
};

export function useAuth(): AuthState & {
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
} {
  const [state, setState] = useState<AuthState>(EMPTY_STATE);

  useEffect(() => {
    if (!supabase) {
      setState({ ...EMPTY_STATE, loading: false });
      return;
    }

    let active = true;
    const applySession = (session: Session | null) => {
      const user = session?.user ?? null;
      setState({
        user,
        session,
        loading: false,
        isAdmin: false,
        adminCheckLoading: Boolean(user),
      });
    };

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) applySession(session);
    });

    supabase.auth.getSession().then(({ data, error }) => {
      if (active) {
        if (error) setState({ ...EMPTY_STATE, loading: false });
        else applySession(data.session);
      }
    }).catch(() => {
      if (active) setState({ ...EMPTY_STATE, loading: false });
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!state.user || !supabase) {
      setState((current) => ({ ...current, isAdmin: false, adminCheckLoading: false }));
      return;
    }

    let active = true;
    const userId = state.user.id;
    setState((current) => ({ ...current, adminCheckLoading: true }));

    supabase
      .from('site_admins')
      .select('user_id')
      .eq('user_id', userId)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) return;
        setState((current) => ({
          ...current,
          isAdmin: !error && Boolean(data),
          adminCheckLoading: false,
        }));
      })
      .catch(() => {
        if (active) setState((current) => ({ ...current, isAdmin: false, adminCheckLoading: false }));
      });

    return () => { active = false; };
  }, [state.user?.id]);

  const signIn = useCallback(async (email: string, password: string) => {
    if (!supabase) return { error: 'Database not configured.' };

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };

    const { data: membership, error: membershipError } = await supabase
      .from('site_admins')
      .select('user_id')
      .eq('user_id', data.user.id)
      .maybeSingle();

    if (membershipError || !membership) {
      await supabase.auth.signOut();
      return {
        error: membershipError
          ? 'Administrator access could not be verified. Please try again or contact the site owner.'
          : 'This account is not authorised to access the KFE administration area.',
      };
    }

    return { error: null };
  }, []);

  const signOut = useCallback(async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  }, []);

  return { ...state, signIn, signOut };
}
