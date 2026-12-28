import React, { useState } from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { PLANT_CATEGORIES, BUYER_INDUSTRIES, PAN_INDIA_STATES, CITY_LOCATIONS, NURSERY_CONTACT } from '../data/nurseryData';
import { SafeImage } from '../components/common/SafeImage';
import { SITE_URL } from '../seo/seoConfig';
import { 
  ShoppingBag, 
  MessageCircle, 
  Truck, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  MapPin, 
  PackageCheck, 
  Building2, 
  FileSpreadsheet, 
  HelpCircle,
  Clock,
  Sparkles,
  Send,
  TreePine
} from 'lucide-react';
import { Link } from '../context/RouterContext';

interface WholesaleNurseryIndiaPageProps {
  onOpenQuoteModal: (topic?: string) => void;
}

export const WholesaleNurseryIndiaPage: React.FC<WholesaleNurseryIndiaPageProps> = ({ onOpenQuoteModal }) => {
  // Form state for Section 10
  const [formName, setFormName] = useState('');
  const [formOrg, setFormOrg] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formCity, setFormCity] = useState('');
  const [formCategory, setFormCategory] = useState('Avenue Trees & Shade Trees');
  const [formQty, setFormQty] = useState('100 - 500 Plants');
  const [formNotes, setFormNotes] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formPhone.trim() || !formCity.trim()) return;
    setFormSubmitted(true);
  };

  const schema = [
    {
      '@type': 'Service',
      name: 'Wholesale Plant Nursery in India — Gopala Krishna Nursery Kadiyam',
      serviceType: 'Commercial Plant Nursery & Wholesale Supply',
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: {
        '@type': 'Country',
        name: 'India',
      },
      description:
        'Wholesale plant nursery in India based in Kadiyam, Andhra Pradesh. Cultivating and supplying bulk avenue trees, fruit grafts, landscape palms, and flowering shrubs for commercial projects nationwide.',
    },
    {
      '@type': 'HowTo',
      name: 'How to Source Bulk Wholesale Plants from Kadiyam Across India',
      description: '4-step B2B procurement workflow from BOQ submission to multi-tier highway truck delivery.',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Share Plant Schedule',
          text: 'Provide species list, required polybag diameter, clear stem height, target quantities, and delivery city.',
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Batch Verification',
          text: 'Our nursery team inspects live field rows, shares authentic current photos/videos, and issues an itemized quote.',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Packing & Staging',
          text: 'Plants are hydrated, root-balled with burlap and moisture polymers, and loaded into dedicated multi-tier trucks.',
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: 'Site Dispatch',
          text: 'Dedicated NH-16 trucks travel with GST tax invoice, e-way bill, and driver tracking straight to your site.',
        },
      ],
    },
  ];

  const wholesaleFaqs = [
    {
      q: 'What distinguishes a wholesale plant nursery in Kadiyam from local city plant sellers?',
      a: 'A primary grower wholesale plant nursery in Kadiyam cultivates stock directly in fertile Godavari alluvial silt acres. Buyers receive farm-gate rates without distributor markups, uniform single-batch specimen sizing, and hardened root balls designed for highway transit and high survival rates.'
    },
    {
      q: 'What is the standard minimum order quantity for wholesale plant procurement?',
      a: 'Wholesale pricing generally applies to orders of 50 to 100 units for mature avenue trees or specimen palms, and 200 to 500+ units for flowering shrubs, hedging, or fruit grafts. We also assemble consolidated mixed-species truckloads for project BOQs.'
    },
    {
      q: 'How does Kadiyam Plants Nursery coordinate long-distance road transport across India?',
      a: 'We organize dedicated 20ft, 24ft, and 32ft ventilated container trucks dispatched along National Highway 16 (NH-16). Plants receive root-ball burlap wrapping, polymer moisture retention treatments, and protective shade-net staging to prevent desiccation during 1 to 4 days of transit.'
    },
    {
      q: 'Can landscape contractors send a custom Bill of Quantities (BOQ) for quotation?',
      a: 'Yes. You can upload or WhatsApp your complete plant schedule detailing species, required polybag diameter or root-ball caliper, and delivery destination. Our wholesale desk prepares an itemized rate quote and estimated freight timetable.'
    },
    {
      q: 'What transit documentation is provided with interstate plant consignments?',
      a: 'Every commercial consignment is dispatched with official GST tax invoices, transit bilty documentation, e-way bills, and driver contact information for seamless interstate transit across checkposts.'
    }
  ];

  return (
    <div className="bg-[#FAF8F5]">
      <SeoHead
        title="Wholesale Plant Supply Across India | Direct Kadiyam Nursery"
        description="Source direct from Gopala Krishna Nursery (Kadiyam Plants Nursery), a leading wholesale plant nursery in India. Bulk fruit plants, avenue trees, landscape palms, and flowering shrubs delivered to Vizag, Srikakulam, Hyderabad & pan-India."
        keywords="Wholesale Plant Nursery in India, Kadiyam Wholesale Plant Nursery, Bulk Plant Supplier India, Wholesale Plants Vizag, Wholesale Plants Srikakulam, Gopala Krishna Nursery"
        canonicalPath="/wholesale-plant-nursery-india/"
        breadcrumbs={[{ label: 'Wholesale Plant Nursery in India' }]}
        faqs={wholesaleFaqs.map((item) => ({ question: item.q, answer: item.a }))}
        jsonLd={schema}
      />

      <Breadcrumbs items={[{ label: 'Wholesale Plant Nursery in India' }]} />

      {/* SECTION 1: Introduction to the Kadiyam Nursery and its Actual Offering */}
      <section className="py-14 lg:py-22 bg-[#081B15] text-white relative overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-[#DFC07A] text-xs font-semibold uppercase tracking-wider mb-4 border border-white/10">
              <TreePine className="w-3.5 h-3.5 text-[#DFC07A]" />
              <span>DIRECT FARM-GATE SOURCING FROM KADIYAM, AP</span>
            </div>

            {/* Primary H1 */}
            <h1 className="font-serif-editorial text-3xl sm:text-5xl lg:text-6xl font-bold text-[#FAF8F5] leading-tight text-balance">
              Wholesale Plant Nursery in India
            </h1>

            <p className="mt-5 text-base sm:text-lg text-stone-300 font-light leading-relaxed text-balance">
              Kadiyam Plants Nursery (Gopala Krishna Nursery) operates from the Godavari River delta in Andhra Pradesh, cultivating and dispatching volume botanical stock for commercial landscaping, resort projects, infrastructure green belts, orchards, and regional nurseries nationwide.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => onOpenQuoteModal('Wholesale Supply India')}
                className="btn-primary bg-[#B86B45] hover:bg-[#A35936] text-white border border-[#DFC07A]/30 min-h-[48px] px-8 text-xs sm:text-sm"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Request Wholesale Quotation</span>
              </button>

              <Link
                href="/wholesale-price-list/"
                className="btn-hero-secondary min-h-[48px] px-6 text-xs sm:text-sm"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>Rate Guide &amp; Truck Estimator</span>
              </Link>

              <a
                href={NURSERY_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp min-h-[48px] px-6 text-xs sm:text-sm"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Chat with Wholesale Desk</span>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: Plant Categories Available for Wholesale Enquiries */}
      <section className="py-16 bg-white border-b border-[#E5E9E2]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-12 text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B86B45]">
              COMMERCIAL INVENTORY
            </span>
            <h2 className="font-serif-editorial text-2xl sm:text-4xl font-bold text-[#081B15] mt-1">
              Plant Categories Cultivated for Wholesale Supply
            </h2>
            <p className="mt-2 text-sm text-[#536259] leading-relaxed">
              Every category is propagated with root health, stem caliper, and climatic resilience prioritized to ensure seamless post-transplant performance across Indian conditions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PLANT_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E5E9E2] flex flex-col justify-between group hover:border-[#081B15] transition-colors"
              >
                <div>
                  <div className="aspect-[16/11] rounded-xl overflow-hidden mb-3.5 bg-stone-100">
                    <SafeImage src={cat.image} alt={cat.name} aspectRatio="aspect-[16/11]" categoryTag={cat.name} />
                  </div>
                  <h3 className="font-serif-editorial text-lg font-bold text-[#081B15] group-hover:text-[#1E4E3B]">
                    {cat.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#536259] line-clamp-3 leading-relaxed">
                    {cat.shortDesc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E5E9E2] flex items-center justify-between">
                  <Link
                    href={`/${cat.slug}/`}
                    className="text-xs font-semibold text-[#081B15] hover:text-[#1E4E3B] flex items-center gap-1"
                  >
                    <span>View Specifications</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    onClick={() => onOpenQuoteModal(cat.name)}
                    className="text-[11px] font-semibold text-[#B86B45] hover:underline"
                  >
                    Enquire ↗
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 3: Types of Buyers the Nursery Serves */}
      <section className="py-16 bg-[#FAF8F5] border-b border-[#E5E9E2]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1E4E3B]">
              COMMERCIAL PARTNERSHIPS
            </span>
            <h2 className="font-serif-editorial text-2xl sm:text-4xl font-bold text-[#081B15] mt-1">
              Types of Wholesale Buyers We Serve Across India
            </h2>
            <p className="mt-2 text-sm text-[#536259]">
              Tailored procurement support designed around real project specifications, schedules, and batch uniformities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BUYER_INDUSTRIES.map((ind) => (
              <div
                key={ind.id}
                className="p-6 rounded-2xl bg-white border border-[#E5E9E2] flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#E2ECE5] text-[#081B15] flex items-center justify-center mb-4 font-bold text-sm">
                    <Building2 className="w-5 h-5 text-[#1E4E3B]" />
                  </div>
                  <h3 className="font-serif-editorial text-lg font-bold text-[#081B15]">
                    {ind.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#536259] leading-relaxed">
                    {ind.overview}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#E5E9E2] space-y-1.5">
                    <span className="text-[11px] font-bold text-[#081B15] uppercase tracking-wider block">
                      Key Project Needs:
                    </span>
                    {ind.keyProcurementRequirements.slice(0, 3).map((req, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-[#536259]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#1E4E3B] shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{req}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-[#E5E9E2]">
                  <Link
                    href={ind.path}
                    className="text-xs font-semibold text-[#081B15] hover:text-[#1E4E3B] flex items-center justify-between"
                  >
                    <span>Read Procurement Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 4: Bulk Procurement Process (4 Steps) */}
      <section className="py-16 bg-white border-b border-[#E5E9E2]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B86B45]">
              TRANSPARENT PROCUREMENT
            </span>
            <h2 className="font-serif-editorial text-2xl sm:text-4xl font-bold text-[#081B15] mt-1">
              The 4-Step Wholesale Sourcing Workflow
            </h2>
            <p className="mt-2 text-sm text-[#536259]">
              How commercial plant buyers enquire, verify nursery inventory, and receive consignments.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E5E9E2]">
              <div className="text-2xl font-bold font-mono text-[#B86B45] mb-2">01</div>
              <h3 className="font-serif-editorial text-base font-bold text-[#081B15]">Share Plant Schedule</h3>
              <p className="mt-2 text-xs text-[#536259] leading-relaxed">
                Provide your species list, required bag diameter, clear stem height, target quantities, and delivery site address.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E5E9E2]">
              <div className="text-2xl font-bold font-mono text-[#B86B45] mb-2">02</div>
              <h3 className="font-serif-editorial text-base font-bold text-[#081B15]">Batch Verification</h3>
              <p className="mt-2 text-xs text-[#536259] leading-relaxed">
                Our nursery team inspects live field rows, shares authentic current photographs, and provides an itemized quote with freight.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E5E9E2]">
              <div className="text-2xl font-bold font-mono text-[#B86B45] mb-2">03</div>
              <h3 className="font-serif-editorial text-base font-bold text-[#081B15]">Packing & Staging</h3>
              <p className="mt-2 text-xs text-[#536259] leading-relaxed">
                Plants are tagged, hydrated, root-balled with burlap and moisture polymers, and loaded systematically into dedicated trucks.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E5E9E2]">
              <div className="text-2xl font-bold font-mono text-[#B86B45] mb-2">04</div>
              <h3 className="font-serif-editorial text-base font-bold text-[#081B15]">Site Dispatch</h3>
              <p className="mt-2 text-xs text-[#536259] leading-relaxed">
                The truck travels directly via NH-16 with official GST invoice, e-way bill, and driver tracking straight to your unloading dock.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 5: Factors Buyers Should Clarify Before Ordering */}
      <section className="py-16 bg-[#FAF8F5] border-b border-[#E5E9E2]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-6 space-y-4 text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E4E3B]">
                BUYER GUIDANCE
              </span>
              <h2 className="font-serif-editorial text-2xl sm:text-4xl font-bold text-[#081B15]">
                Factors Buyers Should Clarify Before Ordering
              </h2>
              <p className="text-sm text-[#536259] leading-relaxed">
                To guarantee zero miscommunication and ensure exact compatibility with architectural standards, consider these horticultural details prior to order confirmation:
              </p>
              
              <div className="space-y-3 pt-2">
                <div className="p-3.5 rounded-xl bg-white border border-[#E5E9E2]">
                  <strong className="text-xs font-bold text-[#081B15] block">1. Stem Caliper & Container Sizing</strong>
                  <span className="text-xs text-[#536259]">Specify trunk diameter at 1ft above soil level and polybag size (e.g., 10", 14", 18" bags) rather than relying solely on overall height.</span>
                </div>

                <div className="p-3.5 rounded-xl bg-white border border-[#E5E9E2]">
                  <strong className="text-xs font-bold text-[#081B15] block">2. Site Unloading & Crane Availability</strong>
                  <span className="text-xs text-[#536259]">Specimen palms (12–25ft) and large root-balled avenue trees require on-site hydra cranes or forklifts ready at delivery time.</span>
                </div>

                <div className="p-3.5 rounded-xl bg-white border border-[#E5E9E2]">
                  <strong className="text-xs font-bold text-[#081B15] block">3. Planting Pit & Hydration Readiness</strong>
                  <span className="text-xs text-[#536259]">Ensure pits are excavated, conditioned with compost, and drip irrigation lines are functional before trucks arrive.</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="p-7 rounded-2xl bg-white border border-[#E5E9E2] space-y-4">
                <h3 className="font-serif-editorial text-xl font-bold text-[#081B15]">
                  Need Help Reviewing Your Plant Schedule?
                </h3>
                <p className="text-xs text-[#536259] leading-relaxed">
                  Our Kadiyam wholesale desk has 25+ years of nursery cultivation experience. We can cross-reference botanical species, recommend climate-hardy alternatives, and optimize truck packing density.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => onOpenQuoteModal('BOQ Consultation')}
                    className="btn-primary text-xs py-2.5 px-5"
                  >
                    <span>Request BOQ Review</span>
                  </button>
                  <a
                    href={NURSERY_CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary text-xs py-2.5 px-5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp Inquiry</span>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 6: Transportation and Dispatch Considerations */}
      <section className="py-16 bg-white border-b border-[#E5E9E2]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-10 text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B86B45]">
              PAN-INDIA ROAD LOGISTICS
            </span>
            <h2 className="font-serif-editorial text-2xl sm:text-4xl font-bold text-[#081B15] mt-1">
              Transportation and Dispatch Protocols
            </h2>
            <p className="mt-2 text-sm text-[#536259]">
              Transporting living nursery stock across 1,500+ kilometers requires engineered packaging and active climate buffers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E5E9E2]">
              <PackageCheck className="w-8 h-8 text-[#1E4E3B] mb-3" />
              <h3 className="font-serif-editorial text-lg font-bold text-[#081B15]">Root-Ball Burlap Wrap</h3>
              <p className="mt-2 text-xs text-[#536259] leading-relaxed">
                Field-dug trees and palms are drenched with water and polymer gels, securely bound in organic burlap, and tied with wire to preserve root mass moisture.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E5E9E2]">
              <Truck className="w-8 h-8 text-[#1E4E3B] mb-3" />
              <h3 className="font-serif-editorial text-lg font-bold text-[#081B15]">Ventilated Container Trucks</h3>
              <p className="mt-2 text-xs text-[#536259] leading-relaxed">
                We book dedicated 20ft, 24ft, and 32ft trucks fitted with 75% agricultural shade netting that shields foliage from highway heat while allowing free airflow.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E5E9E2]">
              <FileSpreadsheet className="w-8 h-8 text-[#1E4E3B] mb-3" />
              <h3 className="font-serif-editorial text-lg font-bold text-[#081B15]">E-Way Bill & Compliance</h3>
              <p className="mt-2 text-xs text-[#536259] leading-relaxed">
                All vehicles carry official GST tax invoices, interstate transit documentation, and active e-way bills to ensure zero checkpost delays.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 7: Related Plant Category Pages */}
      <section className="py-14 bg-[#FAF8F5] border-b border-[#E5E9E2]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
            <div>
              <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#081B15]">
                Explore Specific Nursery Categories
              </h2>
              <p className="text-xs text-[#536259] mt-0.5">
                Detailed variety lists, bag sizes, and cultivation specs for volume buyers
              </p>
            </div>
            <Link
              href="/plant-catalogue/"
              className="text-xs font-semibold text-[#081B15] hover:underline flex items-center gap-1"
            >
              <span>View Full Plant Catalogue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {PLANT_CATEGORIES.slice(0, 6).map((cat) => (
              <Link
                key={cat.id}
                href={`/${cat.slug}/`}
                className="p-3 bg-white rounded-xl border border-[#E5E9E2] text-center hover:border-[#081B15] transition-colors group block"
              >
                <div className="text-xs font-bold text-[#081B15] group-hover:text-[#1E4E3B] truncate">
                  {cat.name.split('&')[0]}
                </div>
                <div className="text-[10px] text-[#536259] mt-0.5">
                  Explore species ↗
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: Relevant City and State Service-Area Pages */}
      <section className="py-14 bg-white border-b border-[#E5E9E2]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
            <div>
              <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#081B15]">
                Nationwide Delivery Corridors & Priority Hubs
              </h2>
              <p className="text-xs text-[#536259] mt-0.5">
                Direct highway routes connecting Kadiyam nursery acres to major commercial metropolitan areas
              </p>
            </div>
            <Link
              href="/locations/"
              className="text-xs font-semibold text-[#081B15] hover:underline flex items-center gap-1"
            >
              <span>View All 28+ State Corridors</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
            {CITY_LOCATIONS.map((city) => (
              <Link
                key={city.slug}
                href={city.path}
                className="p-3 bg-[#FAF8F5] rounded-xl border border-[#E5E9E2] text-left hover:border-[#081B15] transition-colors group block"
              >
                <div className="text-xs font-bold text-[#081B15] group-hover:text-[#1E4E3B]">
                  {city.city === 'Visakhapatnam' ? 'Visakhapatnam (Vizag)' : city.city}
                </div>
                <div className="text-[10px] text-[#536259]">
                  {city.state}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: Genuine FAQs */}
      <section className="py-16 bg-[#FAF8F5] border-b border-[#E5E9E2]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1E4E3B]">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#081B15] mt-1">
              Wholesale Plant Sourcing Questions Answered
            </h2>
          </div>

          <div className="space-y-4 text-left">
            {wholesaleFaqs.map((faq, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-white border border-[#E5E9E2]">
                <h3 className="font-serif-editorial text-base font-bold text-[#081B15]">
                  {faq.q}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#536259] leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: High-Converting Bulk Enquiry Form */}
      <section id="wholesale-enquiry" className="py-16 lg:py-24 bg-[#081B15] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <span className="text-xs font-bold uppercase tracking-wider text-[#DFC07A]">
            DIRECT NURSERY PROCUREMENT
          </span>
          <h2 className="font-serif-editorial text-2xl sm:text-4xl font-bold text-[#FAF8F5] mt-1">
            Request a Wholesale Plant Quotation
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-stone-300 max-w-lg mx-auto">
            Share your species list, target quantities, and delivery city. Our Kadiyam wholesale desk will prepare farm-gate pricing and freight details.
          </p>

          <div className="mt-8 bg-[#0D241C] rounded-2xl p-6 sm:p-8 border border-white/10 text-left">
            {!formSubmitted ? (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Chandra"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 bg-[#06140F] rounded-lg border border-white/15 text-white placeholder-stone-500 focus:outline-none focus:border-[#C49746]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">
                      Organization / Business
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. GreenHorizon Infra / Resort"
                      value={formOrg}
                      onChange={(e) => setFormOrg(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 bg-[#06140F] rounded-lg border border-white/15 text-white placeholder-stone-500 focus:outline-none focus:border-[#C49746]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 9876543210"
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 bg-[#06140F] rounded-lg border border-white/15 text-white placeholder-stone-500 focus:outline-none focus:border-[#C49746]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">
                      Delivery City & State *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Hyderabad, Telangana"
                      value={formCity}
                      onChange={(e) => setFormCity(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 bg-[#06140F] rounded-lg border border-white/15 text-white placeholder-stone-500 focus:outline-none focus:border-[#C49746]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">
                      Primary Plant Category
                    </label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 bg-[#06140F] rounded-lg border border-white/15 text-white focus:outline-none focus:border-[#C49746]"
                    >
                      <option value="Avenue Trees & Shade Trees">Avenue Trees & Shade Trees</option>
                      <option value="Fruit Plants & Commercial Grafts">Fruit Plants & Commercial Grafts</option>
                      <option value="Mature Palms & Cycads">Mature Palms & Cycads</option>
                      <option value="Flowering Shrubs">Flowering Shrubs</option>
                      <option value="Bamboo & Privacy Screening">Bamboo & Privacy Screening</option>
                      <option value="Ornamental Foliage & Shrubs">Ornamental Foliage & Shrubs</option>
                      <option value="Mixed BOQ Variety List">Mixed BOQ Variety List</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">
                      Estimated Quantity
                    </label>
                    <select
                      value={formQty}
                      onChange={(e) => setFormQty(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 bg-[#06140F] rounded-lg border border-white/15 text-white focus:outline-none focus:border-[#C49746]"
                    >
                      <option value="50 - 100 Plants">50 - 100 Plants</option>
                      <option value="100 - 500 Plants">100 - 500 Plants</option>
                      <option value="500 - 2,000 Plants">500 - 2,000 Plants</option>
                      <option value="Full Truckload (3,000+ Plants)">Full Truckload (3,000+ Plants)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">
                    Plant Species List / Notes
                  </label>
                  <textarea
                    rows={2}
                    placeholder="List species names, required bag sizes, or project delivery deadline..."
                    value={formNotes}
                    onChange={(e) => setFormNotes(e.target.value)}
                    className="w-full text-xs px-3.5 py-2.5 bg-[#06140F] rounded-lg border border-white/15 text-white placeholder-stone-500 focus:outline-none focus:border-[#C49746]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    type="submit"
                    className="btn-primary w-full sm:flex-1 bg-[#B86B45] hover:bg-[#A35936] text-white py-3 border border-[#DFC07A]/30 text-xs shadow-md"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Wholesale Enquiry</span>
                  </button>

                  <a
                    href={`https://wa.me/919866594908?text=*WHOLESALE%20INQUIRY*%0AName:%20${formName || 'Buyer'}%0APhone:%20${formPhone}%0ACity:%20${formCity}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp w-full sm:w-auto py-3 text-xs"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>Enquire via WhatsApp</span>
                  </a>
                </div>
              </form>
            ) : (
              <div className="py-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#128C7E]/20 text-[#86E4D6] border border-[#128C7E]/40 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-serif-editorial text-xl font-bold text-white">
                  Enquiry Registered with Wholesale Desk
                </h3>
                <p className="text-xs text-stone-300 max-w-sm mx-auto leading-relaxed">
                  Thank you, {formName}. Our Kadiyam nursery team will inspect current batch availability and reach out to you at <span className="font-mono text-white font-bold">{formPhone}</span> shortly.
                </p>
                <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={`https://wa.me/919866594908?text=${encodeURIComponent(
                      `*WHOLESALE INQUIRY*\nName: ${formName}\nOrg: ${formOrg || 'N/A'}\nPhone: ${formPhone}\nCity: ${formCity}\nCategory: ${formCategory}\nQty: ${formQty}\nNotes: ${formNotes || 'None'}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp text-xs py-2.5 px-5"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>Fast-Track on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setFormSubmitted(false)}
                    className="text-xs text-stone-400 hover:text-white underline cursor-pointer"
                  >
                    Send another enquiry
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </section>

    </div>
  );
};
