'use client';

import { motion } from 'framer-motion';
import {
  FlaskConical,
  ScrollText,
  BookOpen,
  Cpu,
  ArrowRight,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { SectionHeading, Reveal } from '@/components/section-heading';
import { CTASection } from '@/components/cta-section';
import { Counter } from '@/components/counter';
import {
  researchProjects,
  patents,
  publications,
  roadmap,
} from '@/lib/data/research';

const stats = [
  { label: 'Patents Filed', value: 38, suffix: '' },
  { label: 'Papers Published', value: 52, suffix: '' },
  { label: 'Active Projects', value: 14, suffix: '' },
  { label: 'PoCs → Products', value: 74, suffix: '%' },
];

export function ResearchPage() {
  return (
    <>
      <PageHero
        crumb="Research"
        eyebrow="Innovation Lab"
        title={
          <>
            De-risking the{' '}
            <span className="text-gradient">future</span>
          </>
        }
        description="Our Innovation Lab turns emerging science into shippable products — through applied research, patents, publications, and a technology roadmap we publish publicly."
      />

      {/* Stats */}
      <section className="border-y border-border/40 py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border/40 bg-border/40 lg:grid-cols-4">
            {stats.map((s) => (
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

      {/* Research projects */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Research Projects"
            title={
              <>
                Where we're <span className="text-gradient">focusing</span>
              </>
            }
            description="Active and completed research programs, each with a clear path from lab to product."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {researchProjects.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 0.08}>
                <div className="group flex h-full flex-col rounded-2xl border border-border/40 bg-card/40 p-6 backdrop-blur-sm transition-colors hover:border-primary/40">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <FlaskConical className="h-5 w-5" />
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                        p.status === 'Active'
                          ? 'bg-emerald-500/10 text-emerald-500'
                          : p.status === 'Completed'
                          ? 'bg-muted/60 text-muted-foreground'
                          : 'bg-primary/10 text-primary'
                      }`}
                    >
                      {p.status === 'Active' ? (
                        <Clock className="h-3 w-3" />
                      ) : (
                        <CheckCircle2 className="h-3 w-3" />
                      )}
                      {p.status}
                    </span>
                  </div>
                  <span className="mt-4 text-xs font-semibold uppercase tracking-wider text-primary">
                    {p.area}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-semibold leading-snug">
                    {p.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">
                    {p.description}
                  </p>
                  <p className="mt-4 border-t border-border/40 pt-4 text-xs text-muted-foreground">
                    {p.collaborators}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Patents */}
      <section className="relative overflow-hidden border-y border-border/40 bg-background-secondary py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-grid bg-grid-fade opacity-30" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Intellectual Property"
            title={
              <>
                Patents that <span className="text-gradient">protect</span> what
                we build
              </>
            }
            description="A growing portfolio of granted and pending patents across our core disciplines."
          />
          <div className="mt-12 overflow-hidden rounded-2xl border border-border/40 bg-card/40 backdrop-blur-sm">
            <div className="divide-y divide-border/40">
              {patents.map((p, i) => (
                <Reveal key={i} delay={i * 0.04}>
                  <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3">
                      <ScrollText className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      <div>
                        <h3 className="font-medium leading-snug">{p.title}</h3>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                          <span>{p.id}</span>
                          <span>·</span>
                          <span>{p.field}</span>
                          <span>·</span>
                          <span>{p.year}</span>
                        </div>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
                        p.status === 'Granted'
                          ? 'bg-emerald-500/10 text-emerald-500'
                          : 'bg-primary/10 text-primary'
                      }`}
                    >
                      {p.status}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Publications */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Publications"
            title={
              <>
                Peer-reviewed <span className="text-gradient">research</span>
              </>
            }
            description="We publish in top-tier venues and contribute to the broader research community."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {publications.map((pub, i) => (
              <Reveal key={i} delay={(i % 2) * 0.08}>
                <div className="group flex h-full gap-4 rounded-2xl border border-border/40 bg-card/40 p-6 backdrop-blur-sm transition-colors hover:border-primary/40">
                  <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <h3 className="font-medium leading-snug">{pub.title}</h3>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span className="rounded-full bg-primary/10 px-2.5 py-1 font-medium text-primary">
                        {pub.venue}
                      </span>
                      <span>{pub.year}</span>
                      <span>·</span>
                      <span>{pub.authors}</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Innovation lab */}
      <section className="relative overflow-hidden border-y border-border/40 bg-background-secondary py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-radial-fade" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/40 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                The Innovation Lab
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                A dedicated space for{' '}
                <span className="text-gradient">applied research</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Opened in 2020, the Technike Innovation Lab is a 12,000 sq ft
                facility where our researchers prototype, test, and transition
                ideas from whiteboard to product. It houses robotics test cells,
                an edge AI hardware lab, and a vision capture studio.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  'Robotics test cells with motion capture and force sensing',
                  'Edge AI hardware lab with silicon bring-up capability',
                  'Vision capture studio with controlled lighting and optics',
                  'Secure lab for safety-critical and regulated work',
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm text-foreground/90">{f}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: '12K', label: 'Square feet' },
                  { value: '40+', label: 'Researchers' },
                  { value: '14', label: 'Active projects' },
                  { value: '3', label: 'University partners' },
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

      {/* Roadmap */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Technology Roadmap"
            title={
              <>
                Where we're{' '}
                <span className="text-gradient">heading</span>
              </>
            }
            description="A public roadmap of the technologies we're building toward — so partners can plan with us."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {roadmap.map((r, i) => (
              <Reveal key={r.year} delay={i * 0.08}>
                <div className="relative h-full rounded-2xl border border-border/40 bg-card/40 p-6 backdrop-blur-sm">
                  <span className="font-display text-sm font-bold text-primary">
                    {r.year}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold">
                    {r.title}
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {r.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary/60" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Collaborate with our lab"
        description="We partner with universities, research institutions, and forward-looking companies on applied research."
        primaryLabel="Partner With Us"
        secondaryLabel="Read Our Publications"
        secondaryHref="/blog"
      />
    </>
  );
}
