'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  X,
  MapPin,
  Briefcase,
  Check,
  Send,
  Upload,
} from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { SectionHeading, Reveal } from '@/components/section-heading';
import { CTASection } from '@/components/cta-section';
import { Counter } from '@/components/counter';
import { jobs, benefits, type Job } from '@/lib/data/careers';
import { cn } from '@/lib/utils';

const benefitIcons = [
  Briefcase,
  Check,
  Check,
  MapPin,
  Briefcase,
  Check,
];

export function CareersPage() {
  const [filter, setFilter] = React.useState<'All' | 'Full-time' | 'Internship'>(
    'All'
  );
  const [selected, setSelected] = React.useState<Job | null>(null);

  const filtered =
    filter === 'All' ? jobs : jobs.filter((j) => j.type === filter);

  return (
    <>
      <PageHero
        crumb="Careers"
        eyebrow="Join Us"
        title={
          <>
            Build technology that{' '}
            <span className="text-gradient">matters</span>
          </>
        }
        description="We're a team of engineers, researchers, and operators who ship technology that runs the physical world. If that sounds like you, we'd love to talk."
      />

      {/* Stats */}
      <section className="border-y border-border/40 py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border/40 bg-border/40 lg:grid-cols-4">
            {[
              { label: 'Engineers & researchers', value: 480, suffix: '+' },
              { label: 'Open roles', value: jobs.length, suffix: '' },
              { label: 'Nationalities', value: 28, suffix: '' },
              { label: 'Retention rate', value: 94, suffix: '%' },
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

      {/* Job openings */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              align="left"
              eyebrow="Open Roles"
              title={
                <>
                  Find your <span className="text-gradient">next chapter</span>
                </>
              }
              className="mx-0"
            />
            <Reveal delay={0.1}>
              <div className="flex gap-1 rounded-full bg-muted/40 p-1">
                {(['All', 'Full-time', 'Internship'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={cn(
                      'rounded-full px-4 py-2 text-sm font-medium transition-colors',
                      filter === f
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="mt-10 space-y-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((job, i) => (
                <motion.div
                  key={job.slug}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.25, delay: i * 0.04 }}
                >
                  <button
                    onClick={() => setSelected(job)}
                    className="group flex w-full flex-col gap-4 rounded-2xl border border-border/40 bg-card/40 p-5 text-left backdrop-blur-sm transition-colors hover:border-primary/40 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Briefcase className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-base font-semibold">
                          {job.title}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 font-medium text-primary">
                            {job.team}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {job.location}
                          </span>
                          {job.remote && (
                            <span className="text-emerald-500">Remote OK</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-full border border-border/60 px-3 py-1 text-xs font-medium text-muted-foreground">
                        {job.type}
                      </span>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-background/60 text-foreground transition-all group-hover:bg-primary group-hover:text-primary-foreground">
                        <ArrowUpRight className="h-4.5 w-4.5" />
                      </span>
                    </div>
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="relative overflow-hidden border-y border-border/40 bg-background-secondary py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-grid bg-grid-fade opacity-30" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Benefits"
            title={
              <>
                We invest in <span className="text-gradient">people</span>
              </>
            }
            description="Compensation is table stakes. Here's what we do beyond it to make Technike a place people stay."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => {
              const Icon = benefitIcons[i % benefitIcons.length];
              return (
                <Reveal key={b.title} delay={(i % 3) * 0.08}>
                  <div className="group h-full rounded-2xl border border-border/40 bg-card/60 p-6 backdrop-blur-sm transition-colors hover:border-primary/40">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                      <Icon className="h-5.5 w-5.5" />
                    </div>
                    <h3 className="mt-4 font-display text-base font-semibold">
                      {b.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      {b.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Culture */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/40 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Our Culture
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Where engineers come to{' '}
                <span className="text-gradient">do their best work</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                We hire people who are relentlessly curious and who measure
                themselves by what ships. Hierarchy is flat, feedback is direct,
                and the best idea wins — regardless of who said it.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  'One day a week for projects of your choosing',
                  'Flat hierarchy — talk to anyone, anytime',
                  'Open research — we publish and file patents',
                  'Real ownership — you ship, you own the outcome',
                ].map((c) => (
                  <li key={c} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm text-foreground/90">{c}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: '94%', label: 'Retention rate' },
                  { value: '28', label: 'Nationalities' },
                  { value: '4', label: 'Global hubs' },
                  { value: '$4K', label: 'Learning budget' },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl border border-border/40 bg-card/60 p-6 text-center backdrop-blur-sm"
                  >
                    <div className="font-display text-3xl font-bold text-gradient">
                      {s.value}
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ApplicationModal job={selected} onClose={() => setSelected(null)} />

      <CTASection
        title="Don't see your role?"
        description="We're always looking for exceptional people. Send us a note and tell us what you'd build."
        primaryLabel="Get in Touch"
        secondaryLabel="Explore Services"
        secondaryHref="/services"
      />
    </>
  );
}

function ApplicationModal({
  job,
  onClose,
}: {
  job: Job | null;
  onClose: () => void;
}) {
  const [submitted, setSubmitted] = React.useState(false);

  React.useEffect(() => {
    document.body.style.overflow = job ? 'hidden' : '';
    if (!job) setSubmitted(false);
    return () => {
      document.body.style.overflow = '';
    };
  }, [job]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {job && (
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
            className="relative max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-3xl border border-border/60 bg-card shadow-2xl"
          >
            <button
              aria-label="Close"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-sm transition-colors hover:bg-muted"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="max-h-[90vh] overflow-y-auto p-6 sm:p-8">
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
                    <Check className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold">
                    Application received
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Thanks for applying for {job.title}. Our team will review
                    your application and reach out within 5 business days.
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <>
                  <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                    {job.team} · {job.type}
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-bold">
                    {job.title}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {job.location}
                    {job.remote ? ' · Remote OK' : ''}
                  </p>

                  <div className="mt-6 space-y-5">
                    <div>
                      <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-primary">
                        About the role
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {job.description}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-primary">
                        What you'll do
                      </h3>
                      <ul className="mt-2 space-y-1.5">
                        {job.responsibilities.map((r) => (
                          <li
                            key={r}
                            className="flex items-start gap-2 text-sm text-muted-foreground"
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-primary">
                        What we're looking for
                      </h3>
                      <ul className="mt-2 space-y-1.5">
                        {job.requirements.map((r) => (
                          <li
                            key={r}
                            className="flex items-start gap-2 text-sm text-muted-foreground"
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {job.niceToHave.length > 0 && (
                      <div>
                        <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-primary">
                          Nice to have
                        </h3>
                        <ul className="mt-2 space-y-1.5">
                          {job.niceToHave.map((r) => (
                            <li
                              key={r}
                              className="flex items-start gap-2 text-sm text-muted-foreground"
                            >
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary/60" />
                              {r}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <form onSubmit={onSubmit} className="mt-8 space-y-4">
                    <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-primary">
                      Apply now
                    </h3>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Full name" name="name" required />
                      <Field label="Email" name="email" type="email" required />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Phone" name="phone" />
                      <Field
                        label="LinkedIn / Portfolio URL"
                        name="portfolio"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium">
                        Cover note
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        required
                        placeholder="Tell us why you'd be a great fit..."
                        className="w-full rounded-xl border border-border bg-background/40 px-4 py-3 text-sm outline-none transition-colors focus:border-primary/50"
                      />
                    </div>
                    <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-border/60 bg-background/40 px-4 py-4 transition-colors hover:border-primary/50">
                      <Upload className="h-5 w-5 text-primary" />
                      <span className="text-sm text-muted-foreground">
                        Attach your resume (PDF)
                      </span>
                      <input type="file" accept=".pdf" className="hidden" />
                    </label>
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:glow-primary"
                    >
                      <Send className="h-4 w-4" />
                      Submit Application
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium">
        {label}
        {required && <span className="text-primary"> *</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-xl border border-border bg-background/40 px-4 py-3 text-sm outline-none transition-colors focus:border-primary/50"
      />
    </div>
  );
}
