'use client';

import * as React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  const isDark = theme === 'dark';

  return (
    <button
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="group relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-background/40 text-foreground/80 transition-all hover:border-primary/50 hover:text-primary hover:glow-primary"
    >
      {mounted ? (
        <Sun
          className={`h-[18px] w-[18px] transition-all duration-500 ${
            isDark ? 'rotate-0 scale-100' : '-rotate-90 scale-0 absolute'
          }`}
        />
      ) : null}
      {mounted ? (
        <Moon
          className={`h-[18px] w-[18px] transition-all duration-500 ${
            isDark ? 'rotate-90 scale-0 absolute' : 'rotate-0 scale-100'
          }`}
        />
      ) : null}
      <span className="sr-only">Toggle theme</span>
    </button>
  );
}
