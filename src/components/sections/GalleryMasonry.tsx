import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GALLERY_ITEMS } from '../../data/nurseryData';
import { GalleryItem } from '../../types';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import { PictureImg } from '../common/SafeImage';

const FILTER_TABS: ('All' | GalleryItem['category'])[] = [
  'All',
  'Nursery',
  'Plants',
  'Landscaping',
  'Wholesale Supply',
  'Projects',
  'Plant Collections',
];

export const GalleryMasonry: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryItem['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const visibleItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const openLightbox = (idx: number) => {
    setIsZoomed(false);
    setLightboxIndex(idx);
  };

  const closeLightbox = useCallback(() => {
    setIsZoomed(false);
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setIsZoomed(false);
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setIsZoomed(false);
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeLightboxItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] || null : null;

  return (
    <section
      id="gallery"
      className="py-20 lg:py-28 bg-[#F2EEE4] text-[#1C241E] border-b border-[#E3DFD4]"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Category Filter Strip */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F8A2C] mb-3">
              Nursery &amp; Landscape Showcase
            </p>
            <h2
              className="font-serif-editorial font-semibold text-[#122B22] leading-[1.15]"
              style={{ fontSize: 'clamp(1.95rem, 3.6vw, 3rem)' }}
            >
              Inside Our Nursery &amp; Projects
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery images by category"
            className="flex flex-wrap gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = selectedCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setSelectedCategory(tab);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#122B22] text-[#FAF8F4]'
                      : 'bg-[#FAF8F4] text-[#515E55] hover:text-[#122B22] border border-[#E3DFD4]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Masonry-Style Columns Layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openLightbox(idx)}
              className="group relative break-inside-avoid w-full text-left overflow-hidden rounded-2xl bg-[#122B22] block cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F8A2C]"
              aria-label={`View ${item.title} in lightbox`}
            >
              <PictureImg
                src={item.image}
                alt={`${item.title} — ${item.description}`}
                loading="lazy"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="
                  absolute inset-0 bg-gradient-to-t from-[#0B1D16]/90 via-[#0B1D16]/25 to-transparent
                  opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300
                "
                aria-hidden="true"
              />
              <div className="
                absolute inset-x-0 bottom-0 p-5 text-[#FAF8F4]
                sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 transition-all duration-300
              ">
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#DFC07A]">
                  {item.category}
                </div>
                <h3 className="font-serif-editorial text-lg font-semibold mt-0.5">
                  {item.title}
                </h3>
                {item.location && (
                  <p className="text-xs text-stone-300 mt-1">{item.location}</p>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 bg-[#07140F]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={closeLightbox}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const deltaX = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
            if (deltaX > 50) showPrev();
            if (deltaX < -50) showNext();
            touchStartX.current = null;
          }}
        >
          {/* Top Controls */}
          <div
            className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center gap-2 z-20"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsZoomed((z) => !z)}
              aria-label={isZoomed ? 'Zoom out' : 'Zoom in'}
              className="w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              {isZoomed ? <ZoomOut className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery lightbox"
              className="w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Prev / Next Arrows */}
          {visibleItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous image"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors z-20 cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next image"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors z-20 cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          {/* Main Image & Caption */}
          <div
            className="max-w-5xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="overflow-hidden rounded-xl max-h-[76vh] flex items-center justify-center">
              <PictureImg
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                onClick={() => setIsZoomed((z) => !z)}
                className={`max-h-[75vh] w-auto object-contain rounded-xl transition-transform duration-300 cursor-zoom-in ${
                  isZoomed ? 'scale-125 cursor-zoom-out' : 'scale-100'
                }`}
              />
            </div>

            <div className="text-center max-w-2xl text-[#FAF8F4]">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#DFC07A]">
                {activeLightboxItem.category}
                {activeLightboxItem.location ? ` · ${activeLightboxItem.location}` : ''}
                {` · ${lightboxIndex + 1} / ${visibleItems.length}`}
              </div>
              <h3 className="font-serif-editorial text-xl sm:text-2xl font-semibold mt-1">
                {activeLightboxItem.title}
              </h3>
              <p className="text-sm text-stone-300 mt-1">{activeLightboxItem.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
