import React from 'react';
import { ArrowRight, Store, Trees, Building2, Hotel, Tractor, Landmark } from 'lucide-react';
import { Link } from '../../context/RouterContext';

export const BuyerCategoriesSection: React.FC = () => {
  const categories = [
    {
      title: 'Plant Retailers and Nurseries',
      desc: 'Stock your regional garden centers with fresh, healthy flowering shrubs, grafted fruit trees, indoor foliage, and exotic palms at direct farm-gate rates.',
      icon: <Store className="w-5 h-5 text-[#617D45]" />,
      link: '/plant-supply-for-nurseries/',
      bullet: 'Consolidated multi-variety truckloads',
    },
    {
      title: 'Landscape Contractors',
      desc: 'Fulfill architectural bills of quantities (BOQs) with uniform plant heights, verified botanical species, and field-hardened root balls.',
      icon: <Trees className="w-5 h-5 text-[#617D45]" />,
      link: '/bulk-plants-for-landscaping-projects/',
      bullet: 'Exact caliper and container sizing',
    },
    {
      title: 'Builders and Developers',
      desc: 'Bulk procurement for residential townships, gated villa communities, IT parks, and mandatory municipal green belts.',
      icon: <Building2 className="w-5 h-5 text-[#617D45]" />,
      link: '/plant-supply-for-builders/',
      bullet: 'Staged deliveries & tax e-way bills',
    },
    {
      title: 'Hotels and Resorts',
      desc: 'Establish lush, immersive guest arrival landscapes with mature architectural palms, privacy bamboo, and fragrant evening flowers.',
      icon: <Hotel className="w-5 h-5 text-[#617D45]" />,
      link: '/plant-supply-for-resorts/',
      bullet: 'Immediate visual maturity on handover',
    },
    {
      title: 'Farms & Agricultural Projects',
      desc: 'Procure certified grafted mango varieties, hybrid coconut saplings, and high-yielding commercial fruit trees for farmhouses and orchards.',
      icon: <Tractor className="w-5 h-5 text-[#617D45]" />,
      link: '/wholesale-fruit-plants/',
      bullet: 'Early-fruiting disease-tolerant grafts',
    },
    {
      title: 'Commercial Developments',
      desc: 'Durable, low-maintenance avenue trees, oxygenating indoor plants, and acoustic bio-facade plants for tech campuses and SEZs.',
      icon: <Landmark className="w-5 h-5 text-[#617D45]" />,
      link: '/plant-supply-for-commercial-projects/',
      bullet: 'Hardy species with high survival',
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#F4F1E7] border-b border-[#E5E9E2]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#617D45] mb-2">
            WHOLESALE PROCUREMENT CLIENTELE
          </div>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#102F25] tracking-tight">
            Who Buys from a Wholesale Nursery?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#536259] leading-relaxed">
            From single-acre resort landscapes to multi-phase township greenings, we partner directly with institutional and commercial buyers across India.
          </p>
        </div>

        {/* 6 Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-8 border border-[#E5E9E2] shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#F4F1E7] flex items-center justify-center mb-6 group-hover:bg-[#102F25] text-[#102F25] group-hover:text-white transition-all duration-300">
                  {item.icon}
                </div>
                <h3 className="font-serif-editorial text-xl font-bold text-[#102F25] group-hover:text-[#1C4938] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-3 text-xs sm:text-sm text-[#536259] leading-relaxed font-light">
                  {item.desc}
                </p>
                <div className="mt-5 pt-3.5 border-t border-[#F0EFE9] text-xs font-medium text-[#102F25] flex items-center gap-2">
                  <span className="text-[#617D45]">•</span>
                  <span>{item.bullet}</span>
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-[#F0EFE9]">
                <Link
                  href={item.link}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#102F25] group-hover:text-[#617D45] transition-colors"
                >
                  <span>Explore Procurement Details</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
