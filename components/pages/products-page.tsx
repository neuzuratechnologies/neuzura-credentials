'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, X, Check, ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/section-heading';
import { CTASection } from '@/components/cta-section';
import { products, type Product } from '@/lib/data/products';

export function ProductsPage() {
  const [selected, setSelected] = React.useState<Product | null>(null);

  return (
    <>
      <PageHero
        crumb="Products"
        eyebrow="Platforms"
        title={
          <>
            Products our partners{' '}
            <span className="text-gradient">deploy</span>
          </>
        }
        description="Turnkey platforms built from years of engineering across hundreds of engagements. Ship faster with technology that's already proven in the field."
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {products.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 0.1}>
                <button
                  onClick={() => setSelected(p)}
                  className="group block w-full overflow-hidden rounded-3xl border border-border/40 bg-card/40 text-left backdrop-blur-sm transition-colors hover:border-primary/40"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                          {p.category}
                        </span>
                        <h3 className="mt-1 font-display text-2xl font-bold text-white">
                          {p.name}
                        </h3>
                      </div>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-sm transition-all group-hover:bg-primary group-hover:text-primary-foreground">
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-sm font-medium text-foreground/90">
                      {p.tagline}
                    </p>
                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                      {p.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.specs.slice(0, 3).map((s) => (
                        <span
                          key={s.label}
                          className="rounded-full bg-muted/50 px-2.5 py-1 text-xs text-muted-foreground"
                        >
                          {s.label}: {s.value}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProductModal
        product={selected}
        onClose={() => setSelected(null)}
      />

      <CTASection
        title="Need a custom build?"
        description="Our products are production-ready, but we also build bespoke platforms for partners with unique requirements."
        primaryLabel="Talk to Us"
        secondaryLabel="See Our Work"
        secondaryHref="/portfolio"
      />
    </>
  );
}

function ProductModal({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const [tab, setTab] = React.useState<'specs' | 'features' | 'benefits'>(
    'specs'
  );

  React.useEffect(() => {
    if (product) {
      setTab('specs');
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [product]);

  const downloadBrochure = () => {
    if (!product) return;
    const content = `Technike Innovations\n${product.name}\n${product.tagline}\n\n${product.description}\n\nSpecifications:\n${product.specs
      .map((s) => `- ${s.label}: ${s.value}`)
      .join('\n')}\n\nFeatures:\n${product.features
      .map((f) => `- ${f}`)
      .join('\n')}\n\nBenefits:\n${product.benefits
      .map((b) => `- ${b}`)
      .join('\n')}\n`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${product.slug}-brochure.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {product && (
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
            className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-3xl border border-border/60 bg-card shadow-2xl"
          >
            <button
              aria-label="Close"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-sm transition-colors hover:bg-muted"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="max-h-[90vh] overflow-y-auto">
              <div className="relative aspect-[16/8] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {product.category}
                  </span>
                  <h2 className="mt-1 font-display text-3xl font-bold">
                    {product.name}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {product.tagline}
                  </p>
                </div>
              </div>

              <div className="p-6">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {product.description}
                </p>

                <div className="mt-6 flex gap-1 rounded-full bg-muted/40 p-1">
                  {(['specs', 'features', 'benefits'] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setTab(t)}
                      className={`flex-1 rounded-full px-4 py-2 text-sm font-medium capitalize transition-colors ${
                        tab === t
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div className="mt-6">
                  {tab === 'specs' && (
                    <div className="grid gap-3 sm:grid-cols-2">
                      {product.specs.map((s) => (
                        <div
                          key={s.label}
                          className="flex items-center justify-between rounded-xl border border-border/40 bg-background/40 p-4"
                        >
                          <span className="text-sm text-muted-foreground">
                            {s.label}
                          </span>
                          <span className="font-display text-sm font-semibold">
                            {s.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                  {tab === 'features' && (
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {product.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-start gap-2.5 rounded-xl border border-border/40 bg-background/40 p-4"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span className="text-sm text-foreground/90">{f}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {tab === 'benefits' && (
                    <ul className="space-y-3">
                      {product.benefits.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 rounded-xl border border-border/40 bg-background/40 p-4"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                            <ArrowUpRight className="h-3 w-3" />
                          </span>
                          <span className="text-sm text-foreground/90">{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <button
                  onClick={downloadBrochure}
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:glow-primary sm:w-auto"
                >
                  <Download className="h-4 w-4" />
                  Download Brochure
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
