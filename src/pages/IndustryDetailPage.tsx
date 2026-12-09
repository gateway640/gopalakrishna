import React from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { IndustryBuyerData } from '../types';
import { NURSERY_CONTACT } from '../data/nurseryData';
import { SITE_URL } from '../seo/seoConfig';
import { ShoppingBag, MessageCircle, CheckCircle2, ArrowRight, ShieldCheck, ClipboardCheck, Building2 } from 'lucide-react';
import { Link } from '../context/RouterContext';

interface IndustryDetailPageProps {
  data: IndustryBuyerData;
  onOpenQuoteModal: (industryTitle?: string) => void;
}

export const IndustryDetailPage: React.FC<IndustryDetailPageProps> = ({ data, onOpenQuoteModal }) => {
  const schema = {
    '@type': 'Service',
    name: data.heroTitle,
    serviceType: 'Commercial Horticulture Procurement',
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: 'India',
    description: data.overview,
  };

  return (
    <div className="bg-[#FAF8F5]">
      <SeoHead
        title={`${data.title} | Sri Gopala Krishna Nursery Kadiyam`}
        description={data.overview.slice(0, 155)}
        keywords={`${data.title}, wholesale plants India, Kadiyam nursery, landscaping plant supplier, Sri Gopala Krishna Nursery`}
        canonicalPath={data.path}
        breadcrumbs={[
          { label: 'Industry Solutions', href: '/wholesale-plants-india/' },
          { label: data.title },
        ]}
        faqs={data.faqs}
        jsonLd={schema}
      />

      <Breadcrumbs
        items={[
          { label: 'Industry Solutions', href: '/wholesale-plants-india/' },
          { label: data.title },
        ]}
      />

      {/* Hero Header */}
      <section className="py-14 lg:py-20 bg-[#06140F] text-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#B86B45] text-xs font-semibold uppercase tracking-wider mb-4 border border-white/10">
            <span>B2B SECTOR PROCUREMENT</span>
          </div>
          <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-[#F7F5EE] leading-tight text-balance">
            {data.heroTitle}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-stone-200 font-light leading-relaxed text-balance">
            {data.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => onOpenQuoteModal(data.title)}
              className="btn-primary bg-[#B86B45] hover:bg-[#9E5734] border border-[#d6855b]/40 text-white min-h-[46px] px-6 text-xs"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Request Wholesale Quotation</span>
            </button>
            <a
              href={`https://wa.me/919866594908?text=Hello%20Sri%20Gopala%20Krishna%20Nursery,%20I%20am%20enquiring%20about%20${encodeURIComponent(data.title)}.`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp min-h-[46px] px-5 text-xs"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Discuss on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Strategic Overview */}
      <section className="py-16 bg-white border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-bold uppercase tracking-widest text-[#1E4E3B]">
                SECTOR INSIGHTS
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#081B15]">
                Navigating Plant Procurement for {data.title.replace('Plant Supply for ', '')}
              </h2>
              <p className="text-sm sm:text-base text-[#60685F] leading-relaxed font-normal">
                {data.overview}
              </p>

              <div className="mt-6 pt-4 border-t border-[#E1E5DC]">
                <div className="text-xs font-bold uppercase tracking-wider text-[#081B15] mb-3">
                  Recommended Primary Categories:
                </div>
                <div className="flex flex-wrap gap-2">
                  {data.recommendedCategories.map((rc, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-lg bg-[#FAF8F5] border border-[#E1E5DC] text-xs text-[#081B15] font-medium">
                      ✓ {rc}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Procurement Checklist Card */}
            <div className="lg:col-span-5 bg-[#FAF8F5] p-7 rounded-2xl border border-[#E1E5DC] space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E4E3B]">
                <ClipboardCheck className="w-4 h-4 text-[#B86B45]" />
                <span>Sector Procurement Checklist</span>
              </div>
              <ul className="space-y-2.5 text-xs text-[#242923]">
                {data.procurementChecklist.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#1E4E3B] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Example */}
      <section className="py-16 bg-[#F7F5EE] border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto bg-white rounded-2xl p-8 border border-[#E1E5DC] shadow-sm">
            <div className="text-xs font-mono font-semibold text-[#B86B45] uppercase tracking-wider mb-1">
              Real Project Delivery Framework
            </div>
            <h2 className="font-serif-editorial text-2xl font-bold text-[#081B15]">
              Example Supply Execution
            </h2>
            <div className="mt-4 space-y-3 text-xs sm:text-sm text-[#60685F] leading-relaxed">
              <div>
                <strong className="text-[#081B15]">Project Requirement: </strong>
                {data.caseStudyExample.scenario}
              </div>
              <div>
                <strong className="text-[#081B15]">Stock Supplied: </strong>
                {data.caseStudyExample.speciesSupplied.join(', ')}
              </div>
              <div>
                <strong className="text-[#081B15]">Logistics Handling: </strong>
                {data.caseStudyExample.logisticsHandling}
              </div>
              <div className="pt-2 text-[#1E4E3B] font-medium">
                <strong>Outcome: </strong>
                {data.caseStudyExample.result}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-white border-b border-[#E1E5DC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#081B15] text-center mb-8">
            Frequently Asked Questions for {data.title.replace('Plant Supply for ', '')}
          </h2>

          <div className="space-y-4">
            {data.faqs.map((faq, idx) => (
              <div key={idx} className="p-6 bg-[#FAF8F5] rounded-xl border border-[#E1E5DC]">
                <h3 className="font-serif-editorial text-base font-bold text-[#081B15]">
                  {faq.question}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#60685F] leading-relaxed font-light">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-14 bg-[#06140F] text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-white">
            Discuss Your Procurement Schedule
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-stone-200">
            Send your plant schedule or contact our commercial team directly to lock in batch availability and truck dispatch timelines.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <button
              onClick={() => onOpenQuoteModal(data.title)}
              className="btn-primary bg-[#B86B45] hover:bg-[#9E5734] border border-[#d6855b]/40 text-white text-xs py-2.5 px-6"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Request Wholesale Quote</span>
            </button>
            <Link href="/wholesale-plants-india/" className="btn-secondary border-white/40 text-white hover:bg-white/10 text-xs py-2.5 px-5">
              Wholesale Sourcing Hub
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
