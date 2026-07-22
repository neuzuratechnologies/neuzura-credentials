'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Compass, Heart, ShieldCheck, Award } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { SectionHeading, Reveal } from '@/components/section-heading';
import { CTASection } from '@/components/cta-section';
import { Counter } from '@/components/counter';
import { leadership, values, timeline } from '@/lib/data/company';

const stats = [
  { label: 'Founded', value: 2016, suffix: '' },
  { label: 'Engineers & Researchers', value: 480, suffix: '+' },
  { label: 'Patents Filed', value: 38, suffix: '' },
  { label: 'Global Hubs', value: 4, suffix: '' },
];

const valueIcons = [ShieldCheck, Award, Compass, Heart, Target, Eye];

export function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="Our Story"
        title={
          <>
            Engineering the{' '}
            <span className="text-gradient">intelligent future</span>
          </>
        }
        description="We are a team of engineers, researchers, and operators obsessed with building technology that works in the real world — and that compounds in value long after we ship it."
      />

      {/* Stats band */}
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

      {/* Company story */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/40 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                The Story
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                From a garage to a{' '}
                <span className="text-gradient">global engineering</span> company
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
                <p>
                  Technike Innovations began in 2016 when Elena Vasquez and
                  Marcus Chen — frustrated by the gap between academic AI
                  research and what industry could actually deploy — set out to
                  build a company that would close it.
                </p>
                <p>
                  We started with one conviction: the next decade of industrial
                  transformation would be won by teams who could build the full
                  stack of intelligent systems, from foundation models to
                  firmware, and who would own the outcomes they shipped.
                </p>
                <p>
                  Eight years later, that conviction has become a 480-person
                  engineering company with 38 patents, 5M connected devices, and
                  partners across aerospace, energy, logistics, manufacturing,
                  and healthcare. We still build the way we started — rigorously,
                  end to end, and with skin in the game.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="relative overflow-hidden border-y border-border/40 bg-background-secondary py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-grid bg-grid-fade opacity-30" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="glass h-full rounded-3xl p-8 sm:p-10">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Target className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold">
                  Our Mission
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  To build the intelligent systems that make industry safer,
                  faster, and more sustainable — and to do it in a way that
                  leaves our partners fully in control of the technology we
                  create together.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="glass h-full rounded-3xl p-8 sm:p-10">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Eye className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold">
                  Our Vision
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  A world where every industrial system is intelligent,
                  observable, and safe by construction — where the physical world
                  runs on software that learns, adapts, and never stops
                  improving.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Core Values"
            title={
              <>
                What we <span className="text-gradient">won't compromise</span> on
              </>
            }
            description="Six principles that shape every decision, every hire, and every system we ship."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => {
              const Icon = valueIcons[i % valueIcons.length];
              return (
                <Reveal key={v.title} delay={(i % 3) * 0.08}>
                  <div className="group h-full rounded-2xl border border-border/40 bg-card/40 p-6 backdrop-blur-sm transition-colors hover:border-primary/40">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                      <Icon className="h-5.5 w-5.5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold">
                      {v.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {v.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative overflow-hidden border-y border-border/40 bg-background-secondary py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-radial-fade" />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Journey"
            title={
              <>
                A timeline of <span className="text-gradient">compounding</span>
              </>
            }
            description="Eight years of building — each milestone funded by the last."
          />
          <div className="relative mt-14">
            <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-primary via-accent to-transparent sm:left-1/2 sm:-translate-x-px" />
            <ul className="space-y-8">
              {timeline.map((item, i) => (
                <Reveal key={item.year} delay={0.05}>
                  <li
                    className={`relative flex gap-6 sm:gap-0 ${
                      i % 2 === 0
                        ? 'sm:flex-row-reverse sm:text-left'
                        : 'sm:flex-row sm:text-right'
                    }`}
                  >
                    <div className="absolute left-[12px] top-1.5 z-10 flex h-4 w-4 items-center justify-center rounded-full bg-primary ring-4 ring-background sm:left-1/2 sm:-translate-x-1/2">
                      <span className="h-1.5 w-1.5 rounded-full bg-background" />
                    </div>
                    <div className="hidden sm:block sm:w-1/2" />
                    <div className="flex-1 rounded-2xl border border-border/40 bg-card/60 p-5 backdrop-blur-sm sm:w-1/2 sm:ml-8 sm:mr-8">
                      <span className="font-display text-sm font-bold text-primary">
                        {item.year}
                      </span>
                      <h3 className="mt-1 font-display text-base font-semibold">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Leadership"
            title={
              <>
                The team behind <span className="text-gradient">Technike</span>
              </>
            }
            description="Operators, researchers, and engineers who have built and scaled the systems we now ship to partners."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {leadership.map((m, i) => (
              <Reveal key={m.name} delay={(i % 3) * 0.08}>
                <div className="group h-full overflow-hidden rounded-2xl border border-border/40 bg-card/40 backdrop-blur-sm transition-colors hover:border-primary/40">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={m.image}
                      alt={m.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <h3 className="font-display text-lg font-semibold text-white">
                        {m.name}
                      </h3>
                      <p className="text-sm text-white/80">{m.role}</p>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {m.bio}
                    </p>
                    {m.social && (
                      <div className="mt-4 flex gap-2">
                        {m.social.map((s) => (
                          <span
                            key={s.label}
                            className="rounded-full border border-border/60 px-3 py-1 text-xs text-muted-foreground"
                          >
                            {s.label}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="relative overflow-hidden border-y border-border/40 bg-background-secondary py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-grid bg-grid-fade opacity-30" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Technike"
            title={
              <>
                We build differently, and it <span className="text-gradient">shows</span>
              </>
            }
            description="Six reasons partners choose us — and stay with us for the long term."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'End-to-end ownership',
                desc: 'We own outcomes from whiteboard to production and beyond. No handoffs at the slide deck.',
              },
              {
                title: 'Full-stack depth',
                desc: 'Foundation models to firmware. We are one of the few teams that can build the entire stack.',
              },
              {
                title: 'You own the IP',
                desc: 'Your code, your models, your data. Everything we build is yours, documented and transferable.',
              },
              {
                title: 'Safety is a feature',
                desc: 'Every system ships with secure boot, audit trails, and human-in-the-loop by default.',
              },
              {
                title: 'Research that ships',
                desc: '38 patents and 52 papers — and 74% of our proofs of concept become products.',
              },
              {
                title: 'Long-term partners',
                desc: 'We optimize for decade-long relationships, not quarter-long deals. The data backs it up.',
              },
            ].map((v, i) => (
              <Reveal key={v.title} delay={(i % 3) * 0.08}>
                <div className="flex h-full gap-4 rounded-2xl border border-border/40 bg-card/60 p-6 backdrop-blur-sm">
                  <span className="font-display text-2xl font-bold text-primary/40">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold">
                      {v.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      {v.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Want to build with us?"
        description="Whether you're a partner with a hard problem or an engineer looking for your next chapter, we'd love to talk."
        primaryLabel="Contact Our Team"
        secondaryLabel="View Open Roles"
        secondaryHref="/careers"
      />
    </>
  );
}
