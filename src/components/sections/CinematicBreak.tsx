import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../../context/RouterContext';
import { NURSERY_IMAGES } from '../../data/nurseryImages';
import { PictureImg } from '../common/SafeImage';

export const CinematicBreak: React.FC = () => {
  return (
    <section
      aria-label="Kadiyam Heritage Panorama"
      className="relative py-28 sm:py-36 lg:py-44 overflow-hidden bg-[#0B1D16]"
    >
      <PictureImg
        src={NURSERY_IMAGES.cinematicMist}
        alt="Morning mist over rows of nursery palm avenues in Kadiyam"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-[#0B1D16]/62"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#DFC07A] mb-4">
          Godavari River Delta Horticulture
        </p>
        <h2
          className="font-serif-editorial font-semibold text-[#FAF8F4] leading-[1.12]"
          style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.75rem)' }}
        >
          More Than a Nursery. A Growing Legacy.
        </h2>
        <p className="mt-5 text-base sm:text-lg text-[#FAF8F4]/85 max-w-2xl mx-auto leading-relaxed">
          From single heirloom mango grafts for family farms to multi-truck botanical avenues transforming resorts and cities nationwide, our commitment remains rooted in plant vitality.
        </p>
        <div className="mt-8">
          <Link href="/about/" className="btn-hero-secondary">
            <span>Read Our Story</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
