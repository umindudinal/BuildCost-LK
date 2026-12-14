import React from 'react';

interface BrandMarkProps {
  size?: 'sm' | 'md';
}

export function BrandMark({ size = 'md' }: BrandMarkProps) {
  const boxSize = size === 'sm' ? 'h-6 w-6 rounded-md' : 'h-7 w-7 rounded-lg';
  const textSize = size === 'sm' ? 'text-sm' : 'text-[15px]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`inline-flex ${boxSize} items-center justify-center bg-zinc-900 text-white shadow-[0_1px_2px_rgba(0,0,0,0.16)]`}
        aria-hidden="true"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="2" y="2" width="5" height="5" rx="1" fill="currentColor" />
          <rect x="9" y="2" width="5" height="5" rx="1" fill="currentColor" fillOpacity="0.45" />
          <rect x="2" y="9" width="5" height="5" rx="1" fill="currentColor" fillOpacity="0.45" />
          <rect x="9" y="9" width="5" height="5" rx="1" fill="currentColor" />
        </svg>
      </span>
      <span className={`${textSize} font-semibold tracking-tight text-zinc-950`}>
        BuildCost
        <span className="ml-1 rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-normal text-zinc-600 ring-1 ring-inset ring-zinc-200/80">
          LK
        </span>
      </span>
    </span>
  );
}
