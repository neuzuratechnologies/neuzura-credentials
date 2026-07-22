'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Twitter,
  Linkedin,
  Github,
  Youtube,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Send,
} from 'lucide-react';
import { nav } from '@/lib/site';
import { services } from '@/lib/data/services';

export function Footer() {
  const [email, setEmail] = React.useState('');
  const [done, setDone] = React.useState(false);

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setDone(true);
    setEmail('');
    setTimeout(() => setDone(false), 3000);
  };

  return (
    <footer className="relative overflow-hidden border-t border-border/60 bg-background-secondary">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[80%] -translate-x-1/2 rounded-full bg-primary/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-navy to-navy-light ring-1 ring-electric/30">
                <svg viewBox="0 0 100 100" className="h-5.5 w-5.5">
                  <path
                    d="M30 68 L50 28 L70 68 M38 56 L62 56"
                    stroke="#38bdf8"
                    strokeWidth="9"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="font-display text-lg font-bold">
                Technike<span className="text-gradient"> Innovations</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Innovating Today, Engineering Tomorrow. We build the intelligent
              systems that power the next decade of industrial transformation.
            </p>

            <form onSubmit={subscribe} className="mt-6 max-w-sm">
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Subscribe to our newsletter
              </label>
              <div className="flex items-center gap-2 rounded-full border border-border/60 bg-background/60 p-1 pl-4 focus-within:border-primary/50">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="min-w-0 flex-1 bg-transparent py-2 text-sm outline-none placeholder:text-muted-foreground"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground transition-all hover:glow-primary"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
              {done && (
                <p className="mt-2 text-xs text-primary">
                  Thanks — you're on the list.
                </p>
              )}
            </form>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <FooterCol title="Company">
              {nav.slice(0, 5).map((i) => (
                <FooterLink key={i.href} href={i.href}>
                  {i.label}
                </FooterLink>
              ))}
            </FooterCol>
            <FooterCol title="Resources">
              {nav.slice(5).map((i) => (
                <FooterLink key={i.href} href={i.href}>
                  {i.label}
                </FooterLink>
              ))}
              <FooterLink href="/services">All Services</FooterLink>
            </FooterCol>
            <FooterCol title="Services">
              {services.slice(0, 6).map((s) => (
                <FooterLink key={s.slug} href={`/services/${s.slug}`}>
                  {s.title}
                </FooterLink>
              ))}
            </FooterCol>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Get in touch
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                Innovation Campus, 100 Helix Blvd, San Francisco, CA 94016
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                hello@technike.ai
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                +1 (415) 555-0199
              </li>
            </ul>
            <div className="mt-5 flex gap-2">
              {[
                { Icon: Twitter, href: 'https://twitter.com/technike', label: 'Twitter' },
                { Icon: Linkedin, href: 'https://linkedin.com/company/technike', label: 'LinkedIn' },
                { Icon: Github, href: 'https://github.com/technike', label: 'GitHub' },
                { Icon: Youtube, href: 'https://youtube.com/@technike', label: 'YouTube' },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-background/40 text-foreground/70 transition-all hover:border-primary/50 hover:text-primary hover:glow-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Technike Innovations. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-muted-foreground">
            <Link href="/contact" className="hover:text-foreground">
              Privacy
            </Link>
            <Link href="/contact" className="hover:text-foreground">
              Terms
            </Link>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {title}
      </h4>
      <ul className="mt-4 space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        {children}
        <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
      </Link>
    </li>
  );
}
