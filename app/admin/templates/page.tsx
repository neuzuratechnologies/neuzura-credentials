'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, FileText, Pencil, Trash2, Loader2 } from 'lucide-react';
import { useRequireAdmin } from '@/features/auth/hooks/use-require-auth';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { PageHeader } from '@/components/shared/page-header';
import { EmptyState } from '@/components/shared/empty-state';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { getBrowserClient } from '@/lib/supabase/client';
import { toast } from 'sonner';
import type { Template, TemplateCategory } from '@/lib/types';

const CATEGORIES: { value: TemplateCategory; label: string }[] = [
  { value: 'certificate', label: 'Certificate' },
  { value: 'badge', label: 'Badge' },
  { value: 'id_card', label: 'ID Card' },
  { value: 'offer_letter', label: 'Offer Letter' },
  { value: 'appreciation_letter', label: 'Appreciation Letter' },
  { value: 'completion_letter', label: 'Completion Letter' },
  { value: 'internship_letter', label: 'Internship Letter' },
];

export default function AdminTemplatesPage() {
  const { authorized, loading: authLoading } = useRequireAdmin();
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Template | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', category: 'certificate' as TemplateCategory, description: '', config: '{}' });

  useEffect(() => {
    if (!authorized) return;
    (async () => {
      const supabase = getBrowserClient();
      const { data } = await supabase.from('templates').select('*').order('created_at', { ascending: false });
      setTemplates(data as Template[] || []);
      setLoading(false);
    })();
  }, [authorized]);

  const openCreate = () => { setEditing(null); setForm({ name: '', category: 'certificate', description: '', config: '{}' }); setDialogOpen(true); };
  const openEdit = (t: Template) => {
    setEditing(t);
    setForm({ name: t.name, category: t.category, description: t.description || '', config: JSON.stringify(t.config, null, 2) });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!form.name) { toast.error('Name is required'); return; }
    let configObj = {};
    try { configObj = JSON.parse(form.config || '{}'); } catch { toast.error('Config must be valid JSON'); return; }
    setSaving(true);
    try {
      const supabase = getBrowserClient();
      const payload = { name: form.name, category: form.category, description: form.description, config: configObj };
      if (editing) {
        const { error } = await supabase.from('templates').update(payload).eq('id', editing.id);
        if (error) throw error;
        toast.success('Template updated');
      } else {
        const { error } = await supabase.from('templates').insert(payload);
        if (error) throw error;
        toast.success('Template created');
      }
      setDialogOpen(false);
      const { data } = await supabase.from('templates').select('*').order('created_at', { ascending: false });
      setTemplates(data as Template[] || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      const supabase = getBrowserClient();
      const { error } = await supabase.from('templates').delete().eq('id', deleteId);
      if (error) throw error;
      toast.success('Template deleted');
      setDeleteId(null);
      const { data } = await supabase.from('templates').select('*').order('created_at', { ascending: false });
      setTemplates(data as Template[] || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete');
    }
  };

  if (authLoading || !authorized) {
    return <div className="flex min-h-[60vh] items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" /></div>;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Admin', href: '/admin' }, { label: 'Templates' }]} className="mb-4" />
      <PageHeader title="Templates" description="Manage document templates for certificates, badges, and letters."
        action={<Button onClick={openCreate} className="bg-gradient-brand"><Plus className="mr-2 h-4 w-4" /> New Template</Button>} />

      {loading ? (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">{[...Array(3)].map((_, i) => <div key={i} className="h-40 animate-pulse rounded-2xl bg-muted" />)}</div>
      ) : templates.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {templates.map((t, i) => (
            <motion.div key={t.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:shadow-md">
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><FileText className="h-5 w-5" /></div>
                <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium capitalize text-muted-foreground">{t.category.replace(/_/g, ' ')}</span>
              </div>
              <h3 className="mt-3 font-semibold text-foreground">{t.name}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{t.description || 'No description'}</p>
              <div className="mt-4 flex gap-2">
                <Button size="sm" variant="outline" onClick={() => openEdit(t)}><Pencil className="mr-1 h-3.5 w-3.5" />Edit</Button>
                <Button size="sm" variant="ghost" className="text-destructive" onClick={() => setDeleteId(t.id)}><Trash2 className="mr-1 h-3.5 w-3.5" />Delete</Button>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <EmptyState icon={FileText} title="No templates yet" description="Create certificate, badge, and letter templates for credential generation." action={<Button onClick={openCreate} className="bg-gradient-brand"><Plus className="mr-2 h-4 w-4" /> New Template</Button>} />
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader><DialogTitle>{editing ? 'Edit Template' : 'Create Template'}</DialogTitle><DialogDescription>{editing ? 'Update template details.' : 'Add a new document template.'}</DialogDescription></DialogHeader>
          <div className="grid grid-cols-1 gap-4 py-2">
            <div><Label>Name *</Label><Input value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. Default Certificate" /></div>
            <div><Label>Category</Label>
              <Select value={form.category} onValueChange={(v) => setForm(f => ({ ...f, category: v as TemplateCategory }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{CATEGORIES.map(c => <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div><Label>Description</Label><Textarea value={form.description} onChange={(e) => setForm(f => ({ ...f, description: e.target.value }))} rows={2} /></div>
            <div><Label>Layout Config (JSON)</Label><Textarea value={form.config} onChange={(e) => setForm(f => ({ ...f, config: e.target.value }))} rows={5} className="font-mono text-xs" /></div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button><Button onClick={handleSave} disabled={saving} className="bg-gradient-brand">{saving ? <Loader2 className="h-4 w-4 animate-spin" /> : editing ? 'Save Changes' : 'Create Template'}</Button></DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!deleteId} onOpenChange={(o) => !o && setDeleteId(null)}>
        <AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Delete this template?</AlertDialogTitle><AlertDialogDescription>This action cannot be undone.</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction></AlertDialogFooter></AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
