'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonials } from '@/lib/data/testimonials';
import { cn } from '@/lib/utils';

export function TestimonialSlider() {
  const [index, setIndex] = React.useState(0);
  const [dir, setDir] = React.useState(1);
  const count = testimonials.length;

  const go = React.useCallback(
    (next: number) => {
      setDir(next > index || (index === count - 1 && next === 0) ? 1 : -1);
      setIndex((next + count) % count);
    },
    [index, count]
  );

  React.useEffect(() => {
    const t = setInterval(() => go(index + 1), 7000);
    return () => clearInterval(t);
  }, [index, go]);

  const t = testimonials[index];

  return (
    <div className="relative mx-auto max-w-4xl">
      <div className="relative min-h-[280px] sm:min-h-[240px]">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={index}
            custom={dir}
            initial={{ opacity: 0, x: dir * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -40 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="glass rounded-3xl p-8 sm:p-10"
          >
            <Quote className="h-8 w-8 text-primary/40" />
            <blockquote className="mt-5 text-lg leading-relaxed text-foreground/90 sm:text-xl">
              {t.quote}
            </blockquote>
            <div className="mt-6 flex items-center gap-4">
              <img
                src={t.image}
                alt={t.author}
                className="h-12 w-12 rounded-full object-cover ring-2 ring-primary/20"
                loading="lazy"
              />
              <div>
                <div className="font-semibold">{t.author}</div>
                <div className="text-sm text-muted-foreground">
                  {t.role}, {t.company}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <div className="flex gap-1.5">
          {testimonials.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => go(i)}
              className={cn(
                'h-1.5 rounded-full transition-all',
                i === index
                  ? 'w-8 bg-primary'
                  : 'w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/50'
              )}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            aria-label="Previous"
            onClick={() => go(index - 1)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-background/40 transition-colors hover:border-primary/50 hover:text-primary"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            aria-label="Next"
            onClick={() => go(index + 1)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-background/40 transition-colors hover:border-primary/50 hover:text-primary"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
