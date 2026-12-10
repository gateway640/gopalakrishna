import React, { useMemo, useState } from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SafeImage } from '../components/common/SafeImage';
import { Link } from '../context/RouterContext';
import { CITY_LOCATIONS, NURSERY_CONTACT, PLANT_SPECIES } from '../data/nurseryData';
import { toCanonicalUrl } from '../seo/seoConfig';
import {
  Calculator,
  Sprout,
  Sun,
  Home,
  ShoppingBag,
  MessageCircle,
  ArrowRight,
  Phone,
} from 'lucide-react';

interface GardenPlantsHubPageProps {
  onOpenQuoteModal: (topic?: string) => void;
}

const SPACING_MODES = [
  {
    id: 'orchard',
    label: 'Fruit Orchard / Estate Spacing (Per Acre or Sq.Ft)',
    unitLabel: 'Area in Acres',
    defaultValue: 2,
    presets: [
      { label: 'Mango Traditional (30×30 ft)', spacingArea: 900, note: '48 grafts per acre' },
      { label: 'Coconut Hybrid (24×24 ft)', spacingArea: 576, note: '75 saplings per acre' },
      { label: 'Mango Medium Density (20×20 ft)', spacingArea: 400, note: '108 grafts per acre' },
      { label: 'Taiwan Guava High-Density (10×10 ft)', spacingArea: 100, note: '435 plants per acre' },
      { label: 'CPCB Factory Greenbelt (10×10 ft)', spacingArea: 100, note: '435 saplings per acre' },
    ],
  },
  {
    id: 'hedge',
    label: 'Boundary Hedge, Bamboo & Compound Screens (Running Feet)',
    unitLabel: 'Compound / Wall Length in Feet',
    defaultValue: 150,
    presets: [
      { label: 'Dense Clipped Hedge — Ficus / Eugenia (1.5 ft center)', spacingArea: 1.5, note: '~67 plants / 100 ft' },
      { label: 'Bougainvillea / Hibiscus Border (2 ft center)', spacingArea: 2, note: '50 plants / 100 ft' },
      { label: 'Golden Bamboo / Areca Screen (3 ft center)', spacingArea: 3, note: '34 clumps / 100 ft' },
      { label: 'Avenue Trees Along Drive (15 ft center)', spacingArea: 15, note: '7 trees / 100 ft' },
    ],
  },
];

export const GardenPlantsHubPage: React.FC<GardenPlantsHubPageProps> = ({
  onOpenQuoteModal,
}) => {
  const [modeId, setModeId] = useState<'orchard' | 'hedge'>('orchard');
  const [amount, setAmount] = useState<number>(2);
  const [presetIndex, setPresetIndex] = useState<number>(0);

  const activeMode = SPACING_MODES.find((m) => m.id === modeId) || SPACING_MODES[0];
  const activePreset = activeMode.presets[presetIndex] || activeMode.presets[0];

  const calculatedQty = useMemo(() => {
    const safeAmount = Math.max(0, amount);
    if (modeId === 'orchard') {
      const sqFt = safeAmount * 43560;
      return Math.ceil(sqFt / activePreset.spacingArea);
    }
    return Math.ceil(safeAmount / activePreset.spacingArea);
  }, [modeId, amount, activePreset]);

  const bufferQty = Math.ceil(calculatedQty * 1.05);

  const homeGardenSpecimens = PLANT_SPECIES.filter((s) =>
    [
      'banganapalli-mango',
      'deccan-hybrid-coconut',
      'taiwan-pink-guava',
      'kagzi-lemon',
      'areca-palm',
      'bougainvillea-hybrids',
      'hibiscus-hybrids',
      'mogra-jasmine',
      'fiddle-leaf-fig',
      'snake-zz-air-purifiers',
      'golden-bamboo',
      'ficus-panda-topiary',
    ].includes(s.slug)
  );

  const priorityCities = CITY_LOCATIONS.filter((c) =>
    ['visakhapatnam', 'srikakulam', 'vizianagaram', 'kakinada', 'rajahmundry', 'hyderabad'].includes(
      c.slug
    )
  );

  const gardenFaqs = [
    {
      question: 'Can homeowners in Visakhapatnam, Srikakulam, and Kakinada buy garden plants direct from Kadiyam?',
      answer:
        'Yes! Families building home gardens, rooftop fruit terraces, puja flower corners, and villa lawns can order healthy nursery stock directly on WhatsApp (+91 70136 81229 for Vizag/Srikakulam or +91 98665 94908) or visit our Kadiyam farm.',
    },
    {
      question: 'Which fruit and flower plants perform best in beginner home gardens?',
      answer:
        'Grafted Taiwan Pink Guava, Kagzi Seedless Lemon, Amrapali Dwarf Mango, Red Puja Hibiscus, Gundu Malle Jasmine, and Bougainvillea thrive with minimal upkeep in sunny balconies or courtyards.',
    },
    {
      question: 'How does the Plant Quantity & Spacing Estimator help before requesting a quote?',
      answer:
        'Knowing whether your plot takes 50 plants or 450 saplings lets our Kadiyam desk quote the exact container bag sizes, transport type (consolidated van vs full truckload), and pit preparation schedule upfront.',
    },
  ];

  const schema = {
    '@type': 'WebApplication',
    name: 'Garden & Landscape Plant Spacing Estimator — Sri Gopala Krishna Nursery',
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'All',
    url: toCanonicalUrl('/garden-plants/'),
    description:
      'Interactive Kadiyam nursery tool helping home gardeners, orchard farmers, and landscape contractors estimate tree, fruit graft, and hedge plant counts by acreage or running feet.',
  };

  return (
    <div className="bg-[#FAF8F4]">
      <SeoHead
        title="Garden Plants, Home Nursery Guide & Spacing Calculator | Sri Gopala Krishna Nursery"
        description="Explore the best home garden plants, indoor air-purifiers, balcony flowers & terrace fruit grafts from Kadiyam Plants Nursery—plus our free interactive Plant Quantity & Orchard Spacing Calculator."
        keywords="garden plants, home garden nursery, plant nursery near me, terrace garden plants vizag, flower plants srikakulam, garden nursery kadiyam, plant quantity calculator per acre"
        canonicalPath="/garden-plants/"
        pageType="CollectionPage"
        breadcrumbs={[{ label: 'Garden Plants & Calculator' }]}
        faqs={gardenFaqs}
        jsonLd={schema}
      />

      <Breadcrumbs items={[{ label: 'Garden Plants & Calculator' }]} />

      {/* Hero Section */}
      <section className="py-14 lg:py-20 bg-[#122B22] text-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#DFC07A] text-xs font-semibold uppercase tracking-wider mb-4 border border-white/10">
            <Home className="w-3.5 h-3.5" />
            <span>HOME GARDENS, VILLAS &amp; LANDSCAPE PLANNING</span>
          </div>
          <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-[#FAF8F4] leading-tight text-balance">
            Garden Plants, Terrace Fruits &amp; Interactive Spacing Calculator
          </h1>
          <p className="mt-4 text-base sm:text-lg text-stone-200 font-light leading-relaxed text-balance">
            From daily puja jasmine and rooftop mango pots to gated community boundary hedges—browse hardy Kadiyam nursery varieties and calculate exact stem counts for your home plot or acreage.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href="#plant-calculator" className="btn-hero-primary text-xs">
              <Calculator className="w-4 h-4" />
              <span>Use Plant Quantity Estimator</span>
            </a>
            <a
              href={NURSERY_CONTACT.visakhapatnamWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hero-secondary text-xs"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Home Garden Desk</span>
            </a>
          </div>
        </div>
      </section>

      {/* Interactive Spacing & BOQ Calculator */}
      <section id="plant-calculator" className="py-14 bg-white border-b border-[#E3DFD4]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FAF8F4] rounded-2xl border border-[#E3DFD4] p-6 sm:p-10 shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E4E3B]">
                  <Calculator className="w-4 h-4 text-[#B86B45]" />
                  <span>FREE HORTICULTURAL QUANTITY ESTIMATOR</span>
                </div>
                <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#122B22]">
                  Calculate Plants Needed for Your Garden, Hedge or Orchard
                </h2>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setModeId('orchard');
                      setAmount(2);
                      setPresetIndex(0);
                    }}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      modeId === 'orchard'
                        ? 'bg-[#122B22] text-white'
                        : 'bg-white border border-[#E3DFD4] text-[#122B22]'
                    }`}
                  >
                    By Land Area (Acres)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setModeId('hedge');
                      setAmount(150);
                      setPresetIndex(0);
                    }}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      modeId === 'hedge'
                        ? 'bg-[#122B22] text-white'
                        : 'bg-white border border-[#E3DFD4] text-[#122B22]'
                    }`}
                  >
                    By Compound Wall / Drive Length (Feet)
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="calc-measurement"
                      className="block text-xs font-bold uppercase tracking-wider text-[#515E55] mb-1.5"
                    >
                      {activeMode.unitLabel}
                    </label>
                    <input
                      id="calc-measurement"
                      type="number"
                      min={modeId === 'orchard' ? 0.1 : 5}
                      step={modeId === 'orchard' ? 0.5 : 10}
                      value={amount}
                      onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                      className="w-full px-4 py-2.5 rounded-lg bg-white border border-[#D4CFC2] text-sm font-semibold text-[#122B22]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="calc-spacing"
                      className="block text-xs font-bold uppercase tracking-wider text-[#515E55] mb-1.5"
                    >
                      Crop / Landscape Spacing Type
                    </label>
                    <select
                      id="calc-spacing"
                      value={presetIndex}
                      onChange={(e) => setPresetIndex(Number(e.target.value))}
                      className="w-full px-4 py-2.5 rounded-lg bg-white border border-[#D4CFC2] text-xs sm:text-sm font-medium text-[#122B22]"
                    >
                      {activeMode.presets.map((p, i) => (
                        <option key={p.label} value={i}>
                          {p.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#122B22] text-white p-6 sm:p-7 rounded-xl space-y-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#DFC07A]">
                  Estimated Nursery Requirement
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="font-serif-editorial text-4xl sm:text-5xl font-bold text-[#FAF8F4]">
                    {calculatedQty.toLocaleString('en-IN')}
                  </span>
                  <span className="text-sm text-stone-300">Primary Plants</span>
                </div>
                <div className="p-3.5 rounded-lg bg-white/8 border border-white/10 text-xs text-stone-200 space-y-1">
                  <div>
                    <strong>Recommended With 5% Mortality Reserve:</strong>{' '}
                    <span className="text-[#DFC07A] font-bold">
                      {bufferQty.toLocaleString('en-IN')} plants
                    </span>
                  </div>
                  <div className="text-stone-300">Standard rate: {activePreset.note}</div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuoteModal(
                      `BOQ Estimate: ${bufferQty} plants (${activePreset.label} for ${amount} ${
                        modeId === 'orchard' ? 'Acres' : 'Running Ft'
                      })`
                    )
                  }
                  className="btn-hero-primary w-full justify-center text-xs"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Send This Requirement For Live Quote</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Home Garden & Outdoor Plant Directory */}
      <section className="py-14 bg-[#FAF8F4] border-b border-[#E3DFD4]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E4E3B] inline-flex items-center gap-1.5">
                <Sprout className="w-4 h-4" />
                <span>CURATED HOME GARDEN &amp; BALCONY SPECIMENS</span>
              </span>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#122B22] mt-1">
                Top Garden Plants Cultivated in Kadiyam
              </h2>
            </div>
            <Link
              href="/plant-catalogue/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D95D24] hover:underline"
            >
              <span>Search All 14 Plant Categories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {homeGardenSpecimens.map((sp) => (
              <Link
                key={sp.slug}
                href={`/plants/${sp.slug}/`}
                className="bg-white rounded-2xl border border-[#E3DFD4] overflow-hidden hover:border-[#122B22] transition-colors flex flex-col justify-between group"
              >
                <div>
                  <div className="aspect-[16/10] bg-[#F2EEE4] overflow-hidden">
                    <SafeImage
                      src={sp.image}
                      alt={`${sp.name} (${sp.botanicalName}) garden nursery plant`}
                      aspectRatio="aspect-[16/10]"
                      categoryTag={sp.categoryLabel}
                    />
                  </div>
                  <div className="p-5">
                    <div className="text-[10.5px] font-semibold text-[#1E4E3B] uppercase tracking-wider">
                      {sp.sunlight}
                    </div>
                    <h3 className="font-serif-editorial text-lg font-bold text-[#122B22] group-hover:text-[#D95D24] mt-1">
                      {sp.name}
                    </h3>
                    <p className="text-xs text-[#60685F] mt-1.5 line-clamp-2">{sp.summary}</p>
                  </div>
                </div>
                <div className="px-5 pb-4 pt-2 border-t border-[#E3DFD4]/60 text-xs font-semibold text-[#B86B45] flex items-center justify-between">
                  <span>View Care, Spacing &amp; Bag Sizes</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Coastal AP Regional Dispatch Strip + FAQs */}
      <section className="py-14 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#F2EEE4] border border-[#E3DFD4] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#1E4E3B] inline-flex items-center gap-1.5">
                <Sun className="w-4 h-4 text-[#B86B45]" />
                <span>FAST EXPRESS DISPATCH FOR HOME GARDENERS &amp; CONTRACTORS</span>
              </div>
              <h2 className="font-serif-editorial text-2xl font-bold text-[#122B22] mt-1">
                Visakhapatnam (Vizag), Srikakulam, Vizianagaram &amp; Andhra Garden Supply
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {priorityCities.map((c) => (
                  <Link
                    key={c.slug}
                    href={c.path}
                    className="px-3 py-1.5 rounded-lg bg-white border border-[#E3DFD4] text-xs font-medium text-[#122B22] hover:border-[#122B22]"
                  >
                    Nursery in {c.city} →
                  </Link>
                ))}
              </div>
            </div>

            <a
              href={`tel:${NURSERY_CONTACT.visakhapatnamRawPhone}`}
              className="btn-primary py-3 px-5 text-xs shrink-0"
            >
              <Phone className="w-4 h-4" />
              <span>Vizag Desk: {NURSERY_CONTACT.visakhapatnamPhone}</span>
            </a>
          </div>

          <div className="max-w-3xl">
            <h2 className="font-serif-editorial text-2xl font-bold text-[#122B22] mb-5">
              Home Garden &amp; Nursery Ordering FAQs
            </h2>
            <div className="space-y-4">
              {gardenFaqs.map((faq, idx) => (
                <div key={idx} className="p-5 bg-[#FAF8F4] rounded-xl border border-[#E3DFD4]">
                  <h3 className="font-serif-editorial text-base font-bold text-[#122B22]">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#515E55] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
