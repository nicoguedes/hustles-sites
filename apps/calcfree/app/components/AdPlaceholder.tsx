'use client';

interface AdPlaceholderProps {
  className?: string;
  format?: 'banner' | 'rectangle' | 'sidebar';
}

const sizes: Record<string, string> = {
  banner: 'h-24 w-full',
  rectangle: 'h-64 w-full',
  sidebar: 'h-[600px] w-full',
};

export function AdPlaceholder({ className = '', format = 'rectangle' }: AdPlaceholderProps) {
  return (
    <div className={`ad-placeholder ${sizes[format]} ${className}`}>
      <span>Ad Space</span>
    </div>
  );
}
