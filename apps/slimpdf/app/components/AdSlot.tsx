interface AdSlotProps {
  className?: string;
  format?: 'banner' | 'rectangle' | 'sidebar';
}

export default function AdSlot({ className = '', format = 'banner' }: AdSlotProps) {
  const heights: Record<string, string> = {
    banner: 'h-[90px]',
    rectangle: 'h-[250px]',
    sidebar: 'h-[600px]',
  };

  return (
    <div className={`ad-slot ${heights[format]} ${className}`}>
      <span>Ad Space</span>
    </div>
  );
}
