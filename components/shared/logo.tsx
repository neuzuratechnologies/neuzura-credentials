import { cn } from '@/lib/utils';
import { ShieldCheck } from 'lucide-react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function Logo({ className, showText = true, size = 'md' }: LogoProps) {
  const iconSize = size === 'sm' ? 'h-7 w-7' : size === 'lg' ? 'h-11 w-11' : 'h-9 w-9';
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-xl' : 'text-lg';
  const iconInner = size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-6 w-6' : 'h-5 w-5';

  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <div
        className={cn(
          'relative flex items-center justify-center rounded-xl bg-gradient-brand text-white shadow-lg shadow-primary/20',
          iconSize
        )}
      >
        <ShieldCheck className={iconInner} strokeWidth={2.5} />
      </div>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className={cn('font-bold tracking-tight text-foreground', textSize)}>
            Neuzura
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-muted-foreground">
            Credentials
          </span>
        </div>
      )}
    </div>
  );
}
