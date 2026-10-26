import React from 'react';
import { BookOpen, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from '../../context/RouterContext';

export const WholesaleGuidesSection: React.FC = () => {
  const guides = [
    {
      title: 'How to Order Wholesale Plants from Kadiyam',
      slug: '/blog/how-to-buy-wholesale-plants-from-kadiyam/',
      tag: 'Procurement Process',
      desc: 'Step-by-step guidance on submitting plant schedules, confirming live field inventory, locking in grower rates, and scheduling trucks.',
    },
    {
      title: 'Choosing Plants for Large Landscaping Projects',
      slug: '/blog/bulk-plant-procurement-landscaping-checklist/',
      tag: 'Architect Checklist',
      desc: 'Matching species to site microclimates, verifying container root mass over mere plant height, and staged delivery timing.',
    },
    {
      title: 'Planning Bulk Nursery Plant Transportation Across States',
      slug: '/blog/ordering-wholesale-plants-interstate-transport-checklist/',
      tag: 'Highway Logistics',
      desc: 'Container truck sizing, root-ball burlap wrapping, moisture polymer application, and receiving protocols for zero mortality.',
    },
    {
      title: 'Selecting Fruit Plants for Commercial Farms & Orchards',
      slug: '/blog/wholesale-fruit-plants-commercial-orchards-india/',
      tag: 'Commercial Orchards',
      desc: 'Why certified grafted saplings fruit in 24–36 months, spacing guidelines, and commercial yield forecasting for farm estates.',
    },
    {
      title: 'Preparing a Plant Procurement Schedule for Resorts & Builders',
      slug: '/blog/how-builders-prepare-plant-procurement-schedule/',
      tag: 'Project Management',
      desc: 'Backward scheduling from occupancy certificate dates, phased staging across construction sectors, and on-site holding care.',
    },
    {
      title: 'Wholesale Plants India: A Bulk Buyer’s Master Guide',
      slug: '/blog/wholesale-plants-india-buyers-guide/',
      tag: 'Master Guide',
      desc: 'Our definitive guide to evaluating suppliers, avoiding middleman markups, and managing project-scale plant delivery.',
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-white border-b border-[#E1E5DC]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1E4E3B] mb-2">
              <BookOpen className="w-3.5 h-3.5 text-[#B86B45]" />
              <span>HORTICULTURAL PROCUREMENT INTELLIGENCE</span>
            </div>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#081B15]">
              Everything Bulk Buyers Need to Know
            </h2>
          </div>
          <Link href="/blog/" className="btn-secondary text-xs min-h-[42px] py-2 px-5 whitespace-nowrap self-start md:self-auto">
            <span>Explore All 10 Guides</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guides.map((guide, idx) => (
            <div
              key={idx}
              className="bg-[#FAF8F5] rounded-xl p-6 border border-[#E1E5DC] shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#1E4E3B]">
                  {guide.tag}
                </span>
                <h3 className="font-serif-editorial text-lg font-bold text-[#081B15] mt-2 group-hover:text-[#1E4E3B] transition-colors leading-snug">
                  {guide.title}
                </h3>
                <p className="mt-2.5 text-xs text-[#60685F] leading-relaxed font-light">
                  {guide.desc}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-[#E1E5DC]">
                <Link
                  href={guide.slug}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#081B15] group-hover:text-[#1E4E3B] transition-colors"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-[#B86B45]" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
