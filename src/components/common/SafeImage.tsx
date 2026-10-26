import React, { useState } from 'react';
import { Sprout } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
  categoryTag?: string;
  priority?: boolean;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  aspectRatio = 'aspect-[16/10]',
  categoryTag,
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#163828]/10 ${aspectRatio} ${className}`}>
      {!hasError ? (
        <>
          {/* Subtle Skeleton Pulse while loading */}
          {!isLoaded && (
            <div className="absolute inset-0 bg-[#163828]/20 animate-pulse flex items-center justify-center">
              <Sprout className="w-8 h-8 text-[#1d5337]/40 animate-spin" style={{ animationDuration: '3s' }} />
            </div>
          )}
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover transition-all duration-700 ${
              isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
          />
        </>
      ) : (
        /* Graceful Botanical Fallback UI */
        <div className="absolute inset-0 bg-gradient-to-br from-[#163828] via-[#1A402E] to-[#06140F] p-6 flex flex-col justify-between text-white select-none">
          <div className="flex justify-between items-start">
            <span className="text-[10px] tracking-widest uppercase font-mono text-[#C49746]">
              {categoryTag || 'Kadiyam Nursery Stock'}
            </span>
            <Sprout className="w-5 h-5 text-emerald-400" />
          </div>

          <div>
            <div className="w-8 h-0.5 bg-[#C49746] mb-2" />
            <p className="font-serif-editorial text-sm font-semibold text-stone-100 line-clamp-2">
              {alt || 'Cultivated with Care in Kadiyam'}
            </p>
            <p className="text-[11px] text-stone-300 mt-0.5">Sri Gopala Krishna Nursery</p>
          </div>
        </div>
      )}
    </div>
  );
};
