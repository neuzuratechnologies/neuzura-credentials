'use client';

import * as React from 'react';

/** Soft animated gradient orbs that drift slowly. Purely decorative. */
export function AuroraBackground({ className = '' }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <div className="absolute -left-[20%] top-[-10%] h-[55vh] w-[55vh] rounded-full bg-primary/20 blur-[120px] animate-pulse-glow" />
      <div
        className="absolute right-[-15%] top-[10%] h-[45vh] w-[45vh] rounded-full bg-cyan/20 blur-[120px] animate-pulse-glow"
        style={{ animationDelay: '1.5s' }}
      />
      <div
        className="absolute bottom-[-20%] left-[30%] h-[50vh] w-[50vh] rounded-full bg-accent/15 blur-[140px] animate-pulse-glow"
        style={{ animationDelay: '3s' }}
      />
    </div>
  );
}

/** Subtle mouse-tracking spotlight that follows the cursor inside its parent. */
export function SpotLight({ className = '' }: { className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [pos, setPos] = React.useState({ x: 50, y: 50, active: false });

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      setPos({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
        active: true,
      });
    };
    const onLeave = () => setPos((p) => ({ ...p, active: false }));
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`pointer-events-none absolute inset-0 ${className}`}
      aria-hidden
    >
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(600px circle at ${pos.x}% ${pos.y}%, hsl(var(--primary) / 0.10), transparent 40%)`,
        }}
      />
    </div>
  );
}
