'use client';

import { useEffect, useState } from 'react';
import { generateQrDataUrl } from '@/lib/qr';
import { cn } from '@/lib/utils';

interface QrCodeProps {
  value: string;
  size?: number;
  className?: string;
}

export function QrCode({ value, size = 200, className }: QrCodeProps) {
  const [dataUrl, setDataUrl] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    generateQrDataUrl(value, size)
      .then((url) => { if (active) setDataUrl(url); })
      .catch(() => {});
    return () => { active = false; };
  }, [value, size]);

  if (!dataUrl) {
    return (
      <div
        className={cn('animate-pulse rounded-lg bg-muted', className)}
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={dataUrl}
      alt="QR Code"
      width={size}
      height={size}
      className={cn('rounded-lg', className)}
    />
  );
}
