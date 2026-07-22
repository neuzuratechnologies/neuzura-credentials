'use client';

import { motion } from 'framer-motion';
import { Eye, Download, Share2, ExternalLink, Calendar, Award, Hash } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/shared/verified-badge';
import type { Credential } from '@/lib/types';
import { formatDisplayDate } from '@/lib/utils';

interface CredentialCardProps {
  credential: Credential;
  onView?: () => void;
  onDownload?: () => void;
  onVerify?: () => void;
  onShare?: () => void;
  delay?: number;
}

export function CredentialCard({
  credential,
  onView,
  onDownload,
  onVerify,
  onShare,
  delay = 0,
}: CredentialCardProps) {
  const programName = credential.program?.name || '—';
  const programType = credential.program?.program_type?.name || credential.credential_type;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3 }}
      className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:shadow-lg hover:border-primary/30"
    >
      <div className="relative h-2 bg-gradient-brand" />
      <div className="p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-display text-lg font-semibold text-foreground">
              {credential.title}
            </h3>
            <p className="mt-0.5 truncate text-sm text-muted-foreground">{programName}</p>
          </div>
          <StatusBadge status={credential.status} />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Award className="h-4 w-4 text-primary" />
            <span className="truncate">{programType}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4 text-primary" />
            <span>{formatDisplayDate(credential.issue_date)}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Hash className="h-4 w-4 text-primary" />
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-medium text-foreground">
              {credential.public_id}
            </code>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {onView && (
            <Button size="sm" variant="outline" onClick={onView}>
              <Eye className="mr-1.5 h-3.5 w-3.5" />
              View
            </Button>
          )}
          {onDownload && (
            <Button size="sm" variant="outline" onClick={onDownload}>
              <Download className="mr-1.5 h-3.5 w-3.5" />
              Download
            </Button>
          )}
          {onVerify && (
            <Button size="sm" variant="outline" onClick={onVerify}>
              <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
              Verify
            </Button>
          )}
          {onShare && (
            <Button size="sm" variant="ghost" onClick={onShare}>
              <Share2 className="mr-1.5 h-3.5 w-3.5" />
              Share
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
