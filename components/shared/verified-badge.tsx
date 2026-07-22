'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface VerifiedBadgeProps {
  size?: 'sm' | 'md' | 'lg';
  status?: string;
  className?: string;
}

const statusConfig: Record<string, { label: string; color: string; icon: typeof ShieldCheck }> = {
  verified: { label: 'Verified', color: 'text-success', icon: CheckCircle2 },
  valid: { label: 'Valid', color: 'text-success', icon: ShieldCheck },
  issued: { label: 'Issued', color: 'text-success', icon: ShieldCheck },
  downloaded: { label: 'Downloaded', color: 'text-accent', icon: ShieldCheck },
  draft: { label: 'Draft', color: 'text-muted-foreground', icon: ShieldCheck },
  generated: { label: 'Generated', color: 'text-accent', icon: ShieldCheck },
  revoked: { label: 'Revoked', color: 'text-destructive', icon: ShieldCheck },
  pending: { label: 'Pending', color: 'text-warning', icon: ShieldCheck },
};

export function VerifiedBadge({ size = 'md', status = 'verified', className }: VerifiedBadgeProps) {
  const config = statusConfig[status] || statusConfig.verified;
  const Icon = config.icon;
  const sizes = {
    sm: { wrap: 'gap-1.5 px-3 py-1.5 text-xs', icon: 'h-4 w-4' },
    md: { wrap: 'gap-2 px-4 py-2 text-sm', icon: 'h-5 w-5' },
    lg: { wrap: 'gap-2.5 px-6 py-3 text-base', icon: 'h-6 w-6' },
  };
  const s = sizes[size];

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={cn(
        'inline-flex items-center rounded-full border-2 border-success/30 bg-success/10 font-semibold',
        config.color,
        s.wrap,
        className
      )}
    >
      <Icon className={s.icon} strokeWidth={2.5} />
      {config.label}
    </motion.div>
  );
}

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  const config = statusConfig[status] || statusConfig.pending;
  const Icon = config.icon;
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold',
        config.color,
        'border-current/20 bg-current/10',
        className
      )}
    >
      <Icon className="h-3.5 w-3.5" strokeWidth={2.5} />
      {config.label}
    </span>
  );
}
