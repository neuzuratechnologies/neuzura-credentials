'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { User as UserIcon, Mail, Phone, Building2, MapPin, Calendar, Award, Save, Loader2, GraduationCap } from 'lucide-react';
import { useAuth } from '@/features/auth/components/auth-provider';
import { useRequireAuth } from '@/features/auth/hooks/use-require-auth';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { getBrowserClient } from '@/lib/supabase/client';
import { formatDisplayDate } from '@/lib/utils';
import { toast } from 'sonner';
import type { User } from '@/lib/types';

export default function ProfilePage() {
  const { authorized, loading: authLoading } = useRequireAuth();
  const { user, refreshUser } = useAuth();
  const [profile, setProfile] = useState<User | null>(null);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) setProfile(user);
  }, [user]);

  if (authLoading || !authorized) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  const handleSave = async () => {
    if (!profile) return;
    setSaving(true);
    try {
      const supabase = getBrowserClient();
      const { error } = await supabase
        .from('users')
        .update({
          full_name: profile.full_name,
          phone: profile.phone,
          college: profile.college,
          department: profile.department,
          year: profile.year,
          gender: profile.gender,
          city: profile.city,
          state: profile.state,
        })
        .eq('id', profile.id);
      if (error) throw error;
      await refreshUser();
      toast.success('Profile updated successfully');
      setEditing(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const fields: { key: keyof User; label: string; icon: typeof UserIcon; type: string; readOnly?: boolean }[] = [
    { key: 'full_name', label: 'Full Name', icon: UserIcon, type: 'text' },
    { key: 'email', label: 'Email', icon: Mail, type: 'email', readOnly: true },
    { key: 'phone', label: 'Phone', icon: Phone, type: 'tel' },
    { key: 'college', label: 'College', icon: Building2, type: 'text' },
    { key: 'department', label: 'Department', icon: GraduationCap, type: 'text' },
    { key: 'year', label: 'Year', icon: Calendar, type: 'text' },
    { key: 'gender', label: 'Gender', icon: UserIcon, type: 'text' },
    { key: 'city', label: 'City', icon: MapPin, type: 'text' },
    { key: 'state', label: 'State', icon: MapPin, type: 'text' },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'Profile' }]} className="mb-4" />
      <PageHeader
        title="My Profile"
        description="Manage your personal information and achievements."
        action={
          editing ? (
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => { setEditing(false); setProfile(user); }}>
                Cancel
              </Button>
              <Button onClick={handleSave} disabled={saving} className="bg-gradient-brand">
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Save className="mr-1.5 h-4 w-4" /> Save Changes</>}
              </Button>
            </div>
          ) : (
            <Button variant="outline" onClick={() => setEditing(true)}>Edit Profile</Button>
          )
        }
      />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
      >
        {/* Banner */}
        <div className="relative h-32 bg-gradient-brand">
          <div className="absolute inset-0 bg-grid opacity-10" />
        </div>
        <div className="px-6 pb-6">
          <div className="-mt-12 mb-4 flex items-end justify-between">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-card bg-primary/10 text-3xl font-bold text-primary">
              {(profile?.full_name || profile?.email || '?').charAt(0).toUpperCase()}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {fields.map((field) => {
              const Icon = field.icon;
              return (
                <div key={field.key}>
                  <Label className="mb-1.5 flex items-center gap-1.5 text-muted-foreground">
                    <Icon className="h-3.5 w-3.5" />
                    {field.label}
                  </Label>
                  <Input
                    type={field.type}
                    value={(profile?.[field.key] as string) || ''}
                    readOnly={field.readOnly || !editing}
                    onChange={(e) => setProfile(p => p ? { ...p, [field.key]: e.target.value } : p)}
                    className={field.readOnly ? 'bg-muted/50' : ''}
                    placeholder={editing ? `Enter ${field.label.toLowerCase()}` : '—'}
                  />
                </div>
              );
            })}
          </div>

          {/* Member Since */}
          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-border pt-6 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-xl bg-muted/30 p-4">
              <Calendar className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Member Since</p>
                <p className="text-sm font-medium text-foreground">{formatDisplayDate(profile?.member_since)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-muted/30 p-4">
              <Award className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Role</p>
                <p className="text-sm font-medium capitalize text-foreground">{profile?.role}</p>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="mt-6 border-t border-border pt-6">
            <h3 className="font-display text-lg font-semibold text-foreground">Achievements</h3>
            {profile?.achievements && Array.isArray(profile.achievements) && profile.achievements.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {profile.achievements.map((ach, i) => {
                  const label = typeof ach === 'string'
                    ? ach
                    : String((ach as Record<string, string>)?.title || 'Achievement');
                  return (
                    <span key={i} className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted/30 px-3 py-1.5 text-sm text-foreground">
                      <Award className="h-3.5 w-3.5 text-warning" />
                      {label}
                    </span>
                  );
                })}
              </div>
            ) : (
              <p className="mt-3 text-sm text-muted-foreground">No achievements recorded yet.</p>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
