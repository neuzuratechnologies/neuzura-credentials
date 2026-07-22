'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users, Award, FileCheck2, ShieldCheck, TrendingUp, Calendar,
  Download, Eye, Activity, BookOpen, ArrowRight, Clock
} from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip,
  BarChart, Bar, PieChart, Pie, Cell, CartesianGrid
} from 'recharts';
import { useRequireAdmin } from '@/features/auth/hooks/use-require-auth';
import { StatCard } from '@/components/shared/stat-card';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { PageHeader } from '@/components/shared/page-header';
import { EmptyState } from '@/components/shared/empty-state';
import { formatRelativeTime, isToday } from '@/lib/utils';
import type { ActivityLog, Program, Registration } from '@/lib/types';

interface AdminStats {
  totalPrograms: number;
  totalUsers: number;
  credentialsIssued: number;
  credentialsVerified: number;
  activePrograms: number;
  todayRegistrations: number;
  todayCredentials: number;
  todayDownloads: number;
  todayVerifications: number;
}

export default function AdminDashboardPage() {
  const { authorized, loading: authLoading } = useRequireAdmin();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [recentPrograms, setRecentPrograms] = useState<Program[]>([]);
  const [recentRegistrations, setRecentRegistrations] = useState<Registration[]>([]);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [chartData, setChartData] = useState<{ name: string; credentials: number; verifications: number }[]>([]);

  useEffect(() => {
    if (!authorized) return;
    (async () => {
      try {
        const supabase = (await import('@/lib/supabase/client')).getBrowserClient();

        const [{ count: totalPrograms }, { count: totalUsers }, { count: credentialsIssued },
          { count: credentialsVerified }, { count: activePrograms }] = await Promise.all([
          supabase.from('programs').select('*', { count: 'exact', head: true }),
          supabase.from('users').select('*', { count: 'exact', head: true }),
          supabase.from('credentials').select('*', { count: 'exact', head: true }).neq('status', 'draft'),
          supabase.from('credentials').select('*', { count: 'exact', head: true }).eq('status', 'verified'),
          supabase.from('programs').select('*', { count: 'exact', head: true }).eq('status', 'registration_open'),
        ]);

        // Today counts
        const today = new Date().toISOString().split('T')[0];
        const [{ count: todayRegistrations }, { count: todayCredentials }, { count: todayDownloads },
          { count: todayVerifications }] = await Promise.all([
          supabase.from('registrations').select('*', { count: 'exact', head: true }).gte('created_at', today),
          supabase.from('credentials').select('*', { count: 'exact', head: true }).gte('created_at', today),
          supabase.from('activity_logs').select('*', { count: 'exact', head: true }).eq('action', 'credential_downloaded').gte('created_at', today),
          supabase.from('verification_logs').select('*', { count: 'exact', head: true }).gte('verified_at', today),
        ]);

        setStats({
          totalPrograms: totalPrograms || 0,
          totalUsers: totalUsers || 0,
          credentialsIssued: credentialsIssued || 0,
          credentialsVerified: credentialsVerified || 0,
          activePrograms: activePrograms || 0,
          todayRegistrations: todayRegistrations || 0,
          todayCredentials: todayCredentials || 0,
          todayDownloads: todayDownloads || 0,
          todayVerifications: todayVerifications || 0,
        });

        // Recent programs
        const { data: programs } = await supabase
          .from('programs')
          .select(`*, program_type:program_types (*)`)
          .order('created_at', { ascending: false })
          .limit(5);
        setRecentPrograms(programs as unknown as Program[] || []);

        // Recent registrations
        const { data: regs } = await supabase
          .from('registrations')
          .select(`*, user:users (full_name, email), program:programs (name)`)
          .order('created_at', { ascending: false })
          .limit(5);
        setRecentRegistrations(regs as unknown as Registration[] || []);

        // Activity logs
        const { data: logs } = await supabase
          .from('activity_logs')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(8);
        setActivityLogs(logs as ActivityLog[] || []);

        // Chart data — last 7 days
        const days: { name: string; credentials: number; verifications: number }[] = [];
        for (let i = 6; i >= 0; i--) {
          const d = new Date();
          d.setDate(d.getDate() - i);
          const dateStr = d.toISOString().split('T')[0];
          const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
          const [{ count: creds }, { count: verifs }] = await Promise.all([
            supabase.from('credentials').select('*', { count: 'exact', head: true }).gte('created_at', dateStr).lt('created_at', new Date(d.getTime() + 86400000).toISOString().split('T')[0]),
            supabase.from('verification_logs').select('*', { count: 'exact', head: true }).gte('verified_at', dateStr).lt('verified_at', new Date(d.getTime() + 86400000).toISOString().split('T')[0]),
          ]);
          days.push({ name: dayName, credentials: creds || 0, verifications: verifs || 0 });
        }
        setChartData(days);
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    })();
  }, [authorized]);

  if (authLoading || !authorized) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  if (loading || !stats) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => <div key={i} className="h-32 animate-pulse rounded-2xl bg-muted" />)}
        </div>
      </div>
    );
  }

  const programTypeData = [
    { name: 'Workshop', value: 35 },
    { name: 'Webinar', value: 25 },
    { name: 'Internship', value: 15 },
    { name: 'Training', value: 25 },
  ];
  const PIE_COLORS = ['#6366f1', '#3b82f6', '#10b981', '#f59e0b'];

  const activityIcons: Record<string, typeof Activity> = {
    program_created: BookOpen,
    registration_created: Users,
    credential_generated: Award,
    credential_downloaded: Download,
    credential_verified: ShieldCheck,
    credential_revoked: Activity,
    user_login: Users,
    admin_login: ShieldCheck,
    template_updated: FileCheck2,
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Admin', href: '/admin' }, { label: 'Dashboard' }]} className="mb-4" />
      <PageHeader
        title="Admin Dashboard"
        description="Operational analytics and platform overview."
      />

      {/* KPI Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Total Programs" value={stats.totalPrograms} icon={BookOpen} accent="primary" delay={0.05} />
        <StatCard label="Total Users" value={stats.totalUsers} icon={Users} accent="accent" delay={0.1} />
        <StatCard label="Credentials Issued" value={stats.credentialsIssued} icon={Award} accent="success" delay={0.15} />
        <StatCard label="Credentials Verified" value={stats.credentialsVerified} icon={ShieldCheck} accent="primary" delay={0.2} />
        <StatCard label="Active Programs" value={stats.activePrograms} icon={TrendingUp} accent="warning" delay={0.25} />
        <StatCard label="Verification Requests" value={stats.credentialsVerified} icon={FileCheck2} accent="accent" delay={0.3} />
      </div>

      {/* Today's Operational Analytics */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-sm"
      >
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-primary" />
          <h2 className="font-display text-lg font-semibold text-foreground">Today&apos;s Activity</h2>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: "Today's Registrations", value: stats.todayRegistrations, icon: Users, color: 'text-accent' },
            { label: "Today's Credentials Issued", value: stats.todayCredentials, icon: Award, color: 'text-success' },
            { label: "Today's Downloads", value: stats.todayDownloads, icon: Download, color: 'text-warning' },
            { label: "Today's Verifications", value: stats.todayVerifications, icon: ShieldCheck, color: 'text-primary' },
          ].map((item) => (
            <div key={item.label} className="rounded-xl bg-muted/30 p-4">
              <item.icon className={`h-5 w-5 ${item.color}`} />
              <p className="mt-2 font-display text-2xl font-bold text-foreground">{item.value}</p>
              <p className="text-xs text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Charts */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="rounded-2xl border border-border bg-card p-6 shadow-sm lg:col-span-2"
        >
          <h3 className="font-display text-lg font-semibold text-foreground">Credentials & Verifications (7 days)</h3>
          <ResponsiveContainer width="100%" height={280} className="mt-4">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorCreds" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorVerifs" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '0.75rem',
                  fontSize: '0.875rem',
                }}
              />
              <Area type="monotone" dataKey="credentials" stroke="#6366f1" strokeWidth={2} fill="url(#colorCreds)" name="Credentials" />
              <Area type="monotone" dataKey="verifications" stroke="#3b82f6" strokeWidth={2} fill="url(#colorVerifs)" name="Verifications" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-2xl border border-border bg-card p-6 shadow-sm"
        >
          <h3 className="font-display text-lg font-semibold text-foreground">Program Types</h3>
          <ResponsiveContainer width="100%" height={280} className="mt-4">
            <PieChart>
              <Pie data={programTypeData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value">
                {programTypeData.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '0.75rem',
                  fontSize: '0.875rem',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Recent Programs + Recent Activity */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h3 className="font-display text-lg font-semibold text-foreground">Recent Programs</h3>
          <div className="mt-4 space-y-3">
            {recentPrograms.length > 0 ? (
              recentPrograms.map((p) => (
                <div key={p.id} className="flex items-center justify-between rounded-xl border border-border p-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.program_type?.name || '—'} · {p.mode}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                    {p.status.replace(/_/g, ' ')}
                  </span>
                </div>
              ))
            ) : (
              <p className="py-6 text-center text-sm text-muted-foreground">No programs yet</p>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h3 className="font-display text-lg font-semibold text-foreground">Recent Activity</h3>
          <div className="mt-4 space-y-3">
            {activityLogs.length > 0 ? (
              activityLogs.map((log) => {
                const Icon = activityIcons[log.action] || Activity;
                return (
                  <div key={log.id} className="flex items-center gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-foreground">{log.action.replace(/_/g, ' ')}</p>
                      <p className="text-xs text-muted-foreground">{formatRelativeTime(log.created_at)}</p>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="py-6 text-center text-sm text-muted-foreground">No recent activity</p>
            )}
          </div>
        </div>
      </div>

      {/* Recent Registrations */}
      <div className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-sm">
        <h3 className="font-display text-lg font-semibold text-foreground">Recent Registrations</h3>
        <div className="mt-4 space-y-3">
          {recentRegistrations.length > 0 ? (
            recentRegistrations.map((r) => (
              <div key={r.id} className="flex items-center justify-between rounded-xl border border-border p-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    {r.user?.full_name || r.user?.email || '—'}
                  </p>
                  <p className="text-xs text-muted-foreground">{r.program?.name || '—'}</p>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground">{formatRelativeTime(r.created_at)}</span>
              </div>
            ))
          ) : (
            <p className="py-6 text-center text-sm text-muted-foreground">No registrations yet</p>
          )}
        </div>
      </div>
    </div>
  );
}
