import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
  showSubtitle?: boolean;
  primaryTitle?: string;
  descriptor?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'light',
  className = '',
  showSubtitle = true,
  primaryTitle = 'KADIYAM',
  descriptor = 'PLANTS NURSERY',
}) => {
  const isDark = variant === 'dark';

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Authentic Nursery Botanical Icon Emblem (Triple Leaf Silhouette) */}
      <div className="relative flex items-center justify-center shrink-0">
        <svg
          width="36"
          height="36"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="transition-transform duration-300 group-hover:scale-105"
        >
          {/* Left Arching Botanical Leaf */}
          <path
            d="M32 46C24 40 12 34 14 18C28 18 32 34 32 46Z"
            fill={isDark ? '#D5E6A2' : '#617D45'}
            opacity="0.9"
          />
          {/* Right Arching Botanical Leaf */}
          <path
            d="M32 46C40 40 52 34 50 18C36 18 32 34 32 46Z"
            fill={isDark ? '#A6C868' : '#1E4E3B'}
            opacity="0.95"
          />
          {/* Center Tall Upright Leaf */}
          <path
            d="M32 50C32 34 27 18 32 10C37 18 32 34 32 50Z"
            fill={isDark ? '#F4F1E7' : '#C49746'}
          />
          {/* Base Stem Accent */}
          <path
            d="M32 50V56"
            stroke={isDark ? '#D5E6A2' : '#C49746'}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col text-left">
        <span
          className={`font-serif-editorial text-[16px] sm:text-[18px] font-bold tracking-[0.12em] uppercase leading-tight ${
            isDark ? 'text-[#F4F1E7]' : 'text-[#102F25]'
          }`}
        >
          {primaryTitle}
        </span>
        {showSubtitle && (
          <span
            className={`text-[9px] sm:text-[10px] font-semibold tracking-[0.22em] uppercase leading-tight mt-0.5 ${
              isDark ? 'text-[#D5E6A2]' : 'text-[#617D45]'
            }`}
          >
            {descriptor}
          </span>
        )}
      </div>
    </div>
  );
};
