'use client';

import { ReactNode } from 'react';
import { ThemeProvider } from '@/components/shared/theme-provider';
import { AuthProvider } from '@/features/auth/components/auth-provider';
import { Navbar } from '@/components/shared/navbar';
import { Footer } from '@/components/shared/footer';
import { Toaster } from '@/components/ui/sonner';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Navbar />
        <main className="min-h-[calc(100vh-4rem)]">{children}</main>
        <Footer />
        <Toaster />
      </AuthProvider>
    </ThemeProvider>
  );
}
