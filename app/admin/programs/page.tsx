'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, BookOpen, Pencil, Trash2, Calendar, MapPin, Users, Loader2 } from 'lucide-react';
import { useRequireAdmin } from '@/features/auth/hooks/use-require-auth';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { PageHeader } from '@/components/shared/page-header';
import { EmptyState } from '@/components/shared/empty-state';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription
} from '@/components/ui/dialog';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle
} from '@/components/ui/alert-dialog';
import { getBrowserClient } from '@/lib/supabase/client';
import { formatDisplayDate } from '@/lib/utils';
import { toast } from 'sonner';
import type { Program, ProgramType, Template, ProgramMode, ProgramStatus } from '@/lib/types';

const emptyForm = {
  name: '', program_type_id: '', description: '', mode: 'online' as ProgramMode,
  meeting_link: '', venue: '', start_date: '', end_date: '', duration: '',
  template_id: '', banner_url: '', status: 'registration_open' as ProgramStatus,
};

export default function AdminProgramsPage() {
  const { authorized, loading: authLoading } = useRequireAdmin();
  const [programs, setPrograms] = useState<Program[]>([]);
  const [programTypes, setProgramTypes] = useState<ProgramType[]>([]);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Program | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (!authorized) return;
    (async () => {
      await loadPrograms();
      await loadMeta();
      setLoading(false);
    })();
  }, [authorized]);

  const loadPrograms = async () => {
    const supabase = getBrowserClient();
    const { data } = await supabase
      .from('programs')
      .select(`*, program_type:program_types (*), template:templates (*)`)
      .order('created_at', { ascending: false });
    setPrograms(data as unknown as Program[] || []);
  };

  const loadMeta = async () => {
    const supabase = getBrowserClient();
    const [{ data: types }, { data: temps }] = await Promise.all([
      supabase.from('program_types').select('*').order('name'),
      supabase.from('templates').select('*').eq('category', 'certificate').order('name'),
    ]);
    setProgramTypes(types as ProgramType[] || []);
    setTemplates(temps as Template[] || []);
  };

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setDialogOpen(true);
  };

  const openEdit = (p: Program) => {
    setEditing(p);
    setForm({
      name: p.name, program_type_id: p.program_type_id || '', description: p.description || '',
      mode: p.mode, meeting_link: p.meeting_link || '', venue: p.venue || '',
      start_date: p.start_date || '', end_date: p.end_date || '', duration: p.duration || '',
      template_id: p.template_id || '', banner_url: p.banner_url || '', status: p.status,
    });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!form.name) { toast.error('Program name is required'); return; }
    setSaving(true);
    try {
      const supabase = getBrowserClient();
      const payload = {
        ...form,
        start_date: form.start_date || null,
        end_date: form.end_date || null,
        program_type_id: form.program_type_id || null,
        template_id: form.template_id || null,
      };
      if (editing) {
        const { error } = await supabase.from('programs').update(payload).eq('id', editing.id);
        if (error) throw error;
        toast.success('Program updated');
      } else {
        const { error } = await supabase.from('programs').insert(payload);
        if (error) throw error;
        toast.success('Program created');
        // Log activity
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          await supabase.from('activity_logs').insert({
            user_id: user.id, action: 'program_created', entity_type: 'program',
          });
        }
      }
      setDialogOpen(false);
      await loadPrograms();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save program');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      const supabase = getBrowserClient();
      const { error } = await supabase.from('programs').delete().eq('id', deleteId);
      if (error) throw error;
      toast.success('Program deleted');
      setDeleteId(null);
      await loadPrograms();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete');
    }
  };

  if (authLoading || !authorized) {
    return <div className="flex min-h-[60vh] items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" /></div>;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Admin', href: '/admin' }, { label: 'Programs' }]} className="mb-4" />
      <PageHeader
        title="Program Management"
        description="Create and manage programs, workshops, and events."
        action={<Button onClick={openCreate} className="bg-gradient-brand"><Plus className="mr-2 h-4 w-4" /> New Program</Button>}
      />

      {loading ? (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(3)].map((_, i) => <div key={i} className="h-48 animate-pulse rounded-2xl bg-muted" />)}
        </div>
      ) : programs.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:shadow-md"
            >
              {p.banner_url && (
                <div className="h-24 w-full bg-gradient-brand">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.banner_url} alt={p.name} className="h-full w-full object-cover" />
                </div>
              )}
              {!p.banner_url && <div className="h-2 bg-gradient-brand" />}
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-foreground">{p.name}</h3>
                  <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-xs font-medium capitalize text-muted-foreground">
                    {p.status.replace(/_/g, ' ')}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{p.program_type?.name || '—'} · {p.mode}</p>
                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.description || 'No description'}</p>
                <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{formatDisplayDate(p.start_date)}</span>
                  {p.venue && <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{p.venue}</span>}
                </div>
                <div className="mt-4 flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => openEdit(p)}><Pencil className="mr-1 h-3.5 w-3.5" />Edit</Button>
                  <Button size="sm" variant="ghost" className="text-destructive" onClick={() => setDeleteId(p.id)}><Trash2 className="mr-1 h-3.5 w-3.5" />Delete</Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <EmptyState icon={BookOpen} title="No programs yet" description="Create your first program to start issuing credentials." action={<Button onClick={openCreate} className="bg-gradient-brand"><Plus className="mr-2 h-4 w-4" /> New Program</Button>} />
      )}

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editing ? 'Edit Program' : 'Create Program'}</DialogTitle>
            <DialogDescription>{editing ? 'Update program details.' : 'Add a new program to the platform.'}</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 gap-4 py-2 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Label>Program Name *</Label>
              <Input value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. AI Bootcamp 2025" />
            </div>
            <div>
              <Label>Program Type</Label>
              <Select
                value={form.program_type_id || "none"}
                onValueChange={(v) =>
                  setForm(f => ({
                    ...f,
                    program_type_id: v === "none" ? "" : v,
                  }))
                }
              >
                <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                <SelectContent>{programTypes.map(pt => <SelectItem key={pt.id} value={pt.id}>{pt.name}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <Label>Mode</Label>
              <Select value={form.mode} onValueChange={(v) => setForm(f => ({ ...f, mode: v as ProgramMode }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="online">Online</SelectItem>
                  <SelectItem value="offline">Offline</SelectItem>
                  <SelectItem value="hybrid">Hybrid</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="sm:col-span-2">
              <Label>Description</Label>
              <Textarea value={form.description} onChange={(e) => setForm(f => ({ ...f, description: e.target.value }))} rows={3} placeholder="Program description…" />
            </div>
            <div>
              <Label>Meeting Link</Label>
              <Input value={form.meeting_link} onChange={(e) => setForm(f => ({ ...f, meeting_link: e.target.value }))} placeholder="https://meet.google.com/…" />
            </div>
            <div>
              <Label>Venue</Label>
              <Input value={form.venue} onChange={(e) => setForm(f => ({ ...f, venue: e.target.value }))} placeholder="Physical venue…" />
            </div>
            <div>
              <Label>Start Date</Label>
              <Input type="date" value={form.start_date} onChange={(e) => setForm(f => ({ ...f, start_date: e.target.value }))} />
            </div>
            <div>
              <Label>End Date</Label>
              <Input type="date" value={form.end_date} onChange={(e) => setForm(f => ({ ...f, end_date: e.target.value }))} />
            </div>
            <div>
              <Label>Duration</Label>
              <Input value={form.duration} onChange={(e) => setForm(f => ({ ...f, duration: e.target.value }))} placeholder="e.g. 4 weeks" />
            </div>
            <div>
              <Label>Certificate Template</Label>
              <Select
                value={form.template_id || "none"}
                onValueChange={(v) =>
                  setForm(f => ({
                    ...f,
                    template_id: v === "none" ? "" : v,
                  }))
                }
              >
                <SelectTrigger><SelectValue placeholder="Select template" /></SelectTrigger>
                <SelectContent>
                  {templates.map(t => <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>)}
                  <SelectItem value="none">None</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Status</Label>
              <Select value={form.status} onValueChange={(v) => setForm(f => ({ ...f, status: v as ProgramStatus }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="registration_open">Registration Open</SelectItem>
                  <SelectItem value="registration_closed">Registration Closed</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="sm:col-span-2">
              <Label>Banner URL</Label>
              <Input value={form.banner_url} onChange={(e) => setForm(f => ({ ...f, banner_url: e.target.value }))} placeholder="https://…" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} disabled={saving} className="bg-gradient-brand">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : editing ? 'Save Changes' : 'Create Program'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!deleteId} onOpenChange={(o) => !o && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this program?</AlertDialogTitle>
            <AlertDialogDescription>This action cannot be undone. All related registrations and credentials may be affected.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
