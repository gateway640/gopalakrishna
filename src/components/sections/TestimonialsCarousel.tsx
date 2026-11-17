import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../../data/nurseryData';

export const TestimonialsCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || isPaused) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);

    return () => clearInterval(timer);
  }, [isPaused]);

  const current = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      aria-label="Client Testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="py-20 lg:py-28 bg-[#122B22] text-[#FAF8F4]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFC07A] mb-6">
          Client Experiences Across India
        </p>

        <Quote className="w-8 h-8 text-[#DFC07A]/60 mx-auto mb-6" aria-hidden="true" />

        <blockquote className="font-serif-editorial text-xl sm:text-2xl lg:text-[28px] text-[#FAF8F4] leading-relaxed font-normal">
          &ldquo;{current.quote}&rdquo;
        </blockquote>

        <div className="mt-8">
          <div className="text-base font-semibold text-[#FAF8F4]">{current.author}</div>
          <div className="text-sm text-[#DFC07A] mt-0.5">
            {current.role} · {current.location}
          </div>
          <div className="text-xs text-stone-400 mt-1">
            {current.projectType} · {current.year}
          </div>
        </div>

        {/* Navigation Controls & Progress Indicators */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="w-10 h-10 rounded-full border border-white/25 hover:bg-white/10 text-[#FAF8F4] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View testimonial ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex ? 'w-8 bg-[#DFC07A]' : 'w-2 bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="w-10 h-10 rounded-full border border-white/25 hover:bg-white/10 text-[#FAF8F4] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
