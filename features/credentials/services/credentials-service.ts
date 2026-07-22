import { getBrowserClient } from '@/lib/supabase/client';
import type { Credential, User, Registration, Program } from '@/lib/types';

export async function fetchMyCredentials(userId: string): Promise<Credential[]> {
  const supabase = getBrowserClient();
  const { data, error } = await supabase
    .from('credentials')
    .select(`
      *,
      program:programs (
        *,
        program_type:program_types (*)
      ),
      registration:registrations (*)
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data || []) as unknown as Credential[];
}

export async function fetchMyRegistrations(userId: string): Promise<Registration[]> {
  const supabase = getBrowserClient();
  const { data, error } = await supabase
    .from('registrations')
    .select(`
      *,
      program:programs (
        *,
        program_type:program_types (*)
      )
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data || []) as unknown as Registration[];
}

export async function fetchMyProfile(userId: string): Promise<User | null> {
  const supabase = getBrowserClient();
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .maybeSingle();
  if (error) throw error;
  return data as User | null;
}

export async function updateMyProfile(userId: string, updates: Partial<User>): Promise<User | null> {
  const supabase = getBrowserClient();
  const { data, error } = await supabase
    .from('users')
    .update(updates)
    .eq('id', userId)
    .select()
    .maybeSingle();
  if (error) throw error;
  return data as User | null;
}

export async function fetchProgramTypes() {
  const supabase = getBrowserClient();
  const { data, error } = await supabase
    .from('program_types')
    .select('*')
    .eq('active', true)
    .order('name');
  if (error) throw error;
  return data;
}
