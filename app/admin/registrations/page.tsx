'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Calendar, CheckCircle2, XCircle, Clock, Search } from 'lucide-react';
import { useRequireAdmin } from '@/features/auth/hooks/use-require-auth';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { PageHeader } from '@/components/shared/page-header';
import { EmptyState } from '@/components/shared/empty-state';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getBrowserClient } from '@/lib/supabase/client';
import { formatDisplayDate, formatRelativeTime } from '@/lib/utils';
import type { Registration } from '@/lib/types';

export default function AdminRegistrationsPage() {
  const { authorized, loading: authLoading } = useRequireAdmin();
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    if (!authorized) return;
    (async () => {
      const supabase = getBrowserClient();
      const { data } = await supabase
        .from('registrations')
        .select(`*, user:users (full_name, email, college), program:programs (name, program_type:program_types (name))`)
        .order('created_at', { ascending: false });
      setRegistrations(data as unknown as Registration[] || []);
      setLoading(false);
    })();
  }, [authorized]);

  const filtered = registrations.filter(r => {
    if (search) {
      const q = search.toLowerCase();
      const name = r.user?.full_name || '';
      const email = (r.user as { email?: string })?.email || '';
      if (!name.toLowerCase().includes(q) && !email.toLowerCase().includes(q)) return false;
    }
    if (statusFilter !== 'all' && r.registration_status !== statusFilter) return false;
    return true;
  });

  if (authLoading || !authorized) {
    return <div className="flex min-h-[60vh] items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" /></div>;
  }

  const statusIcon: Record<string, typeof CheckCircle2> = {
    registered: Clock,
    confirmed: CheckCircle2,
    attended: CheckCircle2,
    cancelled: XCircle,
    no_show: XCircle,
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Admin', href: '/admin' }, { label: 'Registrations' }]} className="mb-4" />
      <PageHeader title="Registrations" description="View and manage program registrations." />

      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or email…" className="pl-10" />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="sm:w-48"><SelectValue placeholder="Filter by status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="registered">Registered</SelectItem>
            <SelectItem value="confirmed">Confirmed</SelectItem>
            <SelectItem value="attended">Attended</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
            <SelectItem value="no_show">No Show</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {loading ? (
        <div className="mt-6 space-y-3">
          {[...Array(4)].map((_, i) => <div key={i} className="h-20 animate-pulse rounded-xl bg-muted" />)}
        </div>
      ) : filtered.length > 0 ? (
        <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-border bg-muted/30">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Participant</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Program</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Date</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Status</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Attendance</th>
                  <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((r) => {
                  const Icon = statusIcon[r.registration_status] || Clock;
                  return (
                    <tr key={r.id} className="transition-colors hover:bg-muted/20">
                      <td className="px-4 py-3">
                        <p className="font-medium text-foreground">{r.user?.full_name || '—'}</p>
                        <p className="text-xs text-muted-foreground">{(r.user as { email?: string })?.email}</p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-foreground">{r.program?.name || '—'}</p>
                        <p className="text-xs text-muted-foreground">{r.program?.program_type?.name}</p>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">{formatDisplayDate(r.registration_date)}</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-medium capitalize text-foreground">
                          <Icon className="h-3 w-3" />
                          {r.registration_status.replace(/_/g, ' ')}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-medium capitalize text-foreground">
                          {r.attendance_status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() =>
                            window.location.href = `/admin/credentials/new?registration=${r.id}`
                          }
                          className="rounded-lg bg-primary px-3 py-2 text-xs font-medium text-white transition hover:opacity-90"
                        >
                          Create Credential
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState icon={Users} title="No registrations found" description="Registrations will appear here once users register for programs." />
      )}
    </div>
  );
}
