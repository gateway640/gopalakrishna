import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
  showSubtitle?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'light',
  className = '',
  showSubtitle = true,
}) => {
  const isDark = variant === 'dark';

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Authentic Nursery Botanical Icon Emblem */}
      <div className="relative flex items-center justify-center shrink-0">
        <svg
          width="42"
          height="42"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="transition-transform duration-300 group-hover:scale-105"
        >
          {/* Outer Sun / Heritage Arc */}
          <circle
            cx="50"
            cy="50"
            r="46"
            stroke={isDark ? '#2D7A4C' : '#C49746'}
            strokeWidth="2.5"
            strokeDasharray="4 2"
            opacity="0.6"
          />
          {/* Inner Solid Ring */}
          <circle
            cx="50"
            cy="50"
            r="41"
            fill={isDark ? '#0E241A' : '#163828'}
            stroke={isDark ? '#C49746' : '#2D7A4C'}
            strokeWidth="1.5"
          />
          
          {/* Central Godavari Sprouting Palm & Leaf Motif */}
          <path
            d="M50 82V32"
            stroke="#C49746"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Left Arching Leaf */}
          <path
            d="M50 62C40 60 26 50 24 35C38 35 48 48 50 62Z"
            fill="#4ADE80"
            opacity="0.9"
          />
          {/* Right Arching Leaf */}
          <path
            d="M50 54C60 52 74 42 76 27C62 27 52 40 50 54Z"
            fill="#22C55E"
            opacity="0.95"
          />
          {/* Top Sprout / Palm Crown */}
          <path
            d="M50 42C44 32 36 24 40 16C48 20 50 30 50 42Z"
            fill="#86EFAC"
          />
          <path
            d="M50 42C56 32 64 24 60 16C52 20 50 30 50 42Z"
            fill="#4ADE80"
          />

          {/* Root Base Arc */}
          <path
            d="M32 80C42 84 58 84 68 80"
            stroke="#C49746"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col text-left">
        <span
          className={`font-brand-display text-sm sm:text-base font-bold tracking-tight leading-none ${
            isDark ? 'text-white' : 'text-[#0F2D24]'
          }`}
          style={{ letterSpacing: '0.03em' }}
        >
          SRI GOPALA KRISHNA
        </span>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span
            className="text-[9px] sm:text-[11px] font-bold tracking-widest uppercase text-[#B86B45]"
            style={{ letterSpacing: '0.12em' }}
          >
            Nursery
          </span>
          {showSubtitle && (
            <>
              <span className={isDark ? 'text-emerald-400/60 text-[9px]' : 'text-stone-400 text-[9px]'}>·</span>
              <span
                className={`text-[8.5px] sm:text-[9.5px] font-medium tracking-wider uppercase ${
                  isDark ? 'text-stone-300' : 'text-[#536259]'
                }`}
              >
                Kadiyam Plants
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
