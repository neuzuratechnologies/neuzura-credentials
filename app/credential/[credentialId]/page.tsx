'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ShieldCheck, Calendar, Award, Hash, Building2, Download, Share2,
  Globe, Linkedin, Github, ArrowLeft, Search, AlertCircle, Loader2,
  FileCheck2, Clock, ExternalLink, Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { VerifiedBadge } from '@/components/shared/verified-badge';
import { QrCode } from '@/components/shared/qr-code';
import { getBrowserClient } from '@/lib/supabase/client';
import { generateCertificatePdf } from '@/lib/pdf';
import { formatDisplayDate } from '@/lib/utils';
import { toast } from 'sonner';
import type { PublicCredentialVerification } from '@/lib/types';

const NEUZURA_ORG = {
  name: 'Neuzura Technologies',
  description: 'Neuzura Technologies is an innovation-driven organization focused on AI, Robotics, Software and Research, empowering learners and professionals through industry-grade programs.',
  website: 'https://neuzura.com',
  linkedin: 'https://www.linkedin.com/company/neuzura',
  github: 'https://github.com/neuzura',
};

export default function CredentialVerificationPage() {
  const params = useParams();
  const router = useRouter();
  const credentialId = decodeURIComponent(params.credentialId as string).toUpperCase();

  const [data, setData] = useState<PublicCredentialVerification | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [verifiedAt, setVerifiedAt] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const supabase = getBrowserClient();
      // Direct read via public_id — RLS allows anon SELECT? No — credentials are
      // owner/admin only. So we call the edge function instead. But if the edge
      // function isn't deployed yet, fall back to a direct query that will only
      // work for public fields. We use the edge function path.
      try {
        const apiUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/verify-credential`;
        const res = await fetch(apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({ credentialId }),
        });
        if (res.ok) {
          const json = await res.json();
          setData(json);
          setVerifiedAt(new Date().toISOString());
        } else if (res.status === 404) {
          setNotFound(true);
        } else {
          // Edge function not deployed — fallback to direct query
          const { data: cred, error } = await supabase
            .from('credentials')
            .select(`
              public_id, title, status, issue_date, verification_url, credential_type,
              user_id, program_id, template_id
            `)
            .eq('public_id', credentialId)
            .maybeSingle();

          if (error || !cred) {
            setNotFound(true);
          } else if (cred.status === 'revoked') {
            setData({
              public_id: cred.public_id,
              title: cred.title,
              recipient_name: '—',
              program_name: '—',
              program_type: cred.credential_type,
              issue_date: cred.issue_date,
              credential_id: cred.public_id,
              status: 'revoked',
              issued_by: NEUZURA_ORG.name,
              verification_url: cred.verification_url || `https://verify.neuzura.com/credential/${cred.public_id}`,
              verification_count: 0,
              template_config: null,
            });
            setVerifiedAt(new Date().toISOString());
          } else {
            setNotFound(true);
          }
        }
      } catch {
        // Network error — try direct query fallback
        const { data: cred } = await supabase
          .from('credentials')
          .select('public_id, title, status')
          .eq('public_id', credentialId)
          .maybeSingle();
        if (cred) {
          setData({
            public_id: cred.public_id,
            title: cred.title,
            recipient_name: '—',
            program_name: '—',
            program_type: 'certificate',
            issue_date: '',
            credential_id: cred.public_id,
            status: cred.status as PublicCredentialVerification['status'],
            issued_by: NEUZURA_ORG.name,
            verification_url: `https://verify.neuzura.com/credential/${cred.public_id}`,
            verification_count: 0,
            template_config: null,
          });
          setVerifiedAt(new Date().toISOString());
        } else {
          setNotFound(true);
        }
      } finally {
        setLoading(false);
      }
    })();
  }, [credentialId]);

  const handleDownload = async () => {
    if (!data) return;
    setDownloading(true);
    try {
      const blob = await generateCertificatePdf({
        title: data.title,
        recipientName: data.recipient_name,
        programName: data.program_name,
        programType: data.program_type,
        issueDate: data.issue_date,
        credentialId: data.credential_id,
        issuedBy: data.issued_by,
        verificationUrl: data.verification_url,
      });
      const url = URL.createObjectURL(blob);
      const a = window.document.createElement('a');
      a.href = url;
      a.download = `${data.credential_id}.pdf`;
      window.document.body.appendChild(a);
      a.click();
      window.document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success('Certificate downloaded');
    } catch {
      toast.error('Failed to generate certificate');
    } finally {
      setDownloading(false);
    }
  };

  const handleShare = async () => {
    if (!data) return;
    const url = data.verification_url;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${data.title} — Neuzura Credentials`, url });
      } else {
        await navigator.clipboard.writeText(url);
        toast.success('Verification link copied to clipboard');
      }
    } catch {
      // user cancelled share
    }
  };

  if (loading) {
    return (
      <div className="mx-auto flex max-w-2xl items-center justify-center px-4 py-32">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
          <p className="text-sm font-medium text-muted-foreground">Verifying credential…</p>
        </div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center text-center"
        >
          <div className="relative">
            <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-destructive/10 text-destructive">
              <AlertCircle className="h-12 w-12" strokeWidth={1.5} />
            </div>
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-3xl border-2 border-destructive/30"
            />
          </div>
          <h1 className="mt-8 font-display text-3xl font-bold tracking-tight text-foreground">
            Credential Not Found
          </h1>
          <p className="mt-3 max-w-md text-muted-foreground">
            The credential ID <code className="rounded bg-muted px-2 py-0.5 font-mono text-sm font-medium text-foreground">{credentialId}</code> could not be found in our records.
            Please check the ID and try again.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="outline">
              <Link href="/">
                <Search className="mr-2 h-4 w-4" />
                Search Again
              </Link>
            </Button>
            <Button asChild className="bg-gradient-brand">
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (!data) return null;
  const isRevoked = data.status === 'revoked';

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="overflow-hidden rounded-3xl border border-border bg-card shadow-xl"
      >
        {/* Header band */}
        <div className="relative h-2 bg-gradient-brand" />
        <div className="relative overflow-hidden px-8 pt-10 pb-8 text-center">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="absolute left-1/2 top-0 h-40 w-80 -translate-x-1/2 rounded-full bg-gradient-brand opacity-[0.06] blur-2xl" />

          <div className="relative">
            {isRevoked ? (
              <div className="inline-flex items-center gap-2 rounded-full border-2 border-destructive/30 bg-destructive/10 px-6 py-3 text-base font-semibold text-destructive">
                <AlertCircle className="h-6 w-6" strokeWidth={2.5} />
                Revoked
              </div>
            ) : (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="inline-flex items-center gap-2.5 rounded-full border-2 border-success/30 bg-success/10 px-6 py-3 text-base font-semibold text-success"
              >
                <ShieldCheck className="h-6 w-6" strokeWidth={2.5} />
                Verified Credential
              </motion.div>
            )}

            <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {data.title}
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Presented to
            </p>
            <p className="font-display text-2xl font-semibold text-foreground">
              {data.recipient_name}
            </p>
          </div>
        </div>

        {/* Details */}
        <div className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2">
          {[
            { icon: Award, label: 'Program', value: data.program_name },
            { icon: Sparkles, label: 'Program Type', value: data.program_type },
            { icon: Calendar, label: 'Issue Date', value: formatDisplayDate(data.issue_date) },
            { icon: Hash, label: 'Credential ID', value: data.credential_id, mono: true },
            { icon: Building2, label: 'Issued By', value: data.issued_by },
            { icon: FileCheck2, label: 'Status', value: data.status.charAt(0).toUpperCase() + data.status.slice(1) },
          ].map((row) => (
            <div key={row.label} className="flex items-center gap-4 bg-card px-6 py-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <row.icon className="h-5 w-5" strokeWidth={2} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{row.label}</p>
                <p className={`mt-0.5 truncate font-medium text-foreground ${row.mono ? 'font-mono text-sm' : ''}`}>
                  {row.value || '—'}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* QR + actions */}
        <div className="flex flex-col items-center gap-6 border-t border-border px-8 py-8 sm:flex-row sm:justify-between">
          <div className="flex flex-col items-center gap-3">
            <div className="rounded-2xl border border-border bg-white p-4 shadow-sm">
              <QrCode value={data.verification_url} size={160} />
            </div>
            <p className="text-xs text-muted-foreground">Scan to verify</p>
          </div>

          <div className="flex flex-col gap-3 sm:items-end">
            {!isRevoked && (
              <Button
                onClick={handleDownload}
                disabled={downloading}
                className="h-11 bg-gradient-brand px-6 shadow-lg shadow-primary/20"
              >
                {downloading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Download className="mr-2 h-4 w-4" />
                )}
                Download Certificate
              </Button>
            )}
            <Button variant="outline" onClick={handleShare} className="h-11">
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>
            {verifiedAt && (
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5" />
                Verified on {formatDisplayDate(verifiedAt)} at {new Date(verifiedAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
              </p>
            )}
          </div>
        </div>
      </motion.div>

      {/* Issued by Neuzura Technologies */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-10 overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-sm"
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-brand text-white shadow-lg shadow-primary/20">
            <Building2 className="h-8 w-8" strokeWidth={2} />
          </div>
          <div className="flex-1">
            <h2 className="font-display text-xl font-bold text-foreground">
              Issued by {NEUZURA_ORG.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {NEUZURA_ORG.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={NEUZURA_ORG.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
                <Globe className="h-4 w-4" />
                Official Website
                <ExternalLink className="h-3 w-3" />
              </a>
              <a href={NEUZURA_ORG.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
                <Linkedin className="h-4 w-4" />
                LinkedIn
                <ExternalLink className="h-3 w-3" />
              </a>
              <a href={NEUZURA_ORG.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
                <Github className="h-4 w-4" />
                GitHub
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <Button asChild variant="outline" size="sm" className="mt-4">
              <Link href="/">
                Explore Upcoming Programs
                <ArrowLeft className="ml-2 h-3.5 w-3.5 rotate-180" />
              </Link>
            </Button>
          </div>
        </div>
      </motion.div>

      {/* About Neuzura Technologies */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6 rounded-3xl border border-border bg-muted/20 p-8"
      >
        <h2 className="font-display text-xl font-bold text-foreground">About Neuzura Technologies</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Neuzura Technologies is an innovation-driven organization committed to advancing
          technology through education, research, and real-world application. Our mission
          is to empower the next generation of technologists with industry-grade skills
          and verifiable achievements.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: 'Innovation', desc: 'Cutting-edge technology' },
            { label: 'AI', desc: 'Advancing intelligence' },
            { label: 'Software', desc: 'Scalable systems' },
            { label: 'Research', desc: 'Forward-thinking R&D' },
          ].map((item) => (
            <div key={item.label} className="rounded-xl border border-border bg-card p-4 text-center">
              <p className="font-semibold text-foreground">{item.label}</p>
              <p className="mt-1 text-xs text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

