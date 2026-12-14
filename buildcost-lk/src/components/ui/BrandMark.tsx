import React from 'react';

interface BrandMarkProps {
  size?: 'sm' | 'md';
}

export function BrandMark({ size = 'md' }: BrandMarkProps) {
  const boxSize = size === 'sm' ? 'h-6 w-6 rounded' : 'h-7 w-7 rounded-md';
  const textSize = size === 'sm' ? 'text-sm' : 'text-[15px]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`inline-flex ${boxSize} items-center justify-center bg-[#0f2942] text-white shadow-[0_1px_2px_rgba(15,41,66,0.2)]`}
        aria-hidden="true"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2.5 13.5V2.5H8.5V7.5H13.5V13.5H2.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <rect x="10.25" y="2.25" width="3.5" height="3.5" rx="0.5" fill="#d97706" />
        </svg>
      </span>
      <span className={`${textSize} font-semibold tracking-tight text-[#0f2942]`}>
        BuildCost
        <span className="ml-1.5 rounded border border-[#dcd8cf] bg-[#f7f6f3] px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-normal text-slate-600">
          LK
        </span>
      </span>
    </span>
  );
}
