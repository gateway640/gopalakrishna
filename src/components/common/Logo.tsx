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
  variant = 'light',
  className = '',
  showSubtitle = false,
  primaryTitle = 'Sri Gopala Krishna',
  descriptor = 'Kadiyam Nursery',
  size = 'md',
}) => {
  const isDarkSurface = variant === 'dark';
  const [imageError, setImageError] = useState(false);

  const heightClass = {
    sm: 'h-7 sm:h-8',
    md: 'h-8 sm:h-9',
    lg: 'h-10 sm:h-12',
  }[size];

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <div
        className={`relative flex items-center justify-center shrink-0 transition-colors duration-200 ${
          isDarkSurface
            ? 'bg-[#FAF8F4]/95 rounded-full px-3.5 py-1 shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_2px_6px_rgba(0,0,0,0.2)] ring-1 ring-white/40'
            : 'bg-white/95 rounded-lg px-2.5 py-0.5 border border-[#E3DFD4]'
        }`}
      >
        {!imageError ? (
          <img
            src="/logo.png"
            alt="Sri Gopala Krishna Nursery — Kadiyam Plants Nursery"
            className={`${heightClass} w-auto max-w-[145px] sm:max-w-[175px] object-contain`}
            onError={() => setImageError(true)}
            loading="eager"
            decoding="async"
          />
        ) : (
          <div className="flex items-center gap-1.5 py-0.5 px-1">
            <span className="font-serif-editorial font-bold text-[#D95D24] text-sm">
              Gopala Krishna
            </span>
            <span className="text-[11px] font-semibold text-[#4F8A2C] uppercase tracking-wider">
              Nursery
            </span>
          </div>
        )}
      </div>

      {showSubtitle && (
        <div className="hidden 2xl:flex flex-col text-left leading-tight">
          <span
            className={`font-serif-editorial text-[13px] font-semibold tracking-wide ${
              isDarkSurface ? 'text-[#FAF8F4]' : 'text-[#122B22]'
            }`}
          >
            {primaryTitle}
          </span>
          <span
            className={`text-[10px] font-medium tracking-[0.14em] uppercase ${
              isDarkSurface ? 'text-[#DFC07A]' : 'text-[#515E55]'
            }`}
          >
            {descriptor}
          </span>
        </div>
      )}
    </div>
  );
};
