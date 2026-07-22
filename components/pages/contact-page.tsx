'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Check,
  Twitter,
  Linkedin,
  Github,
  Youtube,
  Clock,
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { PageHero } from '@/components/page-hero';
import { SectionHeading, Reveal } from '@/components/section-heading';
import { faqs } from '@/lib/data/faq';

const contactInfo = [
  {
    icon: MapPin,
    label: 'Visit us',
    value: 'Innovation Campus, 100 Helix Boulevard, San Francisco, CA 94016',
  },
  {
    icon: Mail,
    label: 'Email us',
    value: 'hello@technike.ai',
    href: 'mailto:hello@technike.ai',
  },
  {
    icon: Phone,
    label: 'Call us',
    value: '+1 (415) 555-0199',
    href: 'tel:+14155550199',
  },
  {
    icon: Clock,
    label: 'Office hours',
    value: 'Mon–Fri, 9:00 AM – 6:00 PM PT',
  },
];

const socials = [
  { Icon: Twitter, href: 'https://twitter.com/technike', label: 'Twitter' },
  { Icon: Linkedin, href: 'https://linkedin.com/company/technike', label: 'LinkedIn' },
  { Icon: Github, href: 'https://github.com/technike', label: 'GitHub' },
  { Icon: Youtube, href: 'https://youtube.com/@technike', label: 'YouTube' },
];

export function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Get in Touch"
        title={
          <>
            Let's build what's{' '}
            <span className="text-gradient">next</span>
          </>
        }
        description="Tell us about your hardest problem, explore a partnership, or just say hello. We read every message and reply within one business day."
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Contact info */}
            <Reveal className="lg:col-span-5">
              <div className="glass h-full rounded-3xl p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold">
                  Reach our team
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  However you prefer to reach us, we're listening.
                </p>
                <ul className="mt-6 space-y-5">
                  {contactInfo.map((c) => (
                    <li key={c.label} className="flex items-start gap-4">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <c.icon className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          {c.label}
                        </div>
                        {c.href ? (
                          <a
                            href={c.href}
                            className="mt-0.5 block text-sm font-medium transition-colors hover:text-primary"
                          >
                            {c.value}
                          </a>
                        ) : (
                          <div className="mt-0.5 text-sm font-medium">
                            {c.value}
                          </div>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-border/40 pt-6">
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Follow us
                  </div>
                  <div className="mt-3 flex gap-2">
                    {socials.map(({ Icon, href, label }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-background/40 text-foreground/70 transition-all hover:border-primary/50 hover:text-primary hover:glow-primary"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Form */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="relative overflow-hidden border-y border-border/40 py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-border/40 bg-card/40">
              <MapPlaceholder />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="FAQ"
            title={
              <>
                Frequently asked{' '}
                <span className="text-gradient">questions</span>
              </>
            }
            description="Quick answers to the questions we hear most. Can't find what you're looking for? Just ask us in the form above."
          />
          <Reveal delay={0.1}>
            <Accordion type="single" collapsible className="mt-10">
              {faqs.map((f, i) => (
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
    </>
  );
}

function ContactForm() {
  const [submitted, setSubmitted] = React.useState(false);
  const [form, setForm] = React.useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    message: '',
  });

  const update = (key: string, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="glass flex h-full min-h-[400px] flex-col items-center justify-center rounded-3xl p-8 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500"
        >
          <Check className="h-8 w-8" />
        </motion.div>
        <h3 className="mt-5 font-display text-2xl font-bold">
          Message received
        </h3>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Thanks, {form.name.split(' ')[0] || 'there'}. Our team will reach out
          within one business day.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setForm({ name: '', email: '', company: '', budget: '', message: '' });
          }}
          className="mt-6 inline-flex items-center justify-center rounded-full border border-border/60 bg-background/40 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary/50"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="glass h-full rounded-3xl p-6 sm:p-8"
    >
      <h2 className="font-display text-xl font-bold">Start a conversation</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Tell us about your project. The more detail, the better.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <FormField
          label="Full name"
          value={form.name}
          onChange={(v) => update('name', v)}
          required
        />
        <FormField
          label="Work email"
          type="email"
          value={form.email}
          onChange={(v) => update('email', v)}
          required
        />
        <FormField
          label="Company"
          value={form.company}
          onChange={(v) => update('company', v)}
        />
        <FormField
          label="Estimated budget"
          value={form.budget}
          onChange={(v) => update('budget', v)}
          placeholder="e.g. $100K–$250K"
        />
      </div>

      <div className="mt-4">
        <label className="mb-1.5 block text-sm font-medium">
          How can we help?
          <span className="text-primary"> *</span>
        </label>
        <textarea
          required
          value={form.message}
          onChange={(e) => update('message', e.target.value)}
          rows={5}
          placeholder="Tell us about your project, timeline, and goals..."
          className="w-full rounded-xl border border-border bg-background/40 px-4 py-3 text-sm outline-none transition-colors focus:border-primary/50"
        />
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:glow-primary sm:w-auto"
      >
        <Send className="h-4 w-4" />
        Send Message
      </button>
    </form>
  );
}

function FormField({
  label,
  value,
  onChange,
  type = 'text',
  required,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium">
        {label}
        {required && <span className="text-primary"> *</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-border bg-background/40 px-4 py-3 text-sm outline-none transition-colors focus:border-primary/50"
      />
    </div>
  );
}

function MapPlaceholder() {
  return (
    <div className="relative h-full w-full">
      {/* Stylized map placeholder — animated grid + pin */}
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-cyan/5" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-card/60 to-transparent" />

      {/* Faux roads */}
      <svg className="absolute inset-0 h-full w-full opacity-20" aria-hidden>
        <line x1="0" y1="35%" x2="100%" y2="35%" stroke="currentColor" strokeWidth="2" />
        <line x1="0" y1="70%" x2="100%" y2="70%" stroke="currentColor" strokeWidth="1.5" />
        <line x1="30%" y1="0" x2="30%" y2="100%" stroke="currentColor" strokeWidth="2" />
        <line x1="65%" y1="0" x2="65%" y2="100%" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative"
        >
          <span className="absolute -inset-6 animate-ping rounded-full bg-primary/30" />
          <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/40">
            <MapPin className="h-6 w-6" />
          </span>
        </motion.div>
        <div className="mt-4 -translate-x-1/2 whitespace-nowrap rounded-xl border border-border/60 bg-background/80 px-4 py-2 text-center backdrop-blur-md">
          <div className="text-sm font-semibold">Technike HQ</div>
          <div className="text-xs text-muted-foreground">
            100 Helix Blvd, San Francisco
          </div>
        </div>
      </div>
    </div>
  );
}
