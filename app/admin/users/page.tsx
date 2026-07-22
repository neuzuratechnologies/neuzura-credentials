'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Search, Shield, Pencil, Loader2 } from 'lucide-react';
import { useRequireAdmin } from '@/features/auth/hooks/use-require-auth';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { PageHeader } from '@/components/shared/page-header';
import { EmptyState } from '@/components/shared/empty-state';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { getBrowserClient } from '@/lib/supabase/client';
import { formatDisplayDate } from '@/lib/utils';
import { toast } from 'sonner';
import type { User, UserRole } from '@/lib/types';

const ROLES: UserRole[] = ['admin', 'participant', 'speaker', 'faculty', 'volunteer', 'organizer'];

const roleColors: Record<string, string> = {
  admin: 'bg-primary/10 text-primary',
  participant: 'bg-accent/10 text-accent',
  speaker: 'bg-success/10 text-success',
  faculty: 'bg-warning/10 text-warning',
  volunteer: 'bg-chart-5/10 text-chart-5',
  organizer: 'bg-destructive/10 text-destructive',
};

export default function AdminUsersPage() {
  const { authorized, loading: authLoading } = useRequireAdmin();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [editing, setEditing] = useState<User | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!authorized) return;
    (async () => {
      const supabase = getBrowserClient();
      const { data } = await supabase.from('users').select('*').order('created_at', { ascending: false });
      setUsers(data as User[] || []);
      setLoading(false);
    })();
  }, [authorized]);

  const filtered = users.filter(u => {
    if (search) {
      const q = search.toLowerCase();
      if (!u.email.toLowerCase().includes(q) && !(u.full_name || '').toLowerCase().includes(q)) return false;
    }
    if (roleFilter !== 'all' && u.role !== roleFilter) return false;
    return true;
  });

  const handleRoleUpdate = async () => {
    if (!editing) return;
    setSaving(true);
    try {
      const supabase = getBrowserClient();
      const { error } = await supabase.from('users').update({ role: editing.role }).eq('id', editing.id);
      if (error) throw error;
      // Also update auth user_metadata so is_admin() works
      if (editing.role === 'admin') {
        await supabase.auth.updateUser({ data: { role: 'admin' } });
      }
      toast.success('User role updated');
      setDialogOpen(false);
      const { data } = await supabase.from('users').select('*').order('created_at', { ascending: false });
      setUsers(data as User[] || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to update role');
    } finally {
      setSaving(false);
    }
  };

  if (authLoading || !authorized) {
    return <div className="flex min-h-[60vh] items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" /></div>;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Admin', href: '/admin' }, { label: 'Users' }]} className="mb-4" />
      <PageHeader title="Users" description="Manage all platform users and their roles. Role management is done only here after the initial admin is created." />

      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or email…" className="pl-10" />
        </div>
        <Select value={roleFilter} onValueChange={setRoleFilter}>
          <SelectTrigger className="sm:w-40"><SelectValue placeholder="Filter role" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Roles</SelectItem>
            {ROLES.map(r => <SelectItem key={r} value={r} className="capitalize">{r}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {loading ? (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">{[...Array(3)].map((_, i) => <div key={i} className="h-32 animate-pulse rounded-2xl bg-muted" />)}</div>
      ) : filtered.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((u, i) => (
            <motion.div key={u.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:shadow-md">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
                  {(u.full_name || u.email).charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-semibold text-foreground">{u.full_name || 'Unnamed'}</h3>
                  <p className="truncate text-sm text-muted-foreground">{u.email}</p>
                </div>
                <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${roleColors[u.role] || 'bg-muted text-muted-foreground'}`}>
                  {u.role}
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
                <span>Joined {formatDisplayDate(u.member_since || u.created_at)}</span>
                <Button size="sm" variant="outline" onClick={() => { setEditing(u); setDialogOpen(true); }}>
                  <Pencil className="mr-1 h-3 w-3" />Edit Role
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <EmptyState icon={Users} title="No users found" description="Users will appear here once they sign up." />
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader><DialogTitle>Manage User Role</DialogTitle><DialogDescription>Change the role for {editing?.email}</DialogDescription></DialogHeader>
          <div className="py-2">
            <Label>User</Label>
            <p className="mt-1 rounded-lg bg-muted px-3 py-2 text-sm font-medium text-foreground">{editing?.full_name || editing?.email}</p>
            <div className="mt-4">
              <Label>Role</Label>
              <Select value={editing?.role} onValueChange={(v) => setEditing(e => e ? { ...e, role: v as UserRole } : e)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{ROLES.map(r => <SelectItem key={r} value={r} className="capitalize">{r}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button><Button onClick={handleRoleUpdate} disabled={saving} className="bg-gradient-brand">{saving ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Update Role'}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
