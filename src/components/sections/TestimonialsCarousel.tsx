import React, { useState, useEffect, useRef } from 'react';
import { TESTIMONIALS } from '../../data/nurseryData';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

export const TestimonialsCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isPaused) {
      timerRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
      }, 6000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused]);

  const activeTestimonial = TESTIMONIALS[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section
      className="py-20 lg:py-28 bg-[#163828] text-white relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Subtle Botanical Pattern */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#C49746_1px,transparent_1px)] [background-size:28px_28px]" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C49746] mb-2">
            <span>CLIENT EXPERIENCES</span>
          </div>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl font-bold text-[#FAF8F5]">
            Trusted Across India
          </h2>
        </div>

        {/* Testimonial Stage Card */}
        <div className="relative bg-[#0E241A]/90 backdrop-blur-md rounded-3xl p-8 sm:p-12 lg:p-16 border border-emerald-800/40 shadow-2xl flex flex-col items-center text-center">
          <Quote className="w-12 h-12 text-[#C49746]/40 mb-6" />

          {/* 5-Star Rating Indicators */}
          <div className="flex items-center gap-1 mb-6 text-[#C49746]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>

          {/* Quotation Body */}
          <p className="font-serif-editorial text-lg sm:text-2xl md:text-3xl text-stone-100 font-light leading-relaxed max-w-3xl text-balance italic">
            "{activeTestimonial.quote}"
          </p>

          {/* Author Details (Clean Unboxed) */}
          <div className="mt-8 pt-6 border-t border-emerald-900/60 flex flex-col items-center">
            <h4 className="text-base font-semibold text-white">
              {activeTestimonial.author}
            </h4>
            <div className="flex flex-wrap items-center justify-center gap-2 mt-1 text-xs text-stone-300">
              <span className="text-[#C49746]">{activeTestimonial.role}</span>
              <span>·</span>
              <span>{activeTestimonial.location}</span>
            </div>
            <div className="mt-1 text-[11px] text-stone-400 font-mono">
              Project: {activeTestimonial.projectType} ({activeTestimonial.year})
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="mt-10 flex items-center gap-4">
            <button
              onClick={handlePrev}
              aria-label="Previous Testimonial"
              className="p-2.5 rounded-full bg-emerald-950 hover:bg-emerald-900 border border-emerald-800 text-stone-200 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Indicator Dots */}
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentIndex === idx ? 'w-8 bg-[#C49746]' : 'w-2 bg-emerald-800/60'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              aria-label="Next Testimonial"
              className="p-2.5 rounded-full bg-emerald-950 hover:bg-emerald-900 border border-emerald-800 text-stone-200 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
