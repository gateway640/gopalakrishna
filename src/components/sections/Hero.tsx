import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from '../../context/RouterContext';
import { NURSERY_IMAGES } from '../../data/nurseryImages';

interface HeroProps {
  onOpenQuoteModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteModal }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleScroll = () => {
      if (window.scrollY < window.innerHeight * 1.2) {
        setScrollY(window.scrollY);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToNext = () => {
    const el = document.getElementById('legacy-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      aria-label="Kadiyam Plants Nursery Introduction"
      className="relative min-h-[88vh] lg:min-h-[94vh] flex items-end lg:items-center overflow-hidden bg-[#0B1D16]"
    >
      {/* Full-Width Nursery Photograph with Subtle Parallax */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{
          transform: `translate3d(0, ${Math.min(scrollY * 0.16, 90)}px, 0) scale(1.04)`,
        }}
      >
        <img
          src={NURSERY_IMAGES.heroPanorama}
          alt="Sri Gopala Krishna Nursery polyhouse and garden plant cultivation avenues in Kadiyam, Andhra Pradesh"
          className="w-full h-full object-cover object-center"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
      </div>

      {/* Editorial Scrim for Crisp Typography Legibility without Muddying the Canopy */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#091812]/88 via-[#0B1D16]/60 to-[#0B1D16]/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#091812]/85 via-transparent to-[#091812]/45"
        aria-hidden="true"
      />

      {/* Foreground Content */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 sm:pb-20 lg:py-28">
        <motion.div
          className="max-w-3xl"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.22em] text-[#DFC07A] mb-4">
            Kadiyam, Andhra Pradesh · Sri Gopala Krishna Nursery
          </p>

          <h1
            className="font-serif-editorial font-semibold text-[#FAF8F4] leading-[1.06] tracking-[-0.015em]"
            style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.75rem)' }}
          >
            Where Great Gardens, Plants &amp; Landscapes Begin.
          </h1>

          <p className="mt-5 text-base sm:text-lg lg:text-xl text-[#FAF8F4]/90 font-normal leading-relaxed max-w-2xl">
            Sri Gopala Krishna Nursery (Kadiyam Plants Nursery) — Trusted Wholesale &amp; Retail Plant Nursery supplying healthy garden plants, fruit grafts, palms &amp; avenue trees to Visakhapatnam (Vizag), Srikakulam, Andhra Pradesh &amp; all of India for over 25 years.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <Link href="/plant-catalogue/" className="btn-hero-primary">
              <span>Explore Our Plants</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={onOpenQuoteModal}
              className="btn-hero-secondary"
            >
              <span>Get a Wholesale Quote</span>
            </button>
          </div>

          {/* Minimal Editorial Trust Line */}
          <div className="mt-10 pt-6 border-t border-white/20 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#FAF8F4]/85 font-medium tracking-wide">
            <span>25+ Years of Nursery Experience</span>
            <span className="hidden sm:inline text-[#DFC07A]" aria-hidden="true">·</span>
            <span>500+ Plant Varieties</span>
            <span className="hidden sm:inline text-[#DFC07A]" aria-hidden="true">·</span>
            <span>Pan-India Supply</span>
          </div>
        </motion.div>
      </div>

      {/* Subtle Scroll Down Indicator */}
      <button
        type="button"
        onClick={scrollToNext}
        aria-label="Scroll to nursery heritage story"
        className="hidden md:flex absolute bottom-7 right-8 z-10 items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#FAF8F4]/75 hover:text-[#FAF8F4] transition-colors cursor-pointer"
      >
        <span>Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </button>
    </section>
  );
};
