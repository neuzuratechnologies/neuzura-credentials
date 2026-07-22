'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ShieldCheck, Code2, Calendar, Building2, Layers, Scale,
  Mail, MapPin, GitBranch, Rocket, ArrowRight, Cpu
} from 'lucide-react';
import { Logo } from '@/components/shared/logo';
import { Button } from '@/components/ui/button';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { PageHeader } from '@/components/shared/page-header';
import {
  APP_VERSION, APP_BUILD_NUMBER, APP_RELEASE_DATE, APP_NAME,
  APP_COMPANY, APP_MAINTAINED_BY, APP_TECH_STACK, APP_LICENSE,
  APP_SUPPORT_CONTACT, APP_ROADMAP
} from '@/lib/version';
import { formatDisplayDate } from '@/lib/utils';

export default function AboutSystemPage() {
  const infoItems = [
    { icon: ShieldCheck, label: 'Application Name', value: APP_NAME },
    { icon: GitBranch, label: 'Version', value: `v${APP_VERSION}` },
    { icon: Code2, label: 'Build Number', value: APP_BUILD_NUMBER },
    { icon: Calendar, label: 'Release Date', value: formatDisplayDate(APP_RELEASE_DATE) },
    { icon: Building2, label: 'Company', value: APP_COMPANY },
    { icon: Cpu, label: 'Maintained By', value: APP_MAINTAINED_BY },
    { icon: Scale, label: 'License', value: APP_LICENSE },
    { icon: Mail, label: 'Support Contact', value: APP_SUPPORT_CONTACT },
  ];

  const roadmapStatusColors: Record<string, string> = {
    Planned: 'bg-muted text-muted-foreground',
    'In Progress': 'bg-warning/10 text-warning',
    Released: 'bg-success/10 text-success',
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About System' }]} className="mb-4" />
      <PageHeader title="About System" description="System information, technology stack, and product roadmap." />

      {/* Logo + Name Hero */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 overflow-hidden rounded-3xl border border-border bg-card shadow-sm"
      >
        <div className="relative h-32 bg-gradient-brand">
          <div className="absolute inset-0 bg-grid opacity-10" />
          <div className="absolute -bottom-12 left-8 flex items-end gap-4">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-card bg-card shadow-lg">
              <Logo showText={false} size="lg" />
            </div>
          </div>
        </div>
        <div className="px-8 pb-8 pt-16">
          <h2 className="font-display text-2xl font-bold text-foreground">{APP_NAME}</h2>
          <p className="mt-1 text-sm text-muted-foreground">Credential Management &amp; Verification Platform</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-sm font-semibold text-primary">
              <GitBranch className="h-3.5 w-3.5" />
              v{APP_VERSION}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-sm font-medium text-muted-foreground">
              <Code2 className="h-3.5 w-3.5" />
              Build {APP_BUILD_NUMBER}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-sm font-medium text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" />
              {formatDisplayDate(APP_RELEASE_DATE)}
            </span>
          </div>
        </div>
      </motion.div>

      {/* System Information */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-sm"
      >
        <h3 className="font-display text-lg font-semibold text-foreground">System Information</h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {infoItems.map((item) => (
            <div key={item.label} className="flex items-center gap-3 rounded-xl bg-muted/30 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <item.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{item.label}</p>
                <p className="mt-0.5 truncate text-sm font-medium text-foreground">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Technology Stack */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-sm"
      >
        <div className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-primary" />
          <h3 className="font-display text-lg font-semibold text-foreground">Technology Stack</h3>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {APP_TECH_STACK.map((tech) => (
            <span key={tech} className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-brand" />
              {tech}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Legal */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <Scale className="h-5 w-5 text-primary" />
          <h3 className="mt-3 font-display text-base font-semibold text-foreground">Privacy Policy</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Neuzura Credentials is committed to protecting your privacy. We collect only the
            information necessary to issue and verify credentials. Public users can verify
            credentials by exact ID only — no browsing or listing is permitted. Participant
            information remains private and is never exposed publicly.
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <Scale className="h-5 w-5 text-primary" />
          <h3 className="mt-3 font-display text-base font-semibold text-foreground">Terms &amp; Conditions</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Credentials issued through this platform are verifiable digital records. Revoked
            credentials are clearly marked. Misuse, forgery, or misrepresentation of credentials
            is prohibited. {APP_COMPANY} reserves the right to revoke any credential found to be
            issued in error or obtained through fraudulent means.
          </p>
        </div>
      </motion.div>

      {/* Roadmap */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-sm"
      >
        <div className="flex items-center gap-2">
          <Rocket className="h-5 w-5 text-primary" />
          <h3 className="font-display text-lg font-semibold text-foreground">Product Roadmap</h3>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">Future modules planned for the platform.</p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {APP_ROADMAP.map((item) => (
            <div key={item.title} className="flex items-center justify-between rounded-xl border border-border bg-background p-3">
              <span className="text-sm font-medium text-foreground">{item.title}</span>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${roadmapStatusColors[item.status] || 'bg-muted text-muted-foreground'}`}>
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="mt-8 flex justify-center">
        <Button asChild variant="outline">
          <Link href="/">
            Back to Home
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
