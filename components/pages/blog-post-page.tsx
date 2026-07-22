'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ChevronRight,
  ArrowLeft,
  ArrowUpRight,
  Clock,
  Calendar,
  Share2,
} from 'lucide-react';
import { ParticleField } from '@/components/particle-field';
import { AuroraBackground } from '@/components/aurora-background';
import { CTASection } from '@/components/cta-section';
import { Reveal } from '@/components/section-heading';
import { posts, type BlogPost } from '@/lib/data/blog';

export function BlogPostPage({ post }: { post: BlogPost }) {
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <article>
        {/* Header */}
        <section className="relative overflow-hidden pt-32 pb-12 sm:pt-40 sm:pb-16">
          <AuroraBackground />
          <ParticleField className="opacity-50" density={40} />
          <div className="pointer-events-none absolute inset-0 bg-grid bg-grid-fade opacity-40" />

          <div className="relative mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
            <motion.nav
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 flex items-center gap-1.5 text-sm text-muted-foreground"
            >
              <Link href="/" className="hover:text-foreground">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <Link href="/blog" className="hover:text-foreground">
                Blog
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="line-clamp-1 text-foreground/80">
                {post.title}
              </span>
            </motion.nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/40 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {post.category}
              </span>
              <h1 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                {post.title}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                {post.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="font-medium text-foreground/90">
                  {post.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  {post.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  {post.readTime}
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Cover image */}
        <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-border/40"
          >
            <img
              src={post.image}
              alt={post.title}
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>

        {/* Body */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
            <div className="space-y-6">
              {post.content.map((block, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5 }}
                >
                  {block.heading && (
                    <h2 className="mt-10 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                      {block.heading}
                    </h2>
                  )}
                  <p
                    className={
                      block.heading
                        ? 'mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg'
                        : 'text-base leading-relaxed text-muted-foreground sm:text-lg'
                    }
                  >
                    {block.body}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Share */}
            <div className="mt-12 flex items-center justify-between border-t border-border/40 pt-6">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to all articles
              </Link>
              <button className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/40 px-4 py-2 text-sm font-medium transition-colors hover:border-primary/50">
                <Share2 className="h-4 w-4" />
                Share
              </button>
            </div>
          </div>
        </section>
      </article>

      {/* Related */}
      <section className="border-y border-border/40 bg-background-secondary py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Keep reading
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="group block h-full overflow-hidden rounded-2xl border border-border/40 bg-card/40 backdrop-blur-sm transition-colors hover:border-primary/40"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-background/80 px-2.5 py-1 text-xs font-medium backdrop-blur-sm">
                      {p.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-base font-semibold leading-snug">
                      {p.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                      {p.excerpt}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
                      Read
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
