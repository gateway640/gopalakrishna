import React, { useState } from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
  showSubtitle?: boolean;
  primaryTitle?: string;
  descriptor?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  className = '',
  showSubtitle = true,
  primaryTitle = 'Kadiyam',
  descriptor = 'Plants Nursery',
  size = 'md',
}) => {
  const isDark = variant === 'dark';
  const [imageError, setImageError] = useState(false);

  // Height mappings based on size
  const heightClass = {
    sm: 'h-6 sm:h-7',
    md: 'h-7 sm:h-8',
    lg: 'h-9 sm:h-11',
  }[size];

  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* Official Brand Logo Badge */}
      <div 
        className={`relative flex items-center justify-center shrink-0 rounded-xl transition-all duration-300 ${
          isDark 
            ? 'bg-[#FAF8F5] px-2.5 py-1 sm:px-3 sm:py-1.5 shadow-sm border border-white/25 group-hover:border-[#D5E6A2]/60 group-hover:shadow-md' 
            : 'bg-[#FAF8F5] px-2.5 py-1 sm:px-3 sm:py-1.5 shadow-sm border border-stone-200'
        }`}
      >
        {!imageError ? (
          <img
            src="/logo.png"
            alt="Sri Gopala Krishna Nursery — Kadiyam Wholesale Plants Nursery"
            className={`${heightClass} w-auto max-w-[130px] sm:max-w-[165px] md:max-w-[185px] object-contain transition-transform duration-300 group-hover:scale-[1.02]`}
            onError={() => setImageError(true)}
            loading="eager"
            decoding="async"
          />
        ) : (
          /* Graceful fallback if image unavailable */
          <div className="flex items-center gap-1.5 py-0.5">
            <span className="font-serif-editorial font-bold text-[#EA580C] text-sm tracking-wide">
              Gopala
            </span>
            <span className="font-serif-editorial font-bold text-[#5F9E34] text-sm tracking-wide">
              Krishna
            </span>
            <span className="text-[10px] font-bold text-[#20271F] uppercase tracking-wider">
              Nursery
            </span>
          </div>
        )}
      </div>

      {/* Contextual Wholesale Nursery Descriptor (Desktop Editorial Tag) */}
      {showSubtitle && (
        <div className="hidden 2xl:flex flex-col text-left pl-1 leading-none">
          <span
            className={`font-serif-editorial text-[13px] font-bold tracking-[0.08em] uppercase ${
              isDark ? 'text-[#F4F1E7]' : 'text-[#102F25]'
            }`}
          >
            {primaryTitle}
          </span>
          <span
            className={`text-[8.5px] font-semibold tracking-[0.2em] uppercase mt-0.5 ${
              isDark ? 'text-[#D5E6A2]' : 'text-[#617D45]'
            }`}
          >
            {descriptor}
          </span>
        </div>
      )}
    </div>
  );
};
