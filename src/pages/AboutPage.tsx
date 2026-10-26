import React from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { NURSERY_CONTACT } from '../data/nurseryData';
import { SafeImage } from '../components/common/SafeImage';
import { MapPin, Award, ShieldCheck, Truck, Droplet, Sprout, ShoppingBag, MessageCircle } from 'lucide-react';
import { Link } from '../context/RouterContext';

export const AboutPage: React.FC<{ onOpenQuoteModal: () => void }> = ({ onOpenQuoteModal }) => {
  return (
    <div className="bg-[#FAF8F5]">
      <SeoHead
        title="About Sri Gopala Krishna Nursery | Kadiyam Plants Nursery"
        description="Learn about Sri Gopala Krishna Nursery in Kadiyam, Andhra Pradesh. Over 25 years of horticultural excellence supplying wholesale plants across India."
        canonicalPath="/about/"
      />

      <Breadcrumbs items={[{ label: 'About Us' }]} />

      {/* Hero Header */}
      <section className="py-14 lg:py-20 bg-[#06140F] text-white text-center">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#B86B45] text-xs font-semibold uppercase tracking-wider mb-4 border border-white/10">
            <Award className="w-3.5 h-3.5" />
            <span>25+ YEARS OF NURSERY STEWARDSHIP</span>
          </div>
          <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-[#F7F5EE] leading-tight text-balance">
            Rooted in Kadiyam. Growing Across India.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-stone-200 font-light leading-relaxed text-balance">
            The story of Sri Gopala Krishna Nursery (operating commercially as Kadiyam Plants Nursery) — a heritage of delta cultivation, plant variety diversity, and nationwide wholesale supply.
          </p>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-16 bg-white border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#E1E5DC] shadow-md aspect-[4/3]">
              <SafeImage
                src="https://images.unsplash.com/photo-1598880940371-c756e015faf1?auto=format&fit=crop&w=1200&q=80"
                alt="Sri Gopala Krishna Nursery Kadiyam fields"
                aspectRatio="aspect-[4/3]"
                categoryTag="Kadiyam Nursery Acres"
              />
            </div>

            <div className="lg:col-span-6 space-y-4 text-sm sm:text-base text-[#60685F] leading-relaxed">
              <div className="text-xs font-bold uppercase tracking-widest text-[#1E4E3B]">
                HERITAGE & LOCATION
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-4xl font-bold text-[#081B15]">
                Plants Grown with Experience, Supplied with Confidence
              </h2>
              <p>
                Located at 257/7, Veeravaram Road, in the renowned nursery village of Kadiyam (East Godavari, Andhra Pradesh), Sri Gopala Krishna Nursery has spent over two and a half decades propagating, nurturing, and supplying superior quality horticulture stock to homes, commercial landscapes, resorts, and farms across India.
              </p>
              <p>
                Kadiyam is the historic cradle of Indian commercial horticulture. The confluence of nutrient-dense river silt from the Godavari River, continuous shallow groundwater, and sub-tropical sunshine creates a unique microclimate where plant root systems develop exceptional volume and resilience.
              </p>
              <p>
                From seedling propagation to crane-ready 20-foot avenue palms, our master nursery growers ensure every batch conforms to high horticultural health, proper stem calipers, and disease-free standards before highway dispatch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-[#F7F5EE] border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#081B15]">
              Our Nursery Principles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 bg-white rounded-xl border border-[#E1E5DC] space-y-3">
              <Sprout className="w-8 h-8 text-[#1E4E3B]" />
              <h3 className="font-serif-editorial text-lg font-bold text-[#081B15]">Root Health Over Cosmetic Height</h3>
              <p className="text-xs text-[#60685F] leading-relaxed">
                We cultivate plants in deep field containers and fertile alluvial mixes that promote fibrous feeder roots, ensuring rapid site establishment rather than fragile top growth.
              </p>
            </div>

            <div className="p-7 bg-white rounded-xl border border-[#E1E5DC] space-y-3">
              <ShieldCheck className="w-8 h-8 text-[#1E4E3B]" />
              <h3 className="font-serif-editorial text-lg font-bold text-[#081B15]">Authentic Botanical Strains</h3>
              <p className="text-xs text-[#60685F] leading-relaxed">
                We propagate directly from certified mother blocks to ensure true-to-type fruit yields, exact flower colors, and predictable tree growth habits.
              </p>
            </div>

            <div className="p-7 bg-white rounded-xl border border-[#E1E5DC] space-y-3">
              <Truck className="w-8 h-8 text-[#1E4E3B]" />
              <h3 className="font-serif-editorial text-lg font-bold text-[#081B15]">Safe Highway Logistics</h3>
              <p className="text-xs text-[#60685F] leading-relaxed">
                We treat live plants as delicate cargo. From burlap root wraps to ventilated multi-tier trucks, we protect plants from wind scorch and moisture dehydration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Location Strip */}
      <section className="py-14 bg-[#06140F] text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-white">
            Visit Our Nursery in Kadiyam
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-stone-200">
            Landscape architects, builders, and garden enthusiasts are warmly welcome 7 days a week (7:00 AM – 7:00 PM).
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <Link href="/contact/" className="btn-primary bg-[#B86B45] hover:bg-[#9E5734] border border-[#d6855b]/40 text-white text-xs py-2.5 px-6">
              Get Location & Driving Directions
            </Link>
            <button
              onClick={onOpenQuoteModal}
              className="btn-secondary border-white/40 text-white hover:bg-white/10 text-xs py-2.5 px-5"
            >
              Request Bulk Quote
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
