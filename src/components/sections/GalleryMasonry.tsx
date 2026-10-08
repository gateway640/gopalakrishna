import React, { useState, useEffect, useCallback } from 'react';
import { GALLERY_ITEMS } from '../../data/nurseryData';
import { GalleryItem } from '../../types';
import { SafeImage } from '../common/SafeImage';
import { Camera, X, ChevronLeft, ChevronRight, MapPin, ZoomIn } from 'lucide-react';

export const GalleryMasonry: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const filterTabs = ['All', 'Nursery', 'Palms & Trees', 'Landscaping', 'Wholesale', 'Flowering'];

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (selectedFilter === 'All') return true;
    return item.category === selectedFilter;
  });

  const handleOpenLightbox = (item: GalleryItem) => {
    const index = filteredItems.findIndex((i) => i.id === item.id);
    if (index !== -1) {
      setActiveLightboxIndex(index);
    }
  };

  const handleNext = useCallback(() => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((prev) =>
        prev !== null ? (prev + 1) % filteredItems.length : 0
      );
    }
  }, [activeLightboxIndex, filteredItems.length]);

  const handlePrev = useCallback(() => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((prev) =>
        prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : 0
      );
    }
  }, [activeLightboxIndex, filteredItems.length]);

  const handleClose = () => {
    setActiveLightboxIndex(null);
  };

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeLightboxIndex === null) return;
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLightboxIndex, handleNext, handlePrev]);

  const currentLightboxItem =
    activeLightboxIndex !== null ? filteredItems[activeLightboxIndex] : null;

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#F4F0EA] text-[#1A2421]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1d5337] mb-3">
            <Camera className="w-4 h-4 text-[#C49746]" />
            <span>NURSERY GROUNDS & PROJECTS</span>
          </div>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#163828] text-balance">
            Visual Gallery
          </h2>
          <p className="mt-3 text-sm sm:text-base text-stone-600 font-light text-balance">
            Glimpses of our Kadiyam nursery cultivation acres, mature specimen rows, and executed landscape installations.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedFilter(tab)}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
                selectedFilter === tab
                  ? 'bg-[#163828] text-white shadow-sm'
                  : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Masonry / Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => handleOpenLightbox(item)}
              className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 relative"
            >
              <div className="relative overflow-hidden aspect-[4/3]">
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  aspectRatio="aspect-[4/3]"
                  categoryTag={item.category}
                  className="transform transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Hover Scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#163828]/90 via-[#163828]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-[#C49746] uppercase tracking-wider">
                        {item.category}
                      </span>
                      <h4 className="font-serif-editorial text-sm font-bold text-white">
                        {item.title}
                      </h4>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <ZoomIn className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-white">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#163828] truncate">{item.title}</span>
                  {item.location && (
                    <span className="text-[10px] text-stone-500 flex items-center gap-1 shrink-0">
                      <MapPin className="w-3 h-3 text-emerald-700" />
                      {item.location}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Polished Lightbox Modal */}
      {currentLightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={handleClose}
        >
          {/* Close Button */}
          <button
            onClick={handleClose}
            aria-label="Close Lightbox"
            className="absolute top-6 right-6 z-50 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Prev Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Previous Image"
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next Image"
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Lightbox Content Frame */}
          <div
            className="max-w-4xl max-h-[85vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rounded-xl overflow-hidden max-h-[70vh] shadow-2xl border border-white/10">
              <img
                src={currentLightboxItem.image}
                alt={currentLightboxItem.title}
                referrerPolicy="no-referrer"
                className="w-auto h-auto max-h-[70vh] object-contain"
              />
            </div>

            {/* Caption Card */}
            <div className="mt-4 text-center text-white max-w-xl">
              <div className="text-xs font-mono text-[#C49746] uppercase tracking-widest">
                {currentLightboxItem.category} · {activeLightboxIndex! + 1} of {filteredItems.length}
              </div>
              <h3 className="font-serif-editorial text-xl font-bold text-stone-100 mt-1">
                {currentLightboxItem.title}
              </h3>
              <p className="text-xs text-stone-300 mt-1">
                {currentLightboxItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
