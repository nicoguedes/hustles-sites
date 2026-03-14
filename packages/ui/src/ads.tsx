'use client';

import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    adsbygoogle: Array<Record<string, unknown>>;
  }
}

interface AdSlotProps {
  adSlot: string;
  adClient: string;
  format?: 'auto' | 'rectangle' | 'horizontal' | 'vertical';
  className?: string;
  responsive?: boolean;
}

export function AdSlot({ adSlot, adClient, format = 'auto', className = '', responsive = true }: AdSlotProps) {
  const adRef = useRef<HTMLModElement>(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense not loaded yet
    }
  }, []);

  return (
    <div className={`ad-container ${className}`}>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={adClient}
        data-ad-slot={adSlot}
        data-ad-format={format}
        data-full-width-responsive={responsive ? 'true' : 'false'}
      />
    </div>
  );
}

export function AdBanner({ adSlot, adClient, className = '' }: Omit<AdSlotProps, 'format'>) {
  return (
    <div className={`w-full max-w-4xl mx-auto my-6 min-h-[90px] ${className}`}>
      <AdSlot adSlot={adSlot} adClient={adClient} format="horizontal" />
    </div>
  );
}

export function AdSidebar({ adSlot, adClient, className = '' }: Omit<AdSlotProps, 'format'>) {
  return (
    <div className={`w-full min-h-[250px] ${className}`}>
      <AdSlot adSlot={adSlot} adClient={adClient} format="vertical" />
    </div>
  );
}

export function AdInContent({ adSlot, adClient, className = '' }: Omit<AdSlotProps, 'format'>) {
  return (
    <div className={`w-full max-w-2xl mx-auto my-8 min-h-[250px] ${className}`}>
      <AdSlot adSlot={adSlot} adClient={adClient} format="rectangle" />
    </div>
  );
}

export function AdPlaceholder({ type = 'banner', label }: { type?: 'banner' | 'sidebar' | 'in-content'; label?: string }) {
  const heights: Record<string, string> = {
    banner: 'h-[90px]',
    sidebar: 'h-[250px]',
    'in-content': 'h-[250px]',
  };

  return (
    <div
      className={`w-full ${heights[type]} bg-gray-100 dark:bg-gray-800 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg flex items-center justify-center text-gray-400 dark:text-gray-500 text-sm my-4`}
    >
      {label || `Ad Space (${type})`}
    </div>
  );
}
