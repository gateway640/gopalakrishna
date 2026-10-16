import React from 'react';
import { ArrowRight, Store, Trees, Building2, Hotel, Tractor, Landmark } from 'lucide-react';
import { Link } from '../../context/RouterContext';

export const BuyerCategoriesSection: React.FC = () => {
  const categories = [
    {
      title: 'Nurseries and Plant Retailers',
      desc: 'Source fast-moving flowering shrubs, grafted fruit trees, indoor foliage, and exotic palms to stock your retail garden center at grower wholesale prices.',
      icon: <Store className="w-5 h-5 text-[#356B4B]" />,
      link: '/plant-supply-for-nurseries/',
      bullet: 'Consolidated multi-variety truckloads',
    },
    {
      title: 'Landscape Contractors',
      desc: 'Fulfill architectural project bills of quantities (BOQs) with uniform plant heights, verified botanical species, and field-hardened root balls.',
      icon: <Trees className="w-5 h-5 text-[#356B4B]" />,
      link: '/bulk-plants-for-landscaping-projects/',
      bullet: 'Exact caliper and container sizing',
    },
    {
      title: 'Builders and Developers',
      desc: 'Cost-effective bulk plant procurement for residential townships, gated villa communities, IT parks, and mandatory municipal green spaces.',
      icon: <Building2 className="w-5 h-5 text-[#356B4B]" />,
      link: '/plant-supply-for-builders/',
      bullet: 'Staged deliveries & tax e-way bills',
    },
    {
      title: 'Hotels and Resorts',
      desc: 'Establish lush, immersive guest arrival landscapes with mature architectural palms, clumping privacy bamboo, and fragrant evening flowers.',
      icon: <Hotel className="w-5 h-5 text-[#356B4B]" />,
      link: '/plant-supply-for-resorts/',
      bullet: 'Immediate visual maturity on handover',
    },
    {
      title: 'Farms and Agricultural Buyers',
      desc: 'Procure certified grafted mango varieties, hybrid coconut saplings, and high-yielding commercial fruit trees for farmhouses and orchards.',
      icon: <Tractor className="w-5 h-5 text-[#356B4B]" />,
      link: '/wholesale-fruit-plants/',
      bullet: 'Early-fruiting disease-tolerant grafts',
    },
    {
      title: 'Institutions and Commercial Projects',
      desc: 'Durable, low-maintenance avenue trees, oxygenating indoor plants, and acoustic bio-facade plants for universities, SEZs, and hospitals.',
      icon: <Landmark className="w-5 h-5 text-[#356B4B]" />,
      link: '/plant-supply-for-commercial-projects/',
      bullet: 'Hardy species with high survival',
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-[#F7F5EE] border-b border-[#E1E5DC]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="text-xs font-bold uppercase tracking-widest text-[#356B4B] mb-2">
            TAILORED B2B PROCUREMENT
          </div>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#173F32]">
            Plant Supply for Businesses That Grow
          </h2>
          <p className="mt-3 text-base text-[#60685F] font-normal">
            Whether fulfilling a multi-acre master landscape or stocking a retail garden store, we align plant selection, sizing, and logistics to your exact operational requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl p-7 border border-[#E1E5DC] shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="w-11 h-11 rounded-lg bg-[#DCE6D8]/50 flex items-center justify-center mb-5 group-hover:bg-[#173F32] group-hover:text-white transition-colors">
                  {item.icon}
                </div>
                <h3 className="font-serif-editorial text-xl font-bold text-[#173F32] group-hover:text-[#356B4B] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-[#60685F] leading-relaxed">
                  {item.desc}
                </p>
                <div className="mt-4 pt-3 border-t border-[#E1E5DC] text-xs font-medium text-[#173F32] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B86B45]" />
                  <span>{item.bullet}</span>
                </div>
              </div>

              <div className="mt-6 pt-2">
                <Link
                  href={item.link}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#356B4B] group-hover:text-[#173F32] transition-colors"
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
