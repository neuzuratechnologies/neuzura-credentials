'use client';

import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Award, Search, SlidersHorizontal } from 'lucide-react';
import { useAuth } from '@/features/auth/components/auth-provider';
import { useRequireAuth } from '@/features/auth/hooks/use-require-auth';
import { CredentialCard } from '@/components/shared/credential-card';
import { EmptyState } from '@/components/shared/empty-state';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { PageHeader } from '@/components/shared/page-header';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { generateCertificatePdf } from '@/lib/pdf';
import { toast } from 'sonner';
import type { Credential, ProgramType } from '@/lib/types';

type SortOrder = 'newest' | 'oldest';

export default function MyCredentialsPage() {
  const { authorized, loading: authLoading } = useRequireAuth();
  const { user } = useAuth();
  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [programTypes, setProgramTypes] = useState<ProgramType[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeType, setActiveType] = useState<string>('all');
  const [sort, setSort] = useState<SortOrder>('newest');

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

        const { data: types } = await supabase
          .from('program_types')
          .select('*')
          .eq('active', true)
          .order('name');
        setProgramTypes(types as ProgramType[] || []);
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    })();
  }, [authorized, user]);

  const filtered = useMemo(() => {
    let result = credentials;
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(c =>
        c.title.toLowerCase().includes(q) ||
        c.public_id.toLowerCase().includes(q) ||
        c.program?.name?.toLowerCase().includes(q)
      );
    }
    if (activeType !== 'all') {
      result = result.filter(c => c.program?.program_type?.name === activeType);
    }
    if (sort === 'oldest') {
      result = [...result].sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
    }
    return result;
  }, [credentials, search, activeType, sort]);

  if (authLoading || !authorized) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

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
      <Breadcrumbs items={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'My Credentials' }]} className="mb-4" />
      <PageHeader
        title="My Credentials"
        description="All your earned credentials in one place."
      />

      {/* Filters */}
      <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, program, or credential ID…"
            className="pl-10"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <SlidersHorizontal className="h-4 w-4" />
            <span>Filter:</span>
          </div>
          <button
            onClick={() => setActiveType('all')}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              activeType === 'all' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            All
          </button>
          {programTypes.map((pt) => (
            <button
              key={pt.id}
              onClick={() => setActiveType(pt.name)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                activeType === pt.name ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              {pt.name}
            </button>
          ))}

          <div className="ml-auto flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Sort:</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOrder)}
              className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground outline-none focus:border-primary"
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
            </select>
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="mt-6">
        {loading ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-64 animate-pulse rounded-2xl bg-muted" />
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((cred, i) => (
              <CredentialCard
                key={cred.id}
                credential={cred}
                delay={i * 0.05}
                onView={() => window.open(`/credential/${cred.public_id}`, '_blank')}
                onDownload={() => handleDownload(cred)}
                onVerify={() => window.open(`/credential/${cred.public_id}`, '_blank')}
                onShare={() => {
                  navigator.clipboard?.writeText(cred.verification_url || `https://verify.neuzura.com/credential/${cred.public_id}`);
                  toast.success('Link copied');
                }}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Award}
            title="No credentials found"
            description={search || activeType !== 'all'
              ? "No credentials match your filters. Try adjusting your search."
              : "You haven't earned any credentials yet. They'll appear here once issued."}
          />
        )}
      </div>
    </div>
  );
}
