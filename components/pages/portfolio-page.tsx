'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, Check } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { SectionHeading, Reveal } from '@/components/section-heading';
import { CTASection } from '@/components/cta-section';
import { Counter } from '@/components/counter';
import { projects, industries, type Project } from '@/lib/data/projects';
import { cn } from '@/lib/utils';

const filters = ['All', ...industries];

export function PortfolioPage() {
  const [active, setActive] = React.useState('All');
  const [selected, setSelected] = React.useState<Project | null>(null);

  const filtered =
    active === 'All'
      ? projects
      : projects.filter((p) => p.industry === active);

  return (
    <>
      <PageHero
        crumb="Portfolio"
        eyebrow="Selected Work"
        title={
          <>
            Systems we've <span className="text-gradient">shipped</span>
          </>
        }
        description="A portfolio of real deployments across industries — each with measurable outcomes our partners report."
      />

      {/* Stats */}
      <section className="border-y border-border/40 py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border/40 bg-border/40 lg:grid-cols-4">
            {[
              { label: 'Projects delivered', value: 240, suffix: '+' },
              { label: 'Industries served', value: 12, suffix: '' },
              { label: 'Avg. ROI achieved', value: 9, suffix: ' mo' },
              { label: 'Repeat partners', value: 86, suffix: '%' },
            ].map((s) => (
              <div key={s.label} className="bg-background/60 px-4 py-6 text-center">
                <div className="font-display text-3xl font-bold text-gradient sm:text-4xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-1 text-xs text-muted-foreground sm:text-sm">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery with filters */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-wrap justify-center gap-2">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActive(f)}
                  className={cn(
                    'rounded-full px-4 py-2 text-sm font-medium transition-all',
                    active === f
                      ? 'bg-primary text-primary-foreground'
                      : 'border border-border/60 bg-background/40 text-muted-foreground hover:border-primary/50 hover:text-foreground'
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
          </Reveal>

          <motion.div layout className="mt-12 grid gap-6 lg:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <motion.div
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: (i % 2) * 0.05 }}
                >
                  <button
                    onClick={() => setSelected(p)}
                    className="group block w-full overflow-hidden rounded-3xl border border-border/40 bg-card/40 text-left backdrop-blur-sm transition-colors hover:border-primary/40"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                        <div>
                          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                            {p.industry} · {p.service}
                          </span>
                          <h3 className="mt-1 font-display text-xl font-bold text-white">
                            {p.title}
                          </h3>
                          <p className="mt-1 text-sm text-white/80">
                            {p.client} · {p.year}
                          </p>
                        </div>
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-sm transition-all group-hover:bg-primary group-hover:text-primary-foreground">
                          <ArrowUpRight className="h-5 w-5" />
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="text-sm text-muted-foreground">
                        {p.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {p.tags.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="rounded-full bg-muted/50 px-2.5 py-1 text-xs text-muted-foreground"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Industries served */}
      <section className="relative overflow-hidden border-y border-border/40 bg-background-secondary py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-grid bg-grid-fade opacity-30" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Industries Served"
            title={
              <>
                Cross-industry <span className="text-gradient">expertise</span>
              </>
            }
            description="We transfer patterns and benchmarks across sectors — what we learn in aerospace improves what we ship in agriculture."
          />
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {industries.map((ind, i) => (
              <Reveal key={ind} delay={(i % 4) * 0.06}>
                <div className="group flex h-full items-center gap-3 rounded-2xl border border-border/40 bg-card/60 p-4 backdrop-blur-sm transition-colors hover:border-primary/40">
                  <span className="h-2 w-2 rounded-full bg-gradient-to-br from-primary to-accent transition-transform group-hover:scale-150" />
                  <span className="text-sm font-medium">{ind}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CaseStudyModal
        project={selected}
        onClose={() => setSelected(null)}
      />

      <CTASection
        title="Have a project in mind?"
        description="We'd love to hear about it. The hardest problems are the ones we build for."
      />
    </>
  );
}

function CaseStudyModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  React.useEffect(() => {
    document.body.style.overflow = project ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-background/80 p-4 backdrop-blur-xl"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-3xl border border-border/60 bg-card shadow-2xl"
          >
            <button
              aria-label="Close"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-sm transition-colors hover:bg-muted"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="max-h-[90vh] overflow-y-auto">
              <div className="relative aspect-[16/8] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {project.industry} · {project.service} · {project.year}
                  </span>
                  <h2 className="mt-1 font-display text-3xl font-bold">
                    {project.title}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {project.client}
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-primary">
                      The Challenge
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {project.challenge}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-primary">
                      Our Solution
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {project.solution}
                    </p>
                  </div>
                </div>

                <h3 className="mt-8 font-display text-sm font-semibold uppercase tracking-wider text-primary">
                  Results
                </h3>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {project.results.map((r) => (
                    <div
                      key={r.label}
                      className="rounded-xl border border-border/40 bg-background/40 p-4 text-center"
                    >
                      <div className="font-display text-xl font-bold text-gradient">
                        {r.value}
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        {r.label}
                      </div>
                    </div>
                  ))}
                </div>

                <h3 className="mt-8 font-display text-sm font-semibold uppercase tracking-wider text-primary">
                  Technologies
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tags.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1.5 rounded-full bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground"
                    >
                      <Check className="h-3 w-3 text-primary" />
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
