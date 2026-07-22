'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Search } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/section-heading';
import { CTASection } from '@/components/cta-section';
import { posts, blogCategories } from '@/lib/data/blog';
import { cn } from '@/lib/utils';

export function BlogPage() {
  const [active, setActive] = React.useState<(typeof blogCategories)[number]>(
    'All'
  );
  const [query, setQuery] = React.useState('');

  const filtered = posts.filter((p) => {
    const matchesCat = active === 'All' || p.category === active;
    const matchesQuery =
      !query ||
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <>
      <PageHero
        crumb="Blog"
        eyebrow="Insights"
        title={
          <>
            From the <span className="text-gradient">edge</span> and the lab
          </>
        }
        description="Field notes, engineering thinking, and research from the teams building the systems that run the physical world."
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          {/* Controls */}
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-2">
                {blogCategories.map((c) => (
                  <button
                    key={c}
                    onClick={() => setActive(c)}
                    className={cn(
                      'rounded-full px-4 py-2 text-sm font-medium transition-all',
                      active === c
                        ? 'bg-primary text-primary-foreground'
                        : 'border border-border/60 bg-background/40 text-muted-foreground hover:border-primary/50 hover:text-foreground'
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 rounded-full border border-border/60 bg-background/40 px-4 py-2">
                <Search className="h-4 w-4 text-muted-foreground" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search articles..."
                  className="w-44 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
              </div>
            </div>
          </Reveal>

          <motion.div layout className="mt-10">
            <AnimatePresence mode="popLayout">
              {filtered.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-2xl border border-border/40 bg-card/40 p-12 text-center"
                >
                  <p className="text-muted-foreground">
                    No articles match your search. Try a different term or
                    category.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="list"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {featured && (
                    <Reveal>
                      <Link
                        href={`/blog/${featured.slug}`}
                        className="group mb-8 grid overflow-hidden rounded-3xl border border-border/40 bg-card/40 backdrop-blur-sm transition-colors hover:border-primary/40 lg:grid-cols-2"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
                          <img
                            src={featured.image}
                            alt={featured.title}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            loading="lazy"
                          />
                          <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                            Featured
                          </span>
                        </div>
                        <div className="flex flex-col justify-center p-8">
                          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                            {featured.category}
                          </span>
                          <h2 className="mt-2 font-display text-2xl font-bold leading-tight sm:text-3xl">
                            {featured.title}
                          </h2>
                          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                            {featured.excerpt}
                          </p>
                          <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                            <span>{featured.author}</span>
                            <span>·</span>
                            <span>{featured.date}</span>
                            <span>·</span>
                            <span>{featured.readTime}</span>
                          </div>
                          <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                            Read article
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </Link>
                    </Reveal>
                  )}

                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {rest.map((post, i) => (
                      <motion.div
                        key={post.slug}
                        layout
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -16 }}
                        transition={{ duration: 0.25, delay: (i % 3) * 0.06 }}
                      >
                        <Link
                          href={`/blog/${post.slug}`}
                          className="group block h-full overflow-hidden rounded-2xl border border-border/40 bg-card/40 backdrop-blur-sm transition-colors hover:border-primary/40"
                        >
                          <div className="relative aspect-[16/10] overflow-hidden">
                            <img
                              src={post.image}
                              alt={post.title}
                              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                              loading="lazy"
                            />
                            <span className="absolute left-3 top-3 rounded-full bg-background/80 px-2.5 py-1 text-xs font-medium backdrop-blur-sm">
                              {post.category}
                            </span>
                          </div>
                          <div className="p-5">
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <span>{post.date}</span>
                              <span>·</span>
                              <span>{post.readTime}</span>
                            </div>
                            <h3 className="mt-2 font-display text-base font-semibold leading-snug">
                              {post.title}
                            </h3>
                            <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                              {post.excerpt}
                            </p>
                            <p className="mt-3 text-xs text-muted-foreground">
                              {post.author}
                            </p>
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <CTASection
        title="Want our thinking in your inbox?"
        description="Subscribe to our newsletter for engineering insights and research notes — roughly twice a month, no fluff."
        primaryLabel="Subscribe"
        primaryHref="/contact"
        secondaryLabel="Explore Services"
      />
    </>
  );
}
