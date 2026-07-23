'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Award, BookOpen, Clock, Download, TrendingUp, ArrowRight, Sparkles, Calendar } from 'lucide-react';
import { useAuth } from '@/features/auth/components/auth-provider';
import { useRequireAuth } from '@/features/auth/hooks/use-require-auth';
import { StatCard } from '@/components/shared/stat-card';
import { CredentialCard } from '@/components/shared/credential-card';
import { EmptyState } from '@/components/shared/empty-state';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/shared/verified-badge';
import { generateCertificatePdf } from '@/lib/pdf';
import { formatDisplayDate, formatRelativeTime } from '@/lib/utils';
import { toast } from 'sonner';
import type { Credential, Registration } from '@/lib/types';

export default function ParticipantDashboardPage() {
  const { authorized, loading: authLoading } = useRequireAuth();
  const { user } = useAuth();
  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authorized || !user) return;
    (async () => {
      try {
        const supabase = (await import('@/lib/supabase/client')).getBrowserClient();
        const { data: creds } = await supabase
          .from('credentials')
          .select(`*, program:programs (*, program_type:program_types (*))`)
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });
        setCredentials(creds as unknown as Credential[] || []);

        const { data: regs } = await supabase
          .from('registrations')
          .select(`*, program:programs (*, program_type:program_types (*))`)
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });
        setRegistrations(regs as unknown as Registration[] || []);
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    })();
  }, [authorized, user]);

  if (authLoading || !authorized) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  const totalCreds = credentials.length;
  const completedPrograms = registrations.filter(r => r.registration_status === 'attended' || r.program?.status === 'completed').length;
  const totalDownloads = credentials.reduce((sum, c) => sum + c.download_count, 0);
  const learningHours = registrations.length * 3; // estimate
  const latestCred = credentials[0];
  const recentActivity = [
    ...credentials.map(c => ({ type: 'credential', title: `Credential "${c.title}" issued`, date: c.created_at })),
    ...registrations.map(r => ({ type: 'registration', title: `Registered for ${r.program?.name || 'a program'}`, date: r.created_at })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);

  const handleDownload = async (cred: Credential) => {
    try {
      const blob = await generateCertificatePdf({
        title: cred.title,
        recipientName: user?.full_name || user?.email || '—',
        programName: cred.program?.name || '—',
        programType: cred.program?.program_type?.name || cred.credential_type,
        issueDate: cred.issue_date,
        credentialId: cred.public_id,
        issuedBy: 'Neuzura Technologies',
        verificationUrl: cred.verification_url || `https://verify.neuzura.com/credential/${cred.public_id}`,
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${cred.public_id}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success('Certificate downloaded');
    } catch {
      toast.error('Failed to generate certificate');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="font-display text-3xl font-bold tracking-tight text-foreground">
          Welcome back, {user?.full_name?.split(' ')[0] || user?.email?.split('@')[0]}
        </h1>
        <p className="mt-1.5 text-muted-foreground">Here&apos;s an overview of your credential portfolio.</p>
      </motion.div>

      {/* Profile Card + Stats */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-1"
        >
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <div className="h-20 bg-gradient-brand" />
            <div className="px-6 pb-6">
              <div className="-mt-10 mb-4 flex justify-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-card bg-primary/10 text-2xl font-bold text-primary">
                  {(user?.full_name || user?.email || '?').charAt(0).toUpperCase()}
                </div>
              </div>
              <div className="text-center">
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {user?.full_name || 'Your Name'}
                </h3>
                <p className="text-sm text-muted-foreground">{user?.email}</p>
                <div className="mt-3 flex items-center justify-center gap-2">
                  <StatusBadge status={user?.role || 'participant'} />
                </div>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-border pt-4 text-center">
                <div>
                  <p className="text-xs text-muted-foreground">Member Since</p>
                  <p className="mt-0.5 text-sm font-medium text-foreground">
                    {formatDisplayDate(user?.member_since)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Credentials</p>
                  <p className="mt-0.5 text-sm font-medium text-foreground">{totalCreds}</p>
                </div>
              </div>
              <Button asChild variant="outline" size="sm" className="mt-4 w-full">
                <Link href="/dashboard/profile">View Profile</Link>
              </Button>
            </div>
          </div>
        </motion.div>

        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <StatCard label="Credentials Earned" value={totalCreds} icon={Award} accent="primary" delay={0.05} />
            <StatCard label="Programs Completed" value={completedPrograms} icon={BookOpen} accent="success" delay={0.1} />
            <StatCard label="Learning Hours" value={learningHours} icon={Clock} accent="accent" delay={0.15} />
            <StatCard label="Certificates Downloaded" value={totalDownloads} icon={Download} accent="warning" delay={0.2} />
          </div>
        </div>
      </div>

      {/* Latest Credential + Recent Activity */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-foreground">Latest Credential</h2>
            <Button asChild variant="ghost" size="sm">
              <Link href="/dashboard/credentials">
                View All
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
          </div>
          {loading ? (
            <div className="h-48 animate-pulse rounded-2xl bg-muted" />
          ) : latestCred ? (
            <CredentialCard
              credential={latestCred}
              onView={() => window.open(`/credential/${latestCred.public_id}`, '_blank')}
              onDownload={() => handleDownload(latestCred)}
              onVerify={() => window.open(`/credential/${latestCred.public_id}`, '_blank')}
                onShare={() => {
                  navigator.clipboard?.writeText(
                    latestCred.verification_url ||
                    `https://verify.neuzura.com/credential/${latestCred.public_id}`
                  );
                  toast.success("Link copied");
                }}
            />
          ) : (
            <EmptyState
              icon={Award}
              title="No credentials yet"
              description="Your earned credentials will appear here once issued."
            />
          )}
        </div>

        <div>
          <h2 className="mb-4 font-display text-xl font-semibold text-foreground">Recent Activity</h2>
          <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
            {recentActivity.length > 0 ? (
              <div className="space-y-3">
                {recentActivity.map((act, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      {act.type === 'credential' ? <Award className="h-4 w-4" /> : <Calendar className="h-4 w-4" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-foreground">{act.title}</p>
                      <p className="text-xs text-muted-foreground">{formatRelativeTime(act.date)}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="py-8 text-center text-sm text-muted-foreground">No recent activity</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
