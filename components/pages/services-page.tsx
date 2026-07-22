'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { SectionHeading, Reveal } from '@/components/section-heading';
import { InteractiveCard } from '@/components/interactive-card';
import { CTASection } from '@/components/cta-section';
import { services } from '@/lib/data/services';

export function ServicesPage() {
  return (
    <>
      <PageHero
        crumb="Services"
        eyebrow="Capabilities"
        title={
          <>
            Twelve disciplines.{' '}
            <span className="text-gradient">One team.</span>
          </>
        }
        description="From foundation models to firmware, we cover the full stack of intelligent systems — and we ship every layer ourselves."
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.06}>
                <InteractiveCard
                  icon={s.icon}
                  title={s.title}
                  description={s.short}
                  href={`/services/${s.slug}`}
                  badge={s.tagline.split(' ').slice(0, 3).join(' ')}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process overview */}
      <section className="relative overflow-hidden border-y border-border/40 bg-background-secondary py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-grid bg-grid-fade opacity-30" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How We Work"
            title={
              <>
                A process that <span className="text-gradient">de-risks</span>{' '}
                everything
              </>
            }
            description="Every engagement follows the same disciplined path — from discovery to long-term operation."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: '01',
                title: 'Discover',
                desc: 'We map your problem, data, and constraints before writing a line of code.',
              },
              {
                step: '02',
                title: 'Build',
                desc: 'We ship in vertical slices with weekly demos, not 200-page specs.',
              },
              {
                step: '03',
                title: 'Deploy',
                desc: 'We roll out with monitoring, fallbacks, and rollback from day one.',
              },
              {
                step: '04',
                title: 'Operate',
                desc: 'We tune, retrain, and improve against your real-world metrics.',
              },
            ].map((p, i) => (
              <Reveal key={p.step} delay={i * 0.08}>
                <div className="relative h-full rounded-2xl border border-border/40 bg-card/60 p-6 backdrop-blur-sm">
                  <span className="font-display text-3xl font-bold text-primary/30">
                    {p.step}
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

      <CTASection />
    </>
  );
}
