'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Search,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { nav } from '@/lib/site';
import { ThemeToggle } from '@/components/theme-toggle';
import { servicesMega } from '@/lib/data/services';

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [mega, setMega] = React.useState<string | null>(null);
  const [searchOpen, setSearchOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    setOpen(false);
    setMega(null);
  }, [pathname]);

  React.useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled
            ? 'border-b border-border/60 bg-background/70 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        )}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:h-18 lg:px-8">
          <Link
            href="/"
            className="group flex items-center gap-2.5"
            aria-label="Technike Innovations home"
          >
            <Logo />
            <span className="font-display text-[17px] font-bold tracking-tight">
              Technike
              <span className="text-gradient"> Innovations</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);
              const hasMega = item.href === '/services';
              return (
                <li
                  key={item.href}
                  onMouseEnter={() => setMega(hasMega ? item.href : null)}
                  onMouseLeave={() => setMega(null)}
                  className="relative"
                >
                  <Link
                    href={item.href}
                    className={cn(
                      'flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
                      active
                        ? 'text-primary'
                        : 'text-foreground/70 hover:text-foreground'
                    )}
                  >
                    {item.label}
                    {hasMega && (
                      <ChevronDown
                        className={cn(
                          'h-3.5 w-3.5 transition-transform',
                          mega === item.href && 'rotate-180'
                        )}
                      />
                    )}
                  </Link>
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 -bottom-px h-px bg-gradient-to-r from-transparent via-primary to-transparent"
                    />
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              aria-label="Search"
              onClick={() => setSearchOpen((s) => !s)}
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-background/40 text-foreground/80 transition-all hover:border-primary/50 hover:text-primary sm:inline-flex"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>
            <ThemeToggle />
            <Link
              href="/contact"
              className="group hidden items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:shadow-primary/40 hover:glow-primary sm:inline-flex"
            >
              Get Started
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <button
              aria-label="Menu"
              onClick={() => setOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-background/40 text-foreground lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mega === '/services' && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-x-0 top-full hidden lg:block"
              onMouseEnter={() => setMega('/services')}
              onMouseLeave={() => setMega(null)}
            >
              <div className="mx-auto max-w-7xl px-8">
                <div className="glass-strong overflow-hidden rounded-2xl p-2 shadow-2xl">
                  <div className="grid grid-cols-3 gap-1 p-2">
                    {servicesMega.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-primary/10"
                      >
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <s.icon className="h-4.5 w-4.5" />
                        </span>
                        <span className="min-w-0">
                          <span className="flex items-center gap-1 text-sm font-semibold">
                            {s.title}
                            <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                          </span>
                          <span className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                            {s.tagline}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/services"
                    className="flex items-center justify-between rounded-xl bg-muted/40 px-4 py-3 text-sm font-medium transition-colors hover:bg-muted"
                  >
                    View all services
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex h-16 items-center justify-between px-5">
              <Link href="/" className="flex items-center gap-2.5">
                <Logo />
                <span className="font-display text-[17px] font-bold">
                  Technike<span className="text-gradient"> Innovations</span>
                </span>
              </Link>
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/60"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <motion.ul
              className="flex flex-col gap-1 px-5 py-6"
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.05 } },
              }}
            >
              {nav.map((item) => {
                const active =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href);
                return (
                  <motion.li
                    key={item.href}
                    variants={{
                      hidden: { opacity: 0, x: -16 },
                      visible: { opacity: 1, x: 0 },
                    }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        'flex items-center justify-between rounded-2xl px-4 py-4 text-lg font-medium transition-colors',
                        active
                          ? 'bg-primary/10 text-primary'
                          : 'text-foreground/80 hover:bg-muted'
                      )}
                    >
                      {item.label}
                      <ArrowUpRight className="h-5 w-5 opacity-40" />
                    </Link>
                  </motion.li>
                );
              })}
              <motion.li
                variants={{
                  hidden: { opacity: 0, x: -16 },
                  visible: { opacity: 1, x: 0 },
                }}
                className="mt-4"
              >
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 rounded-2xl bg-primary px-4 py-4 text-base font-semibold text-primary-foreground"
                >
                  Get Started
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[55] bg-background/80 backdrop-blur-xl"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="mx-auto mt-24 max-w-2xl px-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="glass-strong rounded-2xl p-4 shadow-2xl">
                <div className="flex items-center gap-3">
                  <Search className="h-5 w-5 text-muted-foreground" />
                  <input
                    autoFocus
                    placeholder="Search services, products, articles..."
                    className="flex-1 bg-transparent text-lg outline-none placeholder:text-muted-foreground"
                  />
                  <button
                    onClick={() => setSearchOpen(false)}
                    className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground"
                  >
                    ESC
                  </button>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 border-t border-border/50 pt-4">
                  {['AI', 'Robotics', 'Computer Vision', 'IoT', 'Automation'].map(
                    (t) => (
                      <Link
                        key={t}
                        href="/services"
                        onClick={() => setSearchOpen(false)}
                        className="rounded-full bg-muted/60 px-3 py-1 text-xs text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                      >
                        {t}
                      </Link>
                    )
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Logo() {
  return (
    <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-navy via-navy-light to-navy shadow-md ring-1 ring-electric/30">
      <svg viewBox="0 0 100 100" className="h-5.5 w-5.5" aria-hidden>
        <path
          d="M30 68 L50 28 L70 68 M38 56 L62 56"
          stroke="url(#lg)"
          strokeWidth="9"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  );
}
