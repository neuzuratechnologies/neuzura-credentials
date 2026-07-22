'use client';

import { partners } from '@/lib/data/testimonials';

/** Infinite marquee of client names — no external logos, fully original. */
export function ClientLogos() {
  const row = [...partners, ...partners];
  return (
    <div className="relative overflow-hidden mask-fade-x">
      <div className="flex w-max animate-marquee gap-4">
        {row.map((p, i) => (
          <div
            key={i}
            className="flex items-center gap-2.5 rounded-xl border border-border/40 bg-card/40 px-5 py-3 backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-gradient-to-br from-primary to-accent" />
            <span className="whitespace-nowrap font-display text-sm font-semibold tracking-tight text-foreground/80">
              {p.name}
            </span>
            <span className="hidden text-xs text-muted-foreground sm:inline">
              {p.industry}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
