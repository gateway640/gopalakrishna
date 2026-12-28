import React, { useState } from 'react';
import { Sprout } from 'lucide-react';

export const toWebpSrc = (src: string): string | null => {
  if (!src) return null;
  if (/^\/(?:nursery|team)\/.+\.(?:jpg|jpeg|png)$/i.test(src)) {
    return src.replace(/\.(?:jpg|jpeg|png)$/i, '.webp');
  }
  return null;
};

export interface PictureImgProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  pictureClassName?: string;
}

/**
 * Serves optimized WebP siblings for local nursery/team imagery with automatic
 * fallback to the canonical JPG/PNG asset for maximum compatibility and LCP speed.
 */
export const PictureImg: React.FC<PictureImgProps> = ({
  src,
  alt,
  pictureClassName = 'contents',
  decoding = 'async',
  ...imgProps
}) => {
  const webpSrc = toWebpSrc(src);

  if (!webpSrc) {
    return <img src={src} alt={alt} decoding={decoding} {...imgProps} />;
  }

  return (
    <picture className={pictureClassName}>
      <source srcSet={webpSrc} type="image/webp" />
      <img src={src} alt={alt} decoding={decoding} {...imgProps} />
    </picture>
  );
};

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
  categoryTag?: string;
  priority?: boolean;
  width?: number;
  height?: number;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  aspectRatio = 'aspect-[16/10]',
  categoryTag,
  priority = false,
  width,
  height,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#163828]/10 ${aspectRatio} ${className}`}>
      {!hasError ? (
        <PictureImg
          src={src}
          alt={alt}
          width={width}
          height={height}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover transition-transform duration-500"
        />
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
            <p className="text-[11px] text-stone-300 mt-0.5">Gopala Krishna Nursery</p>
          </div>
        </div>
      )}
    </div>
  );
};
