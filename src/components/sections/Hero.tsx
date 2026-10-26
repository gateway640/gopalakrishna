import React, { useRef } from 'react';
import { ArrowRight, FileText, TreePine, Flower2, Trees, Leaf, Palmtree, Shovel } from 'lucide-react';
import { Link } from '../../context/RouterContext';
import { motion, useScroll, useTransform } from 'motion/react';

interface HeroProps {
  onOpenQuoteModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteModal }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const categoryRail = [
    {
      name: 'Fruit Plants',
      slug: 'wholesale-fruit-plants',
      img: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80',
      icon: TreePine,
    },
    {
      name: 'Flowering Plants',
      slug: 'wholesale-flowering-plants',
      img: 'https://images.unsplash.com/photo-1508615039623-a25605d2b022?auto=format&fit=crop&w=600&q=80',
      icon: Flower2,
    },
    {
      name: 'Avenue Trees',
      slug: 'wholesale-avenue-trees',
      img: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=600&q=80',
      icon: Trees,
    },
    {
      name: 'Ornamental Plants',
      slug: 'wholesale-ornamental-plants',
      img: 'https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=600&q=80',
      icon: Leaf,
    },
    {
      name: 'Palms',
      slug: 'wholesale-palm-plants',
      img: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=600&q=80',
      icon: Palmtree,
    },
    {
      name: 'Landscaping Plants',
      slug: 'wholesale-ground-covers',
      img: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=600&q=80',
      icon: Shovel,
    },
  ];

  return (
    <section ref={sectionRef} className="relative bg-[#0A1F18] text-[#F4F1E7] overflow-hidden">
      {/* 1. Main Cinematic Hero Frame (85-95vh) */}
      <div className="relative min-h-[85vh] lg:min-h-[92vh] flex flex-col justify-between pt-28 sm:pt-32 lg:pt-36 pb-10 sm:pb-14 px-4 sm:px-6 lg:px-8">
        
        {/* Background Nursery Photography with Warm Sunlight and Deep Botanical Scrim */}
        <motion.div 
          style={{ y: bgY, scale: bgScale }}
          className="absolute inset-0 z-0 overflow-hidden"
        >
          <img
            src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=2000&q=85"
            alt="Wholesale plant nursery beds with container plants in Kadiyam, Andhra Pradesh"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
            loading="eager"
          />
          {/* Multi-layered cinematic gradient scrim: preserves contrast on left while letting golden hour light warm the right */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#071912]/92 via-[#0C241B]/78 to-[#0E2C20]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F18] via-transparent to-[#071912]/60" />
        </motion.div>

        {/* Content Container */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto my-auto py-6 sm:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Content (7 cols) */}
            <div className="lg:col-span-8 flex flex-col justify-center">
              
              {/* Editorial Eyebrow */}
              <div className="flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#D5E6A2] mb-4">
                <span>KADIYAM, ANDHRA PRADESH</span>
                <span className="text-[#D5E6A2]/50">•</span>
                <span>WHOLESALE PLANT NURSERY</span>
              </div>

              {/* Dominant Editorial Display H1 */}
              <h1 className="font-serif-editorial text-[38px] sm:text-[54px] lg:text-[68px] xl:text-[76px] font-bold text-[#F4F1E7] leading-[1.06] tracking-tight">
                India’s Trusted <span className="inline-block relative text-[#D5E6A2] italic font-serif">
                  Wholesale
                  {/* Subtle botanical leaf accent */}
                  <svg className="w-5 h-5 sm:w-7 sm:h-7 inline-block ml-1 -mt-3 text-[#D5E6A2] fill-current" viewBox="0 0 24 24">
                    <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z"/>
                  </svg>
                </span><br className="hidden sm:inline" /> Plant Supplier
              </h1>

              {/* Refined Supporting Copy */}
              <p className="mt-5 sm:mt-6 text-base sm:text-lg lg:text-[19px] text-[#E5E9E2]/90 font-normal leading-relaxed max-w-2xl text-balance">
                Explore a wide range of nursery plants for landscaping, commercial projects, farms, resorts and plant retailers. Based in Kadiyam, Andhra Pradesh, we welcome bulk enquiries from buyers across India.
              </p>

              {/* Action Buttons */}
              <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4">
                {/* Primary CTA: Botanical Lime Pill with Dark Forest Text */}
                <Link
                  href="/plant-catalogue/"
                  className="group inline-flex items-center justify-center gap-2 bg-[#D5E6A2] hover:bg-[#C3DA86] text-[#102F25] font-semibold text-sm sm:text-base px-7 py-3.5 rounded-full transition-all duration-200 shadow-lg hover:shadow-xl cursor-pointer"
                >
                  <span>Explore Plant Catalogue</span>
                  <ArrowRight className="w-4 h-4 text-[#102F25] transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                {/* Secondary CTA: Hero Glass Pill */}
                <button
                  type="button"
                  onClick={onOpenQuoteModal}
                  className="btn-glass-hero cursor-pointer text-sm sm:text-base px-6 py-3.5"
                >
                  <FileText className="w-4 h-4 text-[#D5E6A2]" />
                  <span>Request Bulk Quote</span>
                </button>
              </div>

              {/* Floating Feature Strip Inside Hero (Bottom Left) */}
              <div className="mt-10 sm:mt-12 inline-flex flex-wrap items-center gap-x-6 gap-y-3 p-3.5 sm:p-4 rounded-2xl bg-[#0D271D]/80 backdrop-blur-md border border-[rgba(235,245,221,0.20)] shadow-xl w-fit">
                
                <div className="flex items-center gap-2.5 pr-5 border-r border-white/10 last:border-r-0">
                  <div className="w-8 h-8 rounded-lg bg-[#D5E6A2]/15 text-[#D5E6A2] flex items-center justify-center shrink-0">
                    <TreePine className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#F4F1E7]">Fruit Plants</div>
                    <div className="text-[10.5px] text-[#AAB8A9]">Wide Variety</div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 pr-5 border-r border-white/10 last:border-r-0">
                  <div className="w-8 h-8 rounded-lg bg-[#D5E6A2]/15 text-[#D5E6A2] flex items-center justify-center shrink-0">
                    <Flower2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#F4F1E7]">Ornamental Plants</div>
                    <div className="text-[10.5px] text-[#AAB8A9]">For All Projects</div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 pr-5 border-r border-white/10 last:border-r-0">
                  <div className="w-8 h-8 rounded-lg bg-[#D5E6A2]/15 text-[#D5E6A2] flex items-center justify-center shrink-0">
                    <Trees className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#F4F1E7]">Avenue Trees</div>
                    <div className="text-[10.5px] text-[#AAB8A9]">Bulk Supply</div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#D5E6A2]/15 text-[#D5E6A2] flex items-center justify-center shrink-0">
                    <Leaf className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#F4F1E7]">Landscaping Plants</div>
                    <div className="text-[10.5px] text-[#AAB8A9]">Commercial Projects</div>
                  </div>
                </div>

              </div>

            </div>

            {/* Right Column: Authentic Nursery Timber Signboard (as in design image) */}
            <div className="hidden lg:flex lg:col-span-4 justify-end items-center">
              <div className="relative w-full max-w-[340px] rounded-2xl bg-[#0B2118]/90 backdrop-blur-md border border-[rgba(235,245,221,0.22)] p-8 shadow-2xl text-center group hover:border-[#D5E6A2]/50 transition-all duration-300">
                {/* Sign Post Top Wooden Cap Graphic */}
                <div className="w-16 h-1 bg-[#D5E6A2]/40 mx-auto rounded-full mb-6" />

                {/* Triple Leaf Botanical Emblem */}
                <div className="w-16 h-16 rounded-full bg-[#D5E6A2]/10 border border-[#D5E6A2]/30 flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform">
                  <svg className="w-10 h-10 fill-current text-[#D5E6A2]" viewBox="0 0 64 64">
                    <path d="M32 46C24 40 12 34 14 18C28 18 32 34 32 46Z" fill="#D5E6A2" opacity="0.9" />
                    <path d="M32 46C40 40 52 34 50 18C36 18 32 34 32 46Z" fill="#A6C868" opacity="0.95" />
                    <path d="M32 50C32 34 27 18 32 10C37 18 32 34 32 50Z" fill="#F4F1E7" />
                  </svg>
                </div>

                <div className="font-serif-editorial text-2xl font-bold tracking-[0.14em] uppercase text-white mb-1">
                  KADIYAM
                </div>
                <div className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#D5E6A2] mb-6">
                  PLANTS NURSERY
                </div>

                <div className="h-[1px] w-24 bg-white/15 mx-auto mb-6" />

                <div className="text-xs font-semibold tracking-[0.16em] uppercase text-[#F4F1E7]/90 leading-relaxed">
                  WHOLESALE PLANTS FOR A GREENER INDIA
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 text-[11px] text-[#AAB8A9]">
                  Godavari Delta Soil · Direct Nursery Dispatch
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* 2. Narrow Plant-Category Image Rail Beneath Hero (6 Categories) */}
      <div className="relative z-20 bg-[#081712] border-t border-white/10 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {categoryRail.map((item) => (
              <Link
                key={item.name}
                href={`/${item.slug}/`}
                className="group relative rounded-xl overflow-hidden bg-[#0D241B] border border-white/10 hover:border-[#D5E6A2]/50 transition-all duration-300 flex flex-col shadow-md hover:-translate-y-1"
              >
                {/* Category Thumbnail Image */}
                <div className="relative h-28 sm:h-32 w-full overflow-hidden bg-[#0A1F18]">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D241B] via-transparent to-transparent" />
                </div>

                {/* Bottom Title Bar with Arrow */}
                <div className="p-3 bg-[#0D241B] flex items-center justify-between">
                  <span className="text-xs font-bold text-[#F4F1E7] group-hover:text-[#D5E6A2] transition-colors truncate">
                    {item.name}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#AAB8A9] group-hover:text-[#D5E6A2] group-hover:translate-x-0.5 transition-all shrink-0 ml-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
};
