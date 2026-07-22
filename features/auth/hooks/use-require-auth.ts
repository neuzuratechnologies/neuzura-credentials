'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/features/auth/components/auth-provider';

export function useRequireAuth() {
  const { session, loading } = useAuth();
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    if (loading) return;
    if (!session) {
      router.replace('/login');
      return;
    }
    setAuthorized(true);
  }, [session, loading, router]);

  return { authorized, loading };
}

export function useRequireAdmin() {
  const { session, isAdmin, loading } = useAuth();
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    if (loading) return;
    if (!session) {
      router.replace('/login');
      return;
    }
    if (!isAdmin) {
      router.replace('/dashboard');
      return;
    }
    setAuthorized(true);
  }, [session, isAdmin, loading, router]);

  return { authorized, loading };
}
