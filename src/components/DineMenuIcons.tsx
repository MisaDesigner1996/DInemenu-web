import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export function DineMenuIconMark({
  size = 28,
  variant = 'green',
}: {
  size?: number;
  variant?: 'green' | 'dark-badge';
}) {
  if (variant === 'dark-badge') {
    return (
      <div className="relative inline-flex items-center justify-center w-11 h-11 rounded-[12px] bg-[#0D0D0D] shadow-sm">
        <svg width={24} height={24} viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M50 10C27.9086 10 10 27.9086 10 50C10 72.0914 27.9086 90 50 90C70.64 90 87.63 74.38 89.78 54.3H57.5C54.9 60.1 48.2 63.2 42.3 61.5C35.8 59.6 32 53.6 32 50C32 46.4 35.8 40.4 42.3 38.5C48.2 36.8 54.9 39.9 57.5 45.7H89.78C87.63 25.62 70.64 10 50 10Z"
            fill="#FFFFFF"
          />
        </svg>
        <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-white text-[#01A369] border border-[#01A369]/30 flex items-center justify-center text-[10px] font-bold leading-none shadow-xs">
          +
        </span>
      </div>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M50 6C25.6995 6 6 25.6995 6 50C6 74.3005 25.6995 94 50 94C72.704 94 91.393 76.818 93.758 54.73H58.25C55.39 61.11 48.02 64.52 41.53 62.65C34.38 60.56 30.2 53.96 30.2 50C30.2 46.04 34.38 39.44 41.53 37.35C48.02 35.48 55.39 38.89 58.25 45.27H93.758C91.393 23.182 72.704 6 50 6Z"
        fill="#01A369"
      />
    </svg>
  );
}

export function DineMenuWordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 select-none ${className}`}>
      <DineMenuIconMark size={24} />
      <span className="font-display tracking-[-0.02em] text-[17px] leading-none text-[#01A369]">
        <span className="font-normal">DINE</span>
        <span className="font-extrabold">MENU</span>
      </span>
    </span>
  );
}

export function ActionPillButton({
  label,
  onClick,
  variant = 'black',
  href,
}: {
  label: string;
  onClick?: () => void;
  variant?: 'white' | 'black';
  href?: string;
}) {
  const isWhite = variant === 'white';
  const baseClass = isWhite
    ? 'bg-white text-[#0A0A0A] hover:bg-neutral-50 shadow-[0_6px_24px_rgba(0,0,0,0.08)]'
    : 'bg-[#0A0A0A] text-white hover:bg-[#1F1F1F] shadow-[0_6px_20px_rgba(0,0,0,0.12)]';

  const circleClass = isWhite
    ? 'bg-[#F3F4F6] text-[#0A0A0A] group-hover:bg-[#01A369] group-hover:text-white'
    : 'bg-white text-[#0A0A0A] group-hover:bg-[#01A369] group-hover:text-white';

  const content = (
    <>
      <span className="whitespace-nowrap shrink-0">{label}</span>
      <span
        className={`w-7 h-7 rounded-full inline-flex items-center justify-center transition-colors duration-200 ${circleClass}`}
      >
        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={`group inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full text-[13.5px] font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${baseClass}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full text-[13.5px] font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${baseClass}`}
    >
      {content}
    </button>
  );
}
