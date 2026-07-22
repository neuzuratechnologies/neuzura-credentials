'use client';

import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';
import type { Session, User as SupabaseUser } from '@supabase/supabase-js';
import { getBrowserClient } from '@/lib/supabase/client';
import type { User } from '@/lib/types';

interface AuthContextValue {
  session: Session | null;
  user: User | null;
  supabaseUser: SupabaseUser | null;
  loading: boolean;
  isAdmin: boolean;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  session: null,
  user: null,
  supabaseUser: null,
  loading: true,
  isAdmin: false,
  refreshUser: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [supabaseUser, setSupabaseUser] = useState<SupabaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchAndSetUser = useCallback(async (su: SupabaseUser | null) => {
    if (!su) {
      setUser(null);
      setSupabaseUser(null);
      return;
    }
    setSupabaseUser(su);
    const supabase = getBrowserClient();
    const { data } = await supabase
      .from('users')
      .select('*')
      .eq('id', su.id)
      .maybeSingle();
    setUser(data as User | null);
  }, []);

  const refreshUser = useCallback(async () => {
    const supabase = getBrowserClient();
    const { data: { user: su } } = await supabase.auth.getUser();
    await fetchAndSetUser(su);
  }, [fetchAndSetUser]);

  useEffect(() => {
    const supabase = getBrowserClient();

    supabase.auth.getSession().then(({ data: { session: s } }) => {
      setSession(s);
      setLoading(false);
      if (s?.user) {
        fetchAndSetUser(s.user);
      } else {
        setLoading(false);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, s) => {
        setSession(s);
        if (s?.user) {
          (async () => {
            await fetchAndSetUser(s.user);
            setLoading(false);
          })();
        } else {
          setUser(null);
          setSupabaseUser(null);
          setLoading(false);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, [fetchAndSetUser]);

  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider value={{ session, user, supabaseUser, loading, isAdmin, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
