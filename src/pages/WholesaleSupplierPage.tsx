import React from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { NURSERY_CONTACT, PLANT_CATEGORIES, BUYER_INDUSTRIES } from '../data/nurseryData';
import { SITE_URL } from '../seo/seoConfig';
import { ShoppingBag, MessageCircle, ShieldCheck, Truck, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from '../context/RouterContext';

export const WholesaleSupplierPage: React.FC<{ onOpenQuoteModal: () => void }> = ({ onOpenQuoteModal }) => {
  const supplierSchema = {
    '@type': 'Service',
    name: 'Wholesale Plant Supplier in India',
    serviceType: 'B2B Commercial Plant Supply & Growers',
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: 'India',
    description:
      'Direct farm-gate wholesale plant supplier from Kadiyam, Andhra Pradesh supplying 500+ plant varieties to landscapers, developers, nurseries, and resorts across India.',
  };

  const supplierFaqs = [
    {
      question: 'Why choose Gopala Krishna Nursery as your B2B wholesale plant supplier in India?',
      answer: 'With 25+ years of propagation in Kadiyam’s Godavari delta silt, we supply direct farm-gate stock across 500+ varieties with zero broker markups, verified stem calipers, consolidated mixed truckloads, and pan-India road freight.',
    },
    {
      question: 'Can retail garden centers and regional nurseries order mixed-category truckloads?',
      answer: 'Yes. Retail nurseries across India routinely combine grafted fruit plants, flowering shrubs, shade-net indoor foliage, palms, and topiaries inside a single 14ft, 17ft, or 24ft multi-tier truck.',
    },
    {
      question: 'Do you supply to Visakhapatnam (Vizag), Srikakulam, and across all Indian states?',
      answer: 'Yes. We provide rapid 5–9 hour NH-16 delivery to Visakhapatnam, Vizianagaram, and Srikakulam (+91 70136 81229), alongside 1–4 day dedicated container truck transit across 28+ Indian states.',
    },
  ];

  return (
    <div className="bg-[#FAF8F5]">
      <SeoHead
        title="Wholesale Plant Supplier for Retail Nurseries & Contractors India | Gopala Krishna Nursery"
        description="B2B wholesale plant supplier in Kadiyam for retail nurseries, garden centers & landscape contractors. Direct farm-gate rates, live batch video approval & consolidated pan-India truckloads."
        keywords="Wholesale Plant Supplier India, B2B Plant Supplier for Retail Nurseries, Bulk Plant Suppliers Kadiyam, Garden Center Wholesale Supplier, Gopala Krishna Nursery"
        canonicalPath="/wholesale-plant-supplier-india/"
        breadcrumbs={[
          { label: 'Wholesale Plant Nursery India', href: '/wholesale-plant-nursery-india/' },
          { label: 'Wholesale Plant Supplier & Resellers' },
        ]}
        faqs={supplierFaqs}
        jsonLd={supplierSchema}
      />

      <Breadcrumbs
        items={[
          { label: 'Wholesale Plant Nursery India', href: '/wholesale-plant-nursery-india/' },
          { label: 'Wholesale Plant Supplier & Resellers' },
        ]}
      />

      {/* Hero Header */}
      <section className="py-14 lg:py-20 bg-[#06140F] text-white text-center">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#B86B45] text-xs font-semibold uppercase tracking-wider mb-4 border border-white/10">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>VERIFIED GROWER & WHOLESALE SUPPLIER</span>
          </div>
          <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-[#F7F5EE] leading-tight text-balance">
            Trusted Wholesale Plant Supplier in India
          </h1>
          <p className="mt-4 text-base sm:text-lg text-stone-200 font-light leading-relaxed text-balance">
            Supplying commercial landscape contractors, real estate developers, hospitality groups, and retail nurseries directly from our Kadiyam nursery grounds in Andhra Pradesh.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button onClick={onOpenQuoteModal} className="btn-primary bg-[#B86B45] hover:bg-[#9E5734] border border-[#d6855b]/40 text-white min-h-[46px] px-6 text-xs">
              <ShoppingBag className="w-4 h-4" />
              <span>Request Wholesale Supplier Rate Card</span>
            </button>
            <Link href="/wholesale-price-list/" className="btn-hero-secondary min-h-[46px] px-5 text-xs">
              <span>View Rate Guide &amp; Truck Calculator</span>
            </Link>
            <a href={NURSERY_CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp min-h-[46px] px-5 text-xs">
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Chat with Supplier Desk</span>
            </a>
          </div>
        </div>
      </section>

      {/* Supplier Capabilities Grid */}
      <section className="py-16 bg-white border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-7 bg-[#FAF8F5] rounded-xl border border-[#E1E5DC] space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#E2ECE5] flex items-center justify-center text-[#081B15] font-bold">
                01
              </div>
              <h2 className="font-serif-editorial text-xl font-bold text-[#081B15]">
                Mass Propagation Scale
              </h2>
              <p className="text-xs sm:text-sm text-[#60685F] leading-relaxed">
                Extensive field nursery acreage in Kadiyam cultivating over 500 botanical varieties with strict propagation quality controls and mother stock indexing.
              </p>
            </div>

            <div className="p-7 bg-[#FAF8F5] rounded-xl border border-[#E1E5DC] space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#E2ECE5] flex items-center justify-center text-[#081B15] font-bold">
                02
              </div>
              <h2 className="font-serif-editorial text-xl font-bold text-[#081B15]">
                Zero Middlemen Pricing
              </h2>
              <p className="text-xs sm:text-sm text-[#60685F] leading-relaxed">
                Transparent farm-gate price tiers based strictly on container sizing, stem caliper, and order volume — saving buyers 25% to 40% on landscape procurement budgets.
              </p>
            </div>

            <div className="p-7 bg-[#FAF8F5] rounded-xl border border-[#E1E5DC] space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#E2ECE5] flex items-center justify-center text-[#081B15] font-bold">
                03
              </div>
              <h2 className="font-serif-editorial text-xl font-bold text-[#081B15]">
                Highway Freight Network
              </h2>
              <p className="text-xs sm:text-sm text-[#60685F] leading-relaxed">
                Daily truckload dispatches across South, Central, West, and North India via direct national highway routes with moisture protection and transit e-way bills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Target Buyer Solutions Links */}
      <section className="py-16 bg-[#F7F5EE] border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#081B15]">
              Specialized Supply Frameworks by Industry
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BUYER_INDUSTRIES.map((ind) => (
              <div key={ind.id} className="p-6 bg-white rounded-xl border border-[#E1E5DC] flex flex-col justify-between">
                <div>
                  <h3 className="font-serif-editorial text-lg font-bold text-[#081B15]">{ind.title}</h3>
                  <p className="mt-2 text-xs text-[#60685F] line-clamp-2">{ind.heroSubtitle}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#E1E5DC]">
                  <Link href={ind.path} className="text-xs font-semibold text-[#1E4E3B] hover:text-[#081B15] flex items-center justify-between">
                    <span>View Sourcing Specs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
