'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronRight,
  Check,
  ArrowLeft,
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { AuroraBackground } from '@/components/aurora-background';
import { ParticleField } from '@/components/particle-field';
import { Counter } from '@/components/counter';
import { CTASection } from '@/components/cta-section';
import { Reveal } from '@/components/section-heading';
import { services } from '@/lib/data/services';
import { InteractiveCard } from '@/components/interactive-card';

export function ServiceDetailPage({ slug }: { slug: string }) {
  const service = services.find((s) => s.slug === slug)!;
  const related = services
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
        <AuroraBackground />
        <ParticleField className="opacity-60" density={50} />
        <div className="pointer-events-none absolute inset-0 bg-grid bg-grid-fade opacity-40" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <motion.nav
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 flex items-center gap-1.5 text-sm text-muted-foreground"
          >
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/services" className="hover:text-foreground">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground/80">{service.title}</span>
          </motion.nav>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7"
            >
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-accent/10 text-primary ring-1 ring-primary/20">
                <service.icon className="h-7 w-7" />
              </div>
              <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/40 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Service
              </span>
              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                {service.title}
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                {service.tagline}
              </p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
                {service.overview}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:glow-primary"
                >
                  Discuss this service
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/40 px-6 py-3 text-sm font-semibold transition-all hover:border-primary/50"
                >
                  <ArrowLeft className="h-4 w-4" />
                  All services
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="glass rounded-3xl p-6">
                <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Technology stack
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border/60 bg-background/40 px-3 py-1.5 text-xs font-medium text-foreground/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-6 border-t border-border/40 pt-6">
                  <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    Outcomes we deliver
                  </h3>
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    {service.outcomes.map((o) => (
                      <div key={o.label}>
                        <div className="font-display text-xl font-bold text-gradient">
                          {o.value}
                        </div>
                        <div className="mt-0.5 text-xs text-muted-foreground">
                          {o.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/40 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Capabilities
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                What we <span className="text-gradient">build</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                A focused set of capabilities, each production-hardened across
                dozens of engagements.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7">
              <ul className="grid gap-3 sm:grid-cols-2">
                {service.capabilities.map((c) => (
                  <li
                    key={c}
                    className="flex items-start gap-3 rounded-xl border border-border/40 bg-card/40 p-4 backdrop-blur-sm"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-sm text-foreground/90">{c}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="relative overflow-hidden border-y border-border/40 bg-background-secondary py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-grid bg-grid-fade opacity-30" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/40 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              How we engage
            </span>
            <h2 className="mt-5 max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
              From discovery to <span className="text-gradient">long-term</span>{' '}
              operation
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="relative h-full rounded-2xl border border-border/40 bg-card/60 p-6 backdrop-blur-sm">
                  <span className="font-display text-3xl font-bold text-primary/30">
                    0{i + 1}
                  </span>
                  <h3 className="mt-3 font-display text-base font-semibold">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    {p.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/40 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Results
            </span>
            <h2 className="mt-5 max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Outcomes our partners <span className="text-gradient">report</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.outcomes.map((o, i) => (
              <Reveal key={o.label} delay={i * 0.08}>
                <div className="rounded-2xl border border-border/40 bg-card/60 p-6 text-center backdrop-blur-sm">
                  <div className="font-display text-3xl font-bold text-gradient sm:text-4xl">
                    {o.value}
                  </div>
                  <div className="mt-2 text-sm text-muted-foreground">
                    {o.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="relative overflow-hidden border-y border-border/40 bg-background-secondary py-20 sm:py-28">
        <div className="relative mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/40 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              FAQ
            </span>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Common questions
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Accordion type="single" collapsible className="mt-8">
              {service.faqs.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border-b border-border/40"
                >
                  <AccordionTrigger className="text-left text-base font-medium hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      {/* Related */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Related services
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.08}>
                <InteractiveCard
                  icon={s.icon}
                  title={s.title}
                  description={s.short}
                  href={`/services/${s.slug}`}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title={`Ready to explore ${service.title.toLowerCase()}?`}
        description="Tell us about your use case. We'll bring the team and the discipline to ship it."
      />
    </>
  );
}
