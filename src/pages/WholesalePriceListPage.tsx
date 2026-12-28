import React, { useMemo, useState } from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Link } from '../context/RouterContext';
import { NURSERY_CONTACT, PAN_INDIA_STATES } from '../data/nurseryData';
import {
  CONTAINER_BAG_SPECS,
  WHOLESALE_BAG_GRADES,
  WHOLESALE_ESTIMATOR_CATEGORIES,
  WHOLESALE_RATE_GUIDE_ROWS,
} from '../data/wholesaleCatalogData';
import { SITE_URL, toCanonicalUrl } from '../seo/seoConfig';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  FileSpreadsheet,
  MessageCircle,
  PackageCheck,
  Search,
  ShoppingBag,
  Truck,
} from 'lucide-react';

interface WholesalePriceListPageProps {
  onOpenQuoteModal: (topic?: string) => void;
}

const FILTER_GROUPS = [
  'All',
  'Avenue Trees',
  'Palms & Cycads',
  'Fruit Grafts',
  'Flowering Shrubs',
  'Indoor Foliage',
  'Bamboo & Screens',
  'Groundcovers & Turf',
  'Agroforestry',
] as const;

export const WholesalePriceListPage: React.FC<WholesalePriceListPageProps> = ({
  onOpenQuoteModal,
}) => {
  const [selectedGroup, setSelectedGroup] = useState<(typeof FILTER_GROUPS)[number]>('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Interactive Wholesale Truckload & BOQ Estimator state
  const [estCategory, setEstCategory] = useState<string>('avenue');
  const [estGrade, setEstGrade] = useState<string>('medium');
  const [estQuantity, setEstQuantity] = useState<number>(500);
  const [estStateIdx, setEstStateIdx] = useState<number>(0);

  const filteredRows = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return WHOLESALE_RATE_GUIDE_ROWS.filter((row) => {
      const matchesGroup = selectedGroup === 'All' || row.categoryGroup === selectedGroup;
      const matchesSearch =
        !q ||
        row.title.toLowerCase().includes(q) ||
        row.popularVarieties.toLowerCase().includes(q) ||
        row.bagAndRootGrade.toLowerCase().includes(q);
      return matchesGroup && matchesSearch;
    });
  }, [selectedGroup, searchTerm]);

  const activeCategoryObj =
    WHOLESALE_ESTIMATOR_CATEGORIES.find((c) => c.id === estCategory) ||
    WHOLESALE_ESTIMATOR_CATEGORIES[0];
  const activeGradeObj =
    WHOLESALE_BAG_GRADES.find((g) => g.id === estGrade) || WHOLESALE_BAG_GRADES[1];
  const activeStateObj = PAN_INDIA_STATES[estStateIdx] || PAN_INDIA_STATES[0];

  const truckEstimate = useMemo(() => {
    const qty = Math.max(10, estQuantity || 0);
    const load17Pct = Math.round((qty / activeGradeObj.per17ft) * 100);
    const load32Pct = Math.round((qty / activeGradeObj.per32ft) * 100);

    let vehicle = 'Part-Load (PTL) Consolidated Van / Eicher';
    if (load17Pct >= 75 && load17Pct <= 115) {
      vehicle = '1× Dedicated 17ft Eicher / DCM (Multi-Tier Racked)';
    } else if (load17Pct > 115 && load32Pct <= 110) {
      vehicle = '1× Dedicated 24ft–32ft Multi-Tier Highway Truck (FTL)';
    } else if (load32Pct > 110) {
      const count = Math.ceil(qty / activeGradeObj.per32ft);
      vehicle = `${count}× Dedicated 32ft Multi-Tier FTL Trucks`;
    } else if (qty <= 150 && !activeGradeObj.craneNeeded) {
      vehicle = 'Bolero Pickup / Shared Regional Express Dispatch';
    }

    return {
      qty,
      vehicle,
      load17Pct,
      load32Pct,
    };
  }, [estQuantity, activeGradeObj]);

  const estimatorSummaryText = `${truckEstimate.qty.toLocaleString('en-IN')} units of ${activeCategoryObj.label} (${activeGradeObj.label}) to ${activeStateObj.state} — Suggested: ${truckEstimate.vehicle}`;

  const faqs = [
    {
      question: 'Why do Kadiyam wholesale plant prices depend on polybag size and stem caliper?',
      answer:
        'A 3-foot Tabebuia in an 8" polybag requires only 6–8 months of cultivation, whereas a 12-foot cured avenue tree in a 24" HDPE bag represents 3–4 years of root pruning, staking, and soil media. Quoting strictly by exact bag diameter, height, and stem caliper ensures transparent farm-gate rates without hidden substitutions.',
    },
    {
      question: 'How much do bulk buyers save by sourcing directly from Gopala Krishna Nursery vs city dealers?',
      answer:
        'Developers, landscape contractors, and retail nurseries typically save 25% to 40% compared to local urban re-wholesalers, because all stock is cultivated on our Kadiyam farm blocks with zero intermediary broker commissions.',
    },
    {
      question: 'Can we mix multiple plant categories inside one wholesale truckload?',
      answer:
        'Yes. Our loading crews load heavy 18"–24" root-balled trees and palms along the floor deck and stack 6"–12" flowering shrubs, fruit grafts, and indoor foliage cleanly on cushioned multi-tier wooden shelving above.',
    },
    {
      question: 'Do wholesale orders include GST tax invoices and interstate e-way bills?',
      answer:
        'Yes. Every commercial dispatch leaves our Veeravaram Road yard in Kadiyam with official GST tax invoices, delivery challans, active e-way bills, and driver contact tracking.',
    },
  ];

  const schemas = [
    {
      '@type': 'ItemList',
      name: 'Kadiyam Wholesale Plant Specifications & Bulk Rate Guide',
      numberOfItems: WHOLESALE_RATE_GUIDE_ROWS.length,
      itemListElement: WHOLESALE_RATE_GUIDE_ROWS.map((row, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: row.title,
        url: toCanonicalUrl(row.speciesPath || row.categoryPath),
      })),
    },
    {
      '@type': 'WebApplication',
      name: 'Wholesale Plant Truckload & BOQ Estimator — Gopala Krishna Nursery',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'All',
      url: toCanonicalUrl('/wholesale-price-list/'),
      description:
        'Interactive Kadiyam nursery tool calculating recommended truck sizes (17ft Eicher vs 32ft FTL), transit timelines across India, and container grading for wholesale plant BOQs.',
    },
    {
      '@type': 'Service',
      name: 'Direct Farm-Gate Wholesale Plant Pricing & Quotation',
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: 'India',
    },
  ];

  return (
    <div className="bg-[#FAF8F4]">
      <SeoHead
        title="Wholesale Plant Price List & Bulk Rate Guide India | Gopala Krishna Nursery"
        description="Official Kadiyam wholesale plant specification & bulk rate guide from Gopala Krishna Nursery. Compare polybag inch grades, stem calipers, MOQs, 17ft/32ft truck capacities & calculate freight across India."
        keywords="wholesale plant price list india, kadiyam nursery price list, wholesale plants price list, bulk plant rates india, kadiyam wholesale plant rates, nursery bag size truck capacity calculator"
        canonicalPath="/wholesale-price-list/"
        pageType="CollectionPage"
        breadcrumbs={[
          { label: 'Wholesale Plant Nursery India', href: '/wholesale-plant-nursery-india/' },
          { label: 'Wholesale Price & Rate Guide' },
        ]}
        faqs={faqs}
        jsonLd={schemas}
      />

      <Breadcrumbs
        items={[
          { label: 'Wholesale Plant Nursery India', href: '/wholesale-plant-nursery-india/' },
          { label: 'Wholesale Price & Rate Guide' },
        ]}
      />

      {/* Clean Editorial Header */}
      <section className="py-14 lg:py-20 bg-[#122B22] text-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#DFC07A] text-xs font-semibold uppercase tracking-wider mb-4 border border-white/10">
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>TRANSPARENT FARM-GATE RATE &amp; SPEC GUIDE</span>
          </div>
          <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-[#FAF8F4] leading-tight text-balance">
            Kadiyam Wholesale Plant Price List &amp; Bulk Rate Guide
          </h1>
          <p className="mt-4 text-base sm:text-lg text-stone-200 font-light leading-relaxed text-balance">
            Accurate wholesale pricing starts with exact bag diameter, stem height, and truckload density. Browse our commercial grading specifications below or use the Truckload Estimator to request an exact batch-verified ex-nursery quote in 2–4 hours.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenQuoteModal('Wholesale Rate Card Request')}
              className="btn-hero-primary text-xs"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Request Current Season Rate Sheet</span>
            </button>
            <a href="#truckload-estimator" className="btn-hero-secondary text-xs">
              <Calculator className="w-4 h-4" />
              <span>Calculate Truckload &amp; Freight</span>
            </a>
          </div>
        </div>
      </section>

      {/* Filter & Searchable Wholesale Specifications Table */}
      <section className="py-14 bg-white border-b border-[#E3DFD4]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#4F8A2C]">
                WHOLESALE GRADING &amp; CONTAINER MATRIX
              </span>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#122B22] mt-1">
                Commercial Plant Specifications, MOQs &amp; Truck Capacities
              </h2>
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-[#515E55] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search species, palms, bag size..."
                aria-label="Filter wholesale plant table"
                className="w-full pl-10 pr-4 py-2.5 text-xs bg-[#FAF8F4] rounded-lg border border-[#E3DFD4] text-[#122B22] focus:outline-none focus:ring-1 focus:ring-[#122B22]"
              />
            </div>
          </div>

          {/* Clean Category Filter Chips */}
          <div className="flex flex-wrap gap-2 mb-8">
            {FILTER_GROUPS.map((group) => {
              const active = selectedGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => setSelectedGroup(group)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#122B22] text-[#FAF8F4]'
                      : 'bg-[#FAF8F4] text-[#515E55] hover:text-[#122B22] border border-[#E3DFD4]'
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>

          {/* Clean Responsive Table */}
          <div className="overflow-x-auto rounded-2xl border border-[#E3DFD4] bg-[#FAF8F4]">
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr className="bg-[#122B22] text-[#FAF8F4] text-xs uppercase tracking-wider">
                  <th className="py-3.5 px-5 font-semibold">Category &amp; Popular Varieties</th>
                  <th className="py-3.5 px-4 font-semibold">Container / Root Grade</th>
                  <th className="py-3.5 px-4 font-semibold">Dispatch Height</th>
                  <th className="py-3.5 px-4 font-semibold">Minimum Lot</th>
                  <th className="py-3.5 px-4 font-semibold">Truck Capacity</th>
                  <th className="py-3.5 px-5 font-semibold text-right">Farm-Gate Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3DFD4] text-xs sm:text-sm bg-white">
                {filteredRows.map((row) => (
                  <tr key={row.id} className="hover:bg-[#FAF8F4]/80 transition-colors">
                    <td className="py-4 px-5">
                      <Link
                        href={row.categoryPath}
                        className="font-serif-editorial text-base font-bold text-[#122B22] hover:text-[#D95D24] block"
                      >
                        {row.title}
                      </Link>
                      <p className="text-xs text-[#515E55] mt-1">{row.popularVarieties}</p>
                    </td>
                    <td className="py-4 px-4 font-medium text-[#1C241E]">{row.bagAndRootGrade}</td>
                    <td className="py-4 px-4 text-[#515E55]">{row.dispatchHeight}</td>
                    <td className="py-4 px-4 text-[#515E55]">{row.minWholesaleLot}</td>
                    <td className="py-4 px-4 text-[#515E55]">{row.truckCapacityRef}</td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onOpenQuoteModal(`${row.title} (${row.bagAndRootGrade})`)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#122B22] hover:bg-[#1B3D2F] text-[#FAF8F4] text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <span>Get Rate</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredRows.length === 0 && (
            <div className="text-center py-10 text-sm text-[#515E55]">
              No matching wholesale specification row found.{' '}
              <button
                type="button"
                onClick={() => {
                  setSelectedGroup('All');
                  setSearchTerm('');
                }}
                className="text-[#D95D24] font-semibold underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Interactive Wholesale Truckload & BOQ Estimator */}
      <section id="truckload-estimator" className="py-16 bg-[#FAF8F4] border-b border-[#E3DFD4]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-[#E3DFD4] p-6 sm:p-10 shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4F8A2C]">
                  <Calculator className="w-4 h-4 text-[#D95D24]" />
                  <span>WHOLESALE TRUCKLOAD &amp; FREIGHT ESTIMATOR</span>
                </div>
                <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#122B22]">
                  Plan Your Bulk Order Volume &amp; Vehicle Size
                </h2>
                <p className="text-sm text-[#515E55] leading-relaxed">
                  Select your target plant group, container grade, quantity, and destination state to estimate optimal truck allocation and highway transit timing from Kadiyam.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="est-category"
                      className="block text-xs font-bold uppercase tracking-wider text-[#515E55] mb-1.5"
                    >
                      Plant Category
                    </label>
                    <select
                      id="est-category"
                      value={estCategory}
                      onChange={(e) => setEstCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F4] border border-[#D4CFC2] text-xs sm:text-sm font-medium text-[#122B22]"
                    >
                      {WHOLESALE_ESTIMATOR_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="est-grade"
                      className="block text-xs font-bold uppercase tracking-wider text-[#515E55] mb-1.5"
                    >
                      Polybag / Specimen Grade
                    </label>
                    <select
                      id="est-grade"
                      value={estGrade}
                      onChange={(e) => setEstGrade(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F4] border border-[#D4CFC2] text-xs sm:text-sm font-medium text-[#122B22]"
                    >
                      {WHOLESALE_BAG_GRADES.map((g) => (
                        <option key={g.id} value={g.id}>
                          {g.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="est-quantity"
                      className="block text-xs font-bold uppercase tracking-wider text-[#515E55] mb-1.5"
                    >
                      Estimated Plant Quantity
                    </label>
                    <input
                      id="est-quantity"
                      type="number"
                      min={10}
                      step={50}
                      value={estQuantity}
                      onChange={(e) => setEstQuantity(parseInt(e.target.value, 10) || 0)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F4] border border-[#D4CFC2] text-sm font-semibold text-[#122B22]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="est-state"
                      className="block text-xs font-bold uppercase tracking-wider text-[#515E55] mb-1.5"
                    >
                      Delivery State / Corridor
                    </label>
                    <select
                      id="est-state"
                      value={estStateIdx}
                      onChange={(e) => setEstStateIdx(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F4] border border-[#D4CFC2] text-xs sm:text-sm font-medium text-[#122B22]"
                    >
                      {PAN_INDIA_STATES.map((st, idx) => (
                        <option key={st.state} value={idx}>
                          {st.state}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#122B22] text-white p-6 sm:p-7 rounded-xl space-y-4">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#DFC07A]">
                  <span>Logistics Recommendation</span>
                  <Truck className="w-4 h-4" />
                </div>

                <div>
                  <div className="text-xs text-stone-300">Recommended Dispatch Vehicle</div>
                  <div className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#FAF8F4] mt-1">
                    {truckEstimate.vehicle}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-white/8 border border-white/10">
                    <div className="text-stone-300">17ft Eicher Fill</div>
                    <div className="text-base font-bold text-[#DFC07A] mt-0.5">
                      {truckEstimate.load17Pct}%
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-white/8 border border-white/10">
                    <div className="text-stone-300">Highway Transit</div>
                    <div className="text-base font-bold text-[#DFC07A] mt-0.5">
                      {activeStateObj.transitDays}
                    </div>
                  </div>
                </div>

                <div className="text-xs text-stone-200 space-y-1.5 pt-1">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#DFC07A] shrink-0" />
                    <span>
                      {activeGradeObj.craneNeeded
                        ? 'Site hydra/crane unloading recommended for heavy root-balls'
                        : 'Standard manual crew unloading with multi-tier wooden racks'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#DFC07A] shrink-0" />
                    <span>Includes GST invoice, bilty &amp; interstate e-way bill</span>
                  </div>
                </div>

                <div className="pt-2 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenQuoteModal(estimatorSummaryText)}
                    className="btn-hero-primary w-full justify-center text-xs"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Get Exact Farm-Gate Quote for This Load</span>
                  </button>
                  <a
                    href={`https://wa.me/919866594908?text=${encodeURIComponent(
                      `Hello Gopala Krishna Nursery, please share farm-gate wholesale rates for: ${estimatorSummaryText}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp w-full justify-center text-xs"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>Send Estimate on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Container Grade Reference Cards */}
      <section className="py-14 bg-white border-b border-[#E3DFD4]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#4F8A2C]">
              POLYBAG &amp; SPECIMEN WEIGHTS
            </span>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#122B22] mt-1">
              How Container Size Determines Landed Wholesale Cost
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CONTAINER_BAG_SPECS.map((spec) => (
              <div
                key={spec.grade}
                className="p-6 rounded-2xl bg-[#FAF8F4] border border-[#E3DFD4] flex flex-col justify-between space-y-3"
              >
                <div>
                  <PackageCheck className="w-6 h-6 text-[#122B22] mb-2" />
                  <h3 className="font-serif-editorial text-lg font-bold text-[#122B22]">
                    {spec.grade}
                  </h3>
                  <div className="text-xs font-semibold text-[#D95D24] mt-0.5">
                    {spec.weightRange}
                  </div>
                  <p className="text-xs text-[#515E55] mt-2 leading-relaxed">{spec.typicalPlants}</p>
                </div>
                <div className="pt-3 border-t border-[#E3DFD4] text-xs space-y-1 text-[#1C241E]">
                  <div>
                    <strong>17ft Truck:</strong> {spec.truck17ftCapacity}
                  </div>
                  <div>
                    <strong>32ft Truck:</strong> {spec.truck32ftCapacity}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clean FAQs */}
      <section className="py-14 bg-[#FAF8F4]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#122B22] text-center mb-8">
            Wholesale Pricing &amp; Ordering FAQs
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.question} className="p-6 bg-white rounded-xl border border-[#E3DFD4]">
                <h3 className="font-serif-editorial text-base font-bold text-[#122B22]">
                  {faq.question}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#515E55] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center flex flex-wrap justify-center gap-3">
            <Link href="/wholesale-plant-nursery-india/" className="btn-secondary text-xs">
              Explore Wholesale Procurement Guide
            </Link>
            <a href={`tel:${NURSERY_CONTACT.primaryPhone}`} className="btn-primary text-xs">
              Call Kadiyam Desk ({NURSERY_CONTACT.primaryPhoneDisplay})
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
