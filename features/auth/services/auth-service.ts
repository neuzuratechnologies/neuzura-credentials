import { getBrowserClient } from '@/lib/supabase/client';
import type { User, UserRole } from '@/lib/types';

export async function signInWithEmail(email: string, password: string) {
  const supabase = getBrowserClient();
  return supabase.auth.signInWithPassword({ email, password });
}

export async function signUpWithEmail(email: string, password: string) {
  const supabase = getBrowserClient();
  return supabase.auth.signUp({ email, password });
}

export async function signInWithGoogle() {
  const supabase = getBrowserClient();
  return supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}/auth/callback`,
    },
  });
}

export async function resetPassword(email: string) {
  const supabase = getBrowserClient();
  return supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/auth/callback?type=reset`,
  });
}

export async function signOut() {
  const supabase = getBrowserClient();
  return supabase.auth.signOut();
}

/**
 * After login, ensure a users profile row exists.
 * If the user's email is on the admin allow-list AND no admin exists yet,
 * assign the admin role. Otherwise default to participant.
 * After the initial admin is created, role management is done only via Admin Dashboard.
 */
export async function ensureUserProfile(
  userId: string,
  email: string,
  metadata?: {
    full_name?: string;
    avatar_url?: string;
  }
): Promise<{ user: User | null; promoted: boolean }> {
  const supabase = getBrowserClient();

  const { data: existing } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .maybeSingle();

  if (existing) {
    return { user: existing as User, promoted: false };
  }

  // Check allow-list
  const { data: setting } = await supabase
    .from('settings')
    .select('value')
    .eq('key', 'admin_allowlist_emails')
    .maybeSingle();

  const allowlist: string[] =
    setting?.value && Array.isArray(setting.value)
      ? (setting.value as string[])
      : [];

  const isAllowlisted = allowlist
    .map((e) => e.toLowerCase().trim())
    .includes(email.toLowerCase().trim());

  let role: UserRole = 'participant';

  if (isAllowlisted) {
    // Only auto-promote if no admin exists yet
    const { count } = await supabase
      .from('users')
      .select('*', { count: 'exact', head: true })
      .eq('role', 'admin');

    if (count === 0) {
      role = 'admin';
    }
  }

  const { data: newRow } = await supabase
    .from('users')
    .insert({
      id: userId,
      email,
      role,
      full_name: metadata?.full_name ?? null,
      photo_url: metadata?.avatar_url ?? null,
      member_since: new Date().toISOString().split('T')[0],
    })
    .select()
    .single();

  // If promoted to admin, update the JWT app_meta_data via a server-side path.
  // The role is already in the users table; the is_admin() SQL function checks
  // both app_meta_data and user_metadata. For the allow-list bootstrap we also
  // set user_metadata role so the client-side check works immediately.
  if (role === 'admin') {
    await supabase.auth.updateUser({
      data: { role: 'admin' },
    });
  }

  return { user: newRow as User, promoted: role === 'admin' };
}

export async function logActivity(
  action: string,
  metadata?: Record<string, unknown>
) {
  const supabase = getBrowserClient();
  await supabase.from('activity_logs').insert({
    action,
    metadata: metadata || {},
  });
}
