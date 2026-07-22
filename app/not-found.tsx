'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Compass, Home, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/shared/logo';

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">
      <div className="text-center">
        <div className="mb-8 flex justify-center">
          <Logo size="lg" showText={false} />
        </div>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-7xl font-bold tracking-tight text-foreground sm:text-8xl"
        >
          <span className="gradient-text">404</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-4 text-xl font-semibold text-foreground"
        >
          Page not found
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-2 max-w-md text-sm text-muted-foreground"
        >
          The page you are looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button asChild className="bg-gradient-brand">
            <Link href="/">
              <Home className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/">
              <Search className="mr-2 h-4 w-4" />
              Verify a Credential
            </Link>
          </Button>
        </motion.div>
        <div className="mt-12 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Compass className="h-3.5 w-3.5" />
          <span>Neuzura Credentials</span>
        </div>
      </div>
    </div>
  );
}
