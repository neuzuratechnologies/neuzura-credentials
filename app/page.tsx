'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search, ShieldCheck, FileCheck2, Lock, Eye, BadgeCheck, ArrowRight, Sparkles, Building2, Cpu, Bot, Code2, FlaskConical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const VERIFY_URL_PATTERN = /^[A-Za-z0-9-]+$/;

export default function LandingPage() {
  const router = useRouter();
  const [credentialId, setCredentialId] = useState('');
  const [loading, setLoading] = useState(false);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = credentialId.trim().toUpperCase();
    if (!trimmed) {
      toast.error('Please enter a credential ID');
      return;
    }
    if (!VERIFY_URL_PATTERN.test(trimmed)) {
      toast.error('Credential ID can only contain letters, numbers, and hyphens');
      return;
    }
    setLoading(true);
    router.push(`/credential/${trimmed}`);
  };

  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
        <div className="absolute left-1/2 top-0 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-brand opacity-[0.07] blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 sm:py-32 lg:py-40">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-muted-foreground shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Official Credential Verification Platform
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6 font-display text-4xl font-bold tracking-tight text-foreground text-balance sm:text-5xl lg:text-6xl"
          >
            Verify credentials with
            <br />
            <span className="gradient-text">absolute trust</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground text-balance"
          >
            Neuzura Credentials powers tamper-proof digital certificates for programs,
            workshops, and internships. Enter a credential ID below to instantly verify
            its authenticity.
          </motion.p>

          {/* Search Credential */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-10 max-w-xl"
          >
            <form onSubmit={handleVerify} className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={credentialId}
                  onChange={(e) => setCredentialId(e.target.value)}
                  placeholder="Enter Credential ID (e.g. NZR-7D4K-PQ8M-X2LF)"
                  className="h-14 w-full rounded-xl border border-border bg-card pl-12 pr-4 text-sm font-medium text-foreground shadow-sm outline-none transition-all placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/20"
                  autoComplete="off"
                  spellCheck={false}
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="h-14 rounded-xl bg-gradient-brand px-8 text-base font-semibold shadow-lg shadow-primary/20 transition-all hover:shadow-xl hover:shadow-primary/30"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Verifying
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Verify
                    <ArrowRight className="h-4 w-4" />
                  </span>
                )}
              </Button>
            </form>
            <p className="mt-3 text-xs text-muted-foreground">
              Enter the full credential ID exactly as printed on your certificate. Verification is instant and private.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Neuzura Credentials */}
      <section className="border-b border-border/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              About Neuzura Credentials
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Neuzura Credentials is the official credential management and verification
              platform of Neuzura Technologies. It enables organizations to issue
              cryptographically secure, verifiable digital credentials — and enables anyone
              to verify their authenticity in seconds.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: 'Tamper-Proof',
                description: 'Every credential carries a unique, randomized ID that cannot be guessed or forged.',
              },
              {
                icon: Eye,
                title: 'Instant Verification',
                description: 'Anyone can verify a credential in real-time without an account or login.',
              },
              {
                icon: Lock,
                title: 'Privacy First',
                description: 'Public users can only verify by exact credential ID. No browsing, no listing.',
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-border bg-card p-8 shadow-sm transition-all hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <feature.icon className="h-6 w-6" strokeWidth={2} />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How Verification Works */}
      <section className="border-b border-border/60 bg-muted/20 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              How Verification Works
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Three simple steps. No account required.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              { step: '01', icon: FileCheck2, title: 'Enter Credential ID', description: 'Type the unique credential ID printed on the certificate.' },
              { step: '02', icon: Search, title: 'Click Verify', description: 'Our system instantly looks up the credential in the secure database.' },
              { step: '03', icon: BadgeCheck, title: 'View Result', description: 'See the full credential details with a verified badge, or a not-found message.' },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
                  <span className="font-display text-5xl font-bold text-primary/15">{item.step}</span>
                  <div className="mt-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <item.icon className="h-5 w-5" strokeWidth={2} />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Verify Credentials */}
      <section className="border-b border-border/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Why Verify Credentials
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Verification protects everyone — employers, institutions, and credential holders.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: ShieldCheck, title: 'Prevent Fraud', description: 'Stop forged certificates from passing as genuine.' },
              { icon: BadgeCheck, title: 'Build Trust', description: 'Employers can confidently hire verified talent.' },
              { icon: FileCheck2, title: 'Save Time', description: 'No manual email chains or phone calls to confirm.' },
              { icon: Lock, title: 'Protect Reputation', description: 'Safeguard the value of legitimately earned credentials.' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-brand text-white shadow-sm">
                  <item.icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <h3 className="mt-4 font-semibold text-foreground">{item.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Neuzura Technologies */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              About Neuzura Technologies
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Innovation across AI, Robotics, Software, and Research.
            </p>
          </div>

          <p className="mx-auto mt-8 max-w-3xl text-center text-base leading-relaxed text-muted-foreground">
            Neuzura Technologies is an innovation-driven organization committed to advancing
            technology through education, research, and real-world application. Our mission
            is to empower the next generation of technologists with industry-grade skills
            and verifiable achievements.
          </p>

          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Cpu, title: 'Innovation', description: 'Pushing boundaries with cutting-edge technology and creative problem-solving.' },
              { icon: Bot, title: 'AI', description: 'Advancing artificial intelligence through research and applied solutions.' },
              { icon: Code2, title: 'Software', description: 'Building robust, scalable software systems for the modern world.' },
              { icon: FlaskConical, title: 'Research', description: 'Driving forward-thinking research across multiple disciplines.' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-2xl border border-border bg-card p-6 text-center shadow-sm"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="h-6 w-6" strokeWidth={2} />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/">
                <Building2 className="mr-2 h-4 w-4" />
                Explore Upcoming Programs
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

