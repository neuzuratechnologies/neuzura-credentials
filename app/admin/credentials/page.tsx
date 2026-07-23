'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Award, Pencil, Ban, CheckCircle2, Search, ExternalLink, Download, Loader2, Hash } from 'lucide-react';
import { useRequireAdmin } from '@/features/auth/hooks/use-require-auth';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { PageHeader } from '@/components/shared/page-header';
import { EmptyState } from '@/components/shared/empty-state';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription
} from '@/components/ui/dialog';
import { StatusBadge } from '@/components/shared/verified-badge';
import { getBrowserClient } from '@/lib/supabase/client';
import { generateCertificatePdf } from '@/lib/pdf';
import { formatDisplayDate } from '@/lib/utils';
import { toast } from 'sonner';
import type { Credential, User, Program, Registration, Template, CredentialStatus } from '@/lib/types';

export default function AdminCredentialsPage() {
  const { authorized, loading: authLoading } = useRequireAdmin();
  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Credential | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    user_id: '', program_id: '', registration_id: '', template_id: '',
    title: '', credential_type: 'certificate', status: 'draft' as CredentialStatus,
    issue_date: new Date().toISOString().split('T')[0],
  });
  const [availableRegistrations, setAvailableRegistrations] = useState<Registration[]>([]);

  useEffect(() => {
    if (!authorized) return;
    (async () => {
      await loadAll();
      setLoading(false);
    })();
  }, [authorized]);

  const loadAll = async () => {
    const supabase = getBrowserClient();
    const [{ data: creds }, { data: us }, { data: progs }, { data: temps }] = await Promise.all([
      supabase.from('credentials').select(`*, user:users (*), program:programs (*, program_type:program_types (*)), registration:registrations (*), template:templates (*)`).order('created_at', { ascending: false }),
      supabase.from('users').select('*').order('full_name'),
      supabase.from('programs').select('*').order('name'),
      supabase.from('templates').select('*').eq('category', 'certificate').order('name'),
    ]);
    setCredentials(creds as unknown as Credential[] || []);
    setUsers(us as User[] || []);
    setPrograms(progs as Program[] || []);
    setTemplates(temps as Template[] || []);
  };

  useEffect(() => {
    if (!form.user_id) { setAvailableRegistrations([]); return; }
    (async () => {
      const supabase = getBrowserClient();
      const { data } = await supabase
        .from('registrations')
        .select(`*, program:programs (name)`)
        .eq('user_id', form.user_id)
        .order('created_at', { ascending: false });
      setAvailableRegistrations(data as unknown as Registration[] || []);
    })();
  }, [form.user_id]);

  const filtered = credentials.filter(c => {
    if (search) {
      const q = search.toLowerCase();
      if (!c.title.toLowerCase().includes(q) && !c.public_id.toLowerCase().includes(q) && !(c.user as { email?: string })?.email?.toLowerCase().includes(q)) return false;
    }
    if (statusFilter !== 'all' && c.status !== statusFilter) return false;
    return true;
  });

  const openCreate = () => {
    setEditing(null);
    setForm({ user_id: '', program_id: '', registration_id: '', template_id: '', title: '', credential_type: 'certificate', status: 'draft', issue_date: new Date().toISOString().split('T')[0] });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!form.user_id || !form.registration_id || !form.title) {
      toast.error('User, registration, and title are required');
      return;
    }
    setSaving(true);
    try {
      const supabase = getBrowserClient();
      const verificationUrl = "https://verify.neuzura.com/credential/";

      if (editing) {
        const { error } = await supabase.from('credentials').update({
          title: form.title, status: form.status, issue_date: form.issue_date,
          template_id: form.template_id || null,
        }).eq('id', editing.id);
        if (error) throw error;
        toast.success('Credential updated');
      } else {
        // Get program_id from the selected registration
        const reg = availableRegistrations.find(r => r.id === form.registration_id);
        const programId = reg?.program_id || form.program_id;
        // public_id is auto-generated by the DB default
        const { data, error } = await supabase.from('credentials').insert({
          user_id: form.user_id,
          program_id: programId,
          registration_id: form.registration_id,
          template_id: form.template_id || null,
          title: form.title,
          credential_type: form.credential_type,
          status: form.status,
          issue_date: form.issue_date,
          verification_url: verificationUrl, // will be updated with public_id after insert
        }).select().single();
        if (error) throw error;
        // Update verification_url with the actual public_id
        if (data) {
          const fullUrl = `${verificationUrl}${data.public_id}`;
          await supabase.from('credentials').update({ verification_url: fullUrl }).eq('id', data.id);
        }
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          await supabase.from('activity_logs').insert({
            user_id: user.id, action: 'credential_generated', entity_type: 'credential',
          });
        }
        toast.success('Credential created');
      }
      setDialogOpen(false);
      await loadAll();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save credential');
    } finally {
      setSaving(false);
    }
  };

  const handleRevoke = async (cred: Credential) => {
    try {
      const supabase = getBrowserClient();
      const { error } = await supabase.from('credentials').update({ status: 'revoked' }).eq('id', cred.id);
      if (error) throw error;
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.from('activity_logs').insert({
          user_id: user.id, action: 'credential_revoked', entity_type: 'credential', entity_id: cred.id,
        });
      }
      toast.success('Credential revoked');
      await loadAll();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to revoke');
    }
  };

  const handleDownload = async (cred: Credential) => {
    try {
      const blob = await generateCertificatePdf({
        title: cred.title,
        recipientName: cred.user?.full_name || (cred.user as { email?: string })?.email || '—',
        programName: cred.program?.name || '—',
        programType: cred.program?.program_type?.name || cred.credential_type,
        issueDate: cred.issue_date,
        credentialId: cred.public_id,
        issuedBy: 'Neuzura Technologies',
        verificationUrl:
          cred.verification_url ||
          `${process.env.NEXT_PUBLIC_VERIFY_URL}/credential/${cred.public_id}`,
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

  if (authLoading || !authorized) {
    return <div className="flex min-h-[60vh] items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" /></div>;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Admin', href: '/admin' }, { label: 'Credentials' }]} className="mb-4" />
      <PageHeader
        title="Credentials Management"
        description="Generate, issue, and manage verifiable credentials."
        action={<Button onClick={openCreate} className="bg-gradient-brand"><Plus className="mr-2 h-4 w-4" /> New Credential</Button>}
      />

      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by title, ID, or email…" className="pl-10" />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="sm:w-44"><SelectValue placeholder="Filter status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="generated">Generated</SelectItem>
            <SelectItem value="issued">Issued</SelectItem>
            <SelectItem value="downloaded">Downloaded</SelectItem>
            <SelectItem value="verified">Verified</SelectItem>
            <SelectItem value="revoked">Revoked</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {loading ? (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(3)].map((_, i) => <div key={i} className="h-48 animate-pulse rounded-2xl bg-muted" />)}
        </div>
      ) : filtered.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cred, i) => (
            <motion.div key={cred.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:shadow-md">
              <div className="h-2 bg-gradient-brand" />
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-foreground">{cred.title}</h3>
                  <StatusBadge status={cred.status} />
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{cred.user?.full_name || (cred.user as { email?: string })?.email || '—'}</p>
                <p className="mt-1 text-xs text-muted-foreground">{cred.program?.name || '—'}</p>
                <div className="mt-3 flex items-center gap-2 text-xs">
                  <Hash className="h-3.5 w-3.5 text-primary" />
                  <code className="rounded bg-muted px-1.5 py-0.5 font-medium text-foreground">{cred.public_id}</code>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">Issued: {formatDisplayDate(cred.issue_date)}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button size="sm" variant="outline" onClick={() => handleDownload(cred)}><Download className="mr-1 h-3.5 w-3.5" />PDF</Button>
                  <Button size="sm" variant="outline" onClick={() => window.open(`/credential/${cred.public_id}`, '_blank')}><ExternalLink className="mr-1 h-3.5 w-3.5" />View</Button>
                  {cred.status !== 'revoked' ? (
                    <Button size="sm" variant="ghost" className="text-destructive" onClick={() => handleRevoke(cred)}><Ban className="mr-1 h-3.5 w-3.5" />Revoke</Button>
                  ) : (
                    <Button size="sm" variant="ghost" className="text-success" onClick={async () => {
                      const supabase = getBrowserClient();
                      await supabase.from('credentials').update({ status: 'issued' }).eq('id', cred.id);
                      toast.success('Credential reinstated');
                      await loadAll();
                    }}><CheckCircle2 className="mr-1 h-3.5 w-3.5" />Reinstate</Button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <EmptyState icon={Award} title="No credentials yet" description="Generate your first credential by selecting a participant and their registration." action={<Button onClick={openCreate} className="bg-gradient-brand"><Plus className="mr-2 h-4 w-4" /> New Credential</Button>} />
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{editing ? 'Edit Credential' : 'Create Credential'}</DialogTitle>
            <DialogDescription>{editing ? 'Update credential details.' : 'Generate a new verifiable credential. A secure random ID will be auto-generated.'}</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 gap-4 py-2">
            <div>
              <Label>Participant *</Label>
              <Select value={form.user_id} onValueChange={(v) => setForm(f => ({ ...f, user_id: v, registration_id: '' }))} disabled={!!editing}>
                <SelectTrigger><SelectValue placeholder="Select participant" /></SelectTrigger>
                <SelectContent>{users.map(u => <SelectItem key={u.id} value={u.id}>{u.full_name || u.email}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <Label>Registration *</Label>
              <Select value={form.registration_id} onValueChange={(v) => setForm(f => ({ ...f, registration_id: v }))} disabled={!!editing || !form.user_id}>
                <SelectTrigger><SelectValue placeholder={form.user_id ? 'Select registration' : 'Select participant first'} /></SelectTrigger>
                <SelectContent>
                  {availableRegistrations.map(r => <SelectItem key={r.id} value={r.id}>{r.program?.name || '—'} ({formatDisplayDate(r.registration_date)})</SelectItem>)}
                </SelectContent>
              </Select>
              <p className="mt-1 text-xs text-muted-foreground">A credential must always reference a registration.</p>
            </div>
            <div>
              <Label>Credential Title *</Label>
              <Input value={form.title} onChange={(e) => setForm(f => ({ ...f, title: e.target.value }))} placeholder="e.g. Certificate of Completion" />
            </div>
            <div>
              <Label>Template</Label>
              <Select value={form.template_id} onValueChange={(v) => setForm(f => ({ ...f, template_id: v }))}>
                <SelectTrigger><SelectValue placeholder="Select template" /></SelectTrigger>
                <SelectContent>
                  {templates.map(t => <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>)}
                  <SelectItem value="none">None</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Status</Label>
              <Select value={form.status} onValueChange={(v) => setForm(f => ({ ...f, status: v as CredentialStatus }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="generated">Generated</SelectItem>
                  <SelectItem value="issued">Issued</SelectItem>
                  <SelectItem value="downloaded">Downloaded</SelectItem>
                  <SelectItem value="verified">Verified</SelectItem>
                  <SelectItem value="revoked">Revoked</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Issue Date</Label>
              <Input type="date" value={form.issue_date} onChange={(e) => setForm(f => ({ ...f, issue_date: e.target.value }))} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} disabled={saving} className="bg-gradient-brand">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : editing ? 'Save Changes' : 'Create Credential'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
