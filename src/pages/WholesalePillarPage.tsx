import React from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { PLANT_CATEGORIES, BUYER_INDUSTRIES, PAN_INDIA_STATES, NURSERY_CONTACT } from '../data/nurseryData';
import { SafeImage } from '../components/common/SafeImage';
import { SITE_URL, toCanonicalUrl } from '../seo/seoConfig';
import { ShoppingBag, MessageCircle, Truck, ShieldCheck, CheckCircle2, ArrowRight, MapPin, PackageCheck, Layers } from 'lucide-react';
import { Link } from '../context/RouterContext';

export const WholesalePillarPage: React.FC<{ onOpenQuoteModal: () => void }> = ({ onOpenQuoteModal }) => {
  const sectorFaqs = [
    {
      question: 'Which commercial sectors does Gopala Krishna Nursery supply wholesale plants to across India?',
      answer:
        'We supply bulk nursery stock to landscape contractors, real estate builders & townships, luxury resorts & hotels, NHAI & smart-city highway projects, CPCB factory greenbelts, universities, hospitals, and retail plant nurseries nationwide.',
    },
    {
      question: 'How much cost can builders and landscape contractors save by buying directly from Kadiyam?',
      answer:
        'Procuring direct farm-gate stock from our Kadiyam fields typically reduces softscape plant costs by 25% to 40% compared to multi-tier city holding yards while improving root-ball uniformity.',
    },
    {
      question: 'Do you handle both Full Truckload (FTL) and consolidated multi-species shipments?',
      answer:
        'Yes. We organize 14ft, 17ft, 24ft, and 32ft multi-tier racked trucks carrying everything from 15-foot root-balled palms on the floor deck to delicate flowering shrubs and indoor foliage on cushioned upper shelves.',
    },
  ];

  const schema = [
    {
      '@type': 'Service',
      name: 'Commercial Wholesale Plants & Sector Supply India',
      serviceType: 'Commercial Plant Nursery & Wholesale Supply',
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: {
        '@type': 'Country',
        name: 'India',
      },
      description:
        'Commercial wholesale plant supply from Kadiyam for real estate builders, landscape architects, luxury resorts, NHAI highways, and industrial greenbelts across India.',
    },
    {
      '@type': 'ItemList',
      name: 'Commercial Buyer Sectors Served Across India',
      numberOfItems: BUYER_INDUSTRIES.length,
      itemListElement: BUYER_INDUSTRIES.map((ind, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: ind.title,
        url: toCanonicalUrl(ind.path),
      })),
    },
  ];

  return (
    <div className="bg-[#FAF8F5]">
      <SeoHead
        title="Commercial Wholesale Plants India | Builders, Resorts & Contractors | Gopala Krishna Nursery"
        description="Pan-India commercial wholesale plant supply from Kadiyam for real estate builders, landscape contractors, resorts, NHAI highways & CPCB greenbelts. Direct farm-gate pricing & multi-tier truck dispatch."
        keywords="Wholesale Plants in India, Commercial Landscaping Plants India, Bulk Plants for Builders Resorts Highways, Kadiyam Wholesale Plants, Gopala Krishna Nursery"
        canonicalPath="/wholesale-plants-india/"
        breadcrumbs={[
          { label: 'Wholesale Plant Nursery India', href: '/wholesale-plant-nursery-india/' },
          { label: 'Commercial Sector Supply' },
        ]}
        faqs={sectorFaqs}
        jsonLd={schema}
      />

      <Breadcrumbs
        items={[
          { label: 'Wholesale Plant Nursery India', href: '/wholesale-plant-nursery-india/' },
          { label: 'Commercial Sector Supply' },
        ]}
      />

      {/* Hero Header */}
      <section className="py-14 lg:py-20 bg-[#06140F] text-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#B86B45] text-xs font-semibold uppercase tracking-wider mb-4 border border-white/10">
            <span>DIRECT FARM-GATE PROCUREMENT</span>
          </div>
          <h1 className="font-serif-editorial text-3xl sm:text-5xl lg:text-6xl font-bold text-[#F7F5EE] leading-tight text-balance">
            Wholesale Plants in India for Commercial Landscapes & Projects
          </h1>
          <p className="mt-5 text-base sm:text-lg text-stone-200 font-light leading-relaxed text-balance">
            Gopala Krishna Nursery cultivates and coordinates bulk plant dispatches from Kadiyam, Andhra Pradesh — supplying landscape contractors, builders, farm owners, and retail nurseries nationwide.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button onClick={onOpenQuoteModal} className="btn-primary bg-[#B86B45] hover:bg-[#9E5734] border border-[#d6855b]/40 text-white min-h-[48px] px-7">
              <ShoppingBag className="w-4 h-4" />
              <span>Request Wholesale Quotation</span>
            </button>
            <a
              href={NURSERY_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp min-h-[48px] px-6 text-xs"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Overview & Value Proposition */}
      <section className="py-16 bg-white border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-[#60685F] leading-relaxed">
              <div className="text-xs font-bold uppercase tracking-widest text-[#1E4E3B]">
                THE NATIONAL SOURCING HUB
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-4xl font-bold text-[#081B15]">
                Why India’s Leading Projects Source from Kadiyam
              </h2>
              <p>
                Kadiyam, located along the Godavari River delta in Andhra Pradesh, is universally acknowledged as India’s nursery capital. The continuous deposition of mineral-rich alluvial silt creates soil conditions with superior organic humus, high moisture-retention, and an ideal microbial profile.
              </p>
              <p>
                Plants grown in this delta build dense fibrous root systems rather than constricted root-bound balls. When transplanted to project sites in Hyderabad, Bengaluru, Chennai, Pune, or Mumbai, they establish rapid lateral anchoring and adapt readily to diverse urban and semi-arid conditions.
              </p>
              <p>
                At Gopala Krishna Nursery, we manage end-to-end commercial procurement: verifying batch uniformities, preparing plants with root-moisture retention treatments, and loading dedicated container trucks with interstate transport documentation.
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#FAF8F5] p-7 rounded-2xl border border-[#E1E5DC] space-y-4">
              <h3 className="font-serif-editorial text-lg font-bold text-[#081B15]">
                Wholesale Procurement At a Glance:
              </h3>
              <div className="space-y-3 text-xs text-[#242923]">
                <div className="p-3 bg-white rounded-lg border border-[#E1E5DC]">
                  <div className="font-semibold text-[#081B15]">500+ Certified Varieties</div>
                  <div className="text-[#60685F] mt-0.5">Avenue trees, mature palms, GI fruit grafts, flowering shrubs & indoor foliage.</div>
                </div>
                <div className="p-3 bg-white rounded-lg border border-[#E1E5DC]">
                  <div className="font-semibold text-[#081B15]">Direct Grower Pricing</div>
                  <div className="text-[#60685F] mt-0.5">Zero middlemen markup; 25%–40% project savings vs local city retail nurseries.</div>
                </div>
                <div className="p-3 bg-white rounded-lg border border-[#E1E5DC]">
                  <div className="font-semibold text-[#081B15]">Dedicated Highway Transport</div>
                  <div className="text-[#60685F] mt-0.5">20ft, 24ft, and 32ft trucks dispatched along NH-16 to all major Indian commercial hubs.</div>
                </div>
                <div className="p-3 bg-white rounded-lg border border-[#E1E5DC]">
                  <div className="font-semibold text-[#081B15]">Tax Compliance & Bilty</div>
                  <div className="text-[#60685F] mt-0.5">Official GST invoices, transit passes, and active interstate e-way bills included.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Available Wholesale Categories */}
      <section className="py-16 bg-[#F7F5EE] border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-serif-editorial text-3xl font-bold text-[#081B15]">
              Wholesale Plant Categories Available for Dispatch
            </h2>
            <p className="mt-2 text-sm text-[#60685F]">
              Explore our core commercial categories cultivated for volume landscape supply across India.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PLANT_CATEGORIES.map((cat) => (
              <div key={cat.id} className="bg-white rounded-xl overflow-hidden border border-[#E1E5DC] p-5 flex flex-col justify-between">
                <div>
                  <SafeImage src={cat.image} alt={cat.name} aspectRatio="aspect-[16/10]" categoryTag={cat.name} className="rounded-lg mb-3" />
                  <h3 className="font-serif-editorial text-lg font-bold text-[#081B15]">{cat.name}</h3>
                  <p className="mt-1 text-xs text-[#60685F] line-clamp-2">{cat.shortDesc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#E1E5DC]">
                  <Link href={`/${cat.slug}/`} className="text-xs font-semibold text-[#1E4E3B] hover:text-[#081B15] flex items-center justify-between">
                    <span>Explore Species</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packaging & Highway Logistics Standards */}
      <section className="py-16 bg-white border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="text-xs font-bold uppercase tracking-widest text-[#1E4E3B] mb-2">
              ZERO TRANSIT DAMAGE PROTOCOL
            </div>
            <h2 className="font-serif-editorial text-3xl font-bold text-[#081B15]">
              How We Package & Transport Plants Across India
            </h2>
            <p className="mt-2 text-sm text-[#60685F]">
              Transporting living plants over 1,000+ kilometers requires engineered packaging to protect leaves, retain moisture, and prevent mechanical stem damage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-[#FAF8F5] rounded-xl border border-[#E1E5DC]">
              <PackageCheck className="w-8 h-8 text-[#1E4E3B] mb-3" />
              <h3 className="font-serif-editorial text-lg font-bold text-[#081B15]">
                1. Root-Ball Moisture Wrap
              </h3>
              <p className="mt-2 text-xs text-[#60685F] leading-relaxed">
                Field-dug trees and palms are drenched, coated with moisture-retention polymers, wrapped in heavy biodegradable burlap, and secured with wire netting to keep the root core damp for up to 5 days.
              </p>
            </div>

            <div className="p-6 bg-[#FAF8F5] rounded-xl border border-[#E1E5DC]">
              <Layers className="w-8 h-8 text-[#1E4E3B] mb-3" />
              <h3 className="font-serif-editorial text-lg font-bold text-[#081B15]">
                2. Multi-Tier Truck Staging
              </h3>
              <p className="mt-2 text-xs text-[#60685F] leading-relaxed">
                Potted shrubs and foliage are staged in custom multi-tier wooden truck decks or rigid plastic crates. This eliminates stacking weight on delicate foliage and allows free airflow through the cargo.
              </p>
            </div>

            <div className="p-6 bg-[#FAF8F5] rounded-xl border border-[#E1E5DC]">
              <Truck className="w-8 h-8 text-[#1E4E3B] mb-3" />
              <h3 className="font-serif-editorial text-lg font-bold text-[#081B15]">
                3. Temperature & Shade Netting
              </h3>
              <p className="mt-2 text-xs text-[#60685F] leading-relaxed">
                Truck beds are shrouded in breathable 75% agricultural shade netting. This deflects direct highway solar heat while allowing continuous air exchange, preventing heat shock and leaf drop.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Step by Step Ordering Process */}
      <section className="py-16 bg-[#F7F5EE] border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="font-serif-editorial text-3xl font-bold text-[#081B15]">
              Simple 4-Step Wholesale Procurement Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-white rounded-xl border border-[#E1E5DC]">
              <div className="text-xl font-bold font-mono text-[#B86B45] mb-2">01</div>
              <h3 className="font-serif-editorial text-base font-bold text-[#081B15]">Share Your Plant List</h3>
              <p className="mt-2 text-xs text-[#60685F] leading-relaxed">
                Send your Bill of Quantities (BOQ) or species list with approximate quantities and destination city via our online form or WhatsApp.
              </p>
            </div>

            <div className="p-6 bg-white rounded-xl border border-[#E1E5DC]">
              <div className="text-xl font-bold font-mono text-[#B86B45] mb-2">02</div>
              <h3 className="font-serif-editorial text-base font-bold text-[#081B15]">Inventory & Rate Check</h3>
              <p className="mt-2 text-xs text-[#60685F] leading-relaxed">
                Our wholesale desk inspects live nursery fields, shares current batch photographs, and provides an itemized quotation with freight details.
              </p>
            </div>

            <div className="p-6 bg-white rounded-xl border border-[#E1E5DC]">
              <div className="text-xl font-bold font-mono text-[#B86B45] mb-2">03</div>
              <h3 className="font-serif-editorial text-base font-bold text-[#081B15]">Order Lock & Loading</h3>
              <p className="mt-2 text-xs text-[#60685F] leading-relaxed">
                Upon order confirmation, plants are tagged, hydrated, packed with root wraps, and loaded securely into dedicated transport trucks.
              </p>
            </div>

            <div className="p-6 bg-white rounded-xl border border-[#E1E5DC]">
              <div className="text-xl font-bold font-mono text-[#B86B45] mb-2">04</div>
              <h3 className="font-serif-editorial text-base font-bold text-[#081B15]">Transit & Site Delivery</h3>
              <p className="mt-2 text-xs text-[#60685F] leading-relaxed">
                Vehicle dispatches with e-way bills and driver contact. The truck delivers directly to your project site or holding nursery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Commercial Buyer Sectors Grid */}
      <section className="py-16 bg-white border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="text-xs font-bold uppercase tracking-widest text-[#1E4E3B] mb-2">
              INDUSTRY-SPECIFIC WHOLESALE SOLUTIONS
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#081B15]">
              Dedicated Wholesale Frameworks by Buyer Sector
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {BUYER_INDUSTRIES.map((ind) => (
              <Link
                key={ind.id}
                href={ind.path}
                className="p-5 rounded-xl bg-[#FAF8F5] border border-[#E1E5DC] hover:border-[#081B15] transition-colors flex flex-col justify-between group"
              >
                <div>
                  <h3 className="font-serif-editorial text-base font-bold text-[#081B15] group-hover:text-[#1E4E3B]">
                    {ind.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#60685F] line-clamp-2">{ind.heroSubtitle}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#E1E5DC] text-xs font-semibold text-[#B86B45] inline-flex items-center gap-1">
                  <span>View Sector Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-14 bg-[#FAF8F5] border-b border-[#E1E5DC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#081B15] text-center mb-8">
            Commercial Wholesale FAQs
          </h2>
          <div className="space-y-4">
            {sectorFaqs.map((faq) => (
              <div key={faq.question} className="p-5 bg-white rounded-xl border border-[#E1E5DC]">
                <h3 className="font-serif-editorial text-base font-bold text-[#081B15]">
                  {faq.question}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#60685F] leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Block */}
      <section className="py-16 bg-[#06140F] text-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-serif-editorial text-3xl sm:text-4xl font-bold text-[#F7F5EE]">
            Ready to Request a Wholesale Plant Quote?
          </h2>
          <p className="mt-3 text-sm text-stone-200">
            Contact Gopala Krishna Nursery to discuss quantities, current batch specifications, and transit scheduling for your project.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button onClick={onOpenQuoteModal} className="btn-primary bg-[#B86B45] hover:bg-[#9E5734] border border-[#d6855b]/40 text-white">
              <ShoppingBag className="w-4 h-4" />
              <span>Request Bulk Quotation</span>
            </button>
            <a href={NURSERY_CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-xs">
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Talk to Nursery on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
