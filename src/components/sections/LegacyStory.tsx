import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from '../../context/RouterContext';
import { NURSERY_IMAGES } from '../../data/nurseryImages';
import { PictureImg } from '../common/SafeImage';

export const LegacyStory: React.FC = () => {
  return (
    <section
      id="legacy-section"
      className="py-20 lg:py-28 bg-[#FAF8F4] text-[#1C241E] border-b border-[#E3DFD4]"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Vertical Editorial Portrait (3:4) */}
          <motion.div
            className="lg:col-span-5"
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <figure className="relative">
              <div className="overflow-hidden rounded-2xl bg-[#F2EEE4] aspect-[3/4] shadow-sm">
                <PictureImg
                  src={NURSERY_IMAGES.legacyVertical}
                  alt="Rows of mature grafted palms and lush greenery growing in Godavari alluvial soil at Kadiyam"
                  width={314}
                  height={796}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-xs text-[#515E55]">
                <span>Veeravaram Road Nursery Beds, Kadiyam</span>
                <span className="font-medium text-[#122B22]">Est. 1998</span>
              </figcaption>
            </figure>
          </motion.div>

          {/* Right: Heritage Narrative & Trust Story */}
          <motion.div
            className="lg:col-span-7 space-y-6 text-left"
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F8A2C]">
              THE KADIYAM LEGACY
            </p>

            <h2
              className="font-serif-editorial font-semibold text-[#122B22] leading-[1.15]"
              style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3rem)' }}
            >
              Plants Grown With Experience. Supplied With Confidence.
            </h2>

            <div className="space-y-4 text-base sm:text-[17px] text-[#515E55] leading-relaxed">
              <p>
                Nestled along the fertile alluvial plains of the Godavari river in Andhra Pradesh, Kadiyam is renowned as India&rsquo;s premier nursery belt. For more than two decades, Gopala Krishna Nursery has nurtured thriving fruit orchards, ornamental avenues, palms, and architectural landscape flora from deep botanical experience.
              </p>
              <p>
                Unlike seasonal resellers, every batch is propagated on our own acres—grafted from verified mother trees, watered cleanly, and acclimatized under open sky and shade-net polyhouses. The result is deep fibrous root strength that establishes quickly once transplanted anywhere in India.
              </p>
              <p>
                From independent home gardens and weekend farmhouses to sprawling resort grounds, township boulevards, and civil infrastructure corridors, we fulfill wholesale and custom orders with transparent farm-gate pricing and reliable care.
              </p>
            </div>

            <div className="pt-4">
              <Link href="/about/" className="btn-primary">
                <span>Explore Our Nursery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
