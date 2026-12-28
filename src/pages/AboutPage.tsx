import React from 'react';
import { SeoHead } from '../components/common/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { NURSERY_CONTACT, NURSERY_TEAM } from '../data/nurseryData';
import { SafeImage, PictureImg } from '../components/common/SafeImage';
import { SITE_URL, toAbsoluteUrl } from '../seo/seoConfig';
import { 
  Award, 
  ShieldCheck, 
  Truck, 
  Sprout, 
  Phone, 
  MessageCircle, 
  CheckCircle2, 
  Trees, 
  Building2, 
  Users,
  Compass,
  ArrowRight
} from 'lucide-react';
import { Link } from '../context/RouterContext';

export const AboutPage: React.FC<{ onOpenQuoteModal: () => void }> = ({ onOpenQuoteModal }) => {
  const teamSchemas = NURSERY_TEAM.map((member) => ({
    '@type': 'Person',
    name: member.name,
    jobTitle: member.role,
    description: member.bio,
    image: toAbsoluteUrl(member.image),
    worksFor: { '@id': `${SITE_URL}/#organization` },
  }));

  return (
    <div className="bg-[#FAF8F5]">
      <SeoHead
        title="About Gopala Krishna Nursery | Kadiyam Plant & Garden Nursery"
        description="Meet the leadership and master horticulturists behind Gopala Krishna Nursery (Kadiyam Plants Nursery). Over 25 years growing 500+ garden, fruit, palm & landscape plants supplied to Vizag, Srikakulam & pan-India."
        keywords="Gopala Krishna Nursery, Kadiyam Plants Nursery, About Gopala Krishna Nursery, Kadiyam Horticulture Team, Plant Nursery Kadiyam Andhra Pradesh"
        canonicalPath="/about/"
        pageType="AboutPage"
        ogImage="/team/aboutimg1.jpeg"
        ogImageAlt="Gopala Krishna Nursery cultivation fields in Kadiyam, Andhra Pradesh"
        breadcrumbs={[{ label: 'About Us & Our Team' }]}
        jsonLd={teamSchemas}
      />

      <Breadcrumbs items={[{ label: 'About Us & Our Team' }]} />

      {/* Hero Header */}
      <section className="py-14 lg:py-20 bg-[#06140F] text-white text-center relative overflow-hidden">
        {/* Subtle decorative radial gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1C4938]/40 via-transparent to-transparent pointer-events-none" />
        
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#D5E6A2] text-xs font-semibold uppercase tracking-wider mb-4 border border-white/15 backdrop-blur-sm">
            <Award className="w-3.5 h-3.5 text-[#D5E6A2]" />
            <span>ESTABLISHED NURSERY STEWARDSHIP · KADIYAM, ANDHRA PRADESH</span>
          </div>
          <h1 className="font-serif-editorial text-3xl sm:text-5xl lg:text-6xl font-bold text-[#F7F5EE] leading-tight text-balance">
            Rooted in Kadiyam. Growing Across India.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-stone-200 font-light leading-relaxed max-w-3xl mx-auto text-balance">
            The story and team behind Gopala Krishna Nursery (operating commercially as Kadiyam Plants Nursery) — a heritage of Godavari delta cultivation, plant diversity, and dedicated pan-India wholesale supply.
          </p>
        </div>
      </section>

      {/* Narrative Section with Real Nursery Photo */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#E1E5DC] shadow-lg aspect-[16/10] relative group bg-[#0A1F18]">
              <PictureImg
                src="/team/aboutimg1.jpeg"
                alt="Gopala Krishna Nursery farm fields in Kadiyam"
                width={1600}
                height={720}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
              <div className="absolute bottom-3 left-3 bg-[#0D271D]/85 backdrop-blur-md text-[#D5E6A2] text-xs px-3 py-1 rounded-full border border-[#D5E6A2]/20 font-medium">
                Kadiyam Nursery Production Acres
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4 text-sm sm:text-base text-[#60685F] leading-relaxed">
              <div className="text-xs font-bold uppercase tracking-widest text-[#1E4E3B] flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                <span>HERITAGE & LOCATION</span>
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-4xl font-bold text-[#081B15]">
                Plants Grown with Experience, Supplied with Confidence
              </h2>
              <p>
                Located at 257/7, Veeravaram Road, in the renowned nursery village of Kadiyam (East Godavari, Andhra Pradesh), Gopala Krishna Nursery has spent decades propagating, nurturing, and supplying superior quality horticulture stock to homes, commercial landscapes, resorts, and farms across India.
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

      {/* 🌸 OUR TEAM SECTION — Leadership & Stewards */}
      <section className="py-16 lg:py-24 bg-[#0A1F18] text-[#F4F1E7] relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#1C4938]/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#617D45]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1C4938]/60 text-[#D5E6A2] text-xs font-semibold uppercase tracking-wider mb-3 border border-[#D5E6A2]/25 backdrop-blur-md">
              <Users className="w-3.5 h-3.5 text-[#D5E6A2]" />
              <span>🌸 OUR TEAM & LEADERSHIP</span>
            </div>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Meet Our Nursery Stewards
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#AAB8A9] leading-relaxed">
              Decades of combined horticultural expertise, direct farm management in Kadiyam, and personal oversight of every commercial bulk dispatch across India.
            </p>
          </div>

          {/* 3 Team Member Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {NURSERY_TEAM.map((member) => (
              <div 
                key={member.id}
                className="bg-[#102F25]/90 rounded-2xl border border-white/15 overflow-hidden shadow-xl hover:border-[#D5E6A2]/50 transition-all duration-300 flex flex-col group hover:-translate-y-1"
              >
                {/* Photo Portrait Container */}
                <div className="relative aspect-[3/4] bg-[#06140F] overflow-hidden">
                  <PictureImg
                    src={member.image}
                    alt={`${member.name} — ${member.role} at Gopala Krishna Nursery Kadiyam`}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102F25] via-transparent to-transparent opacity-80" />
                  
                  {/* Experience Badge */}
                  {member.experience && (
                    <div className="absolute top-3.5 left-3.5 bg-[#0D241B]/90 backdrop-blur-md text-[#D5E6A2] text-[11px] font-semibold px-3 py-1 rounded-full border border-[#D5E6A2]/30 shadow-sm">
                      {member.experience}
                    </div>
                  )}

                  {/* Name Overlay on Bottom of Image */}
                  <div className="absolute bottom-3 left-4 right-4">
                    <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold text-white tracking-wide">
                      {member.name}
                    </h3>
                    <div className="text-xs font-medium text-[#D5E6A2] mt-0.5">
                      {member.role}
                    </div>
                  </div>
                </div>

                {/* Card Details */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#AAB8A9] bg-black/25 px-2.5 py-1 rounded-md border border-white/10">
                      {member.specialization}
                    </div>
                    <p className="text-xs sm:text-[13px] text-stone-300 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>

                  {/* Direct Contact / Enquiry Link */}
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                    <span className="text-[11px] text-[#AAB8A9]">Kadiyam Desk Direct</span>
                    <a
                      href={NURSERY_CONTACT.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#D5E6A2] hover:underline inline-flex items-center gap-1 group-hover:text-white transition-colors"
                      aria-label={`Enquire with ${member.name} on WhatsApp`}
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                      <span>Connect</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Contact Ribbon */}
          <div className="mt-12 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <div className="text-sm font-bold text-white">
                Speaking with our Nursery Directors about a Bulk Project?
              </div>
              <p className="text-xs text-[#AAB8A9] mt-0.5">
                Reach Gopala Krishna Nursery directly via WhatsApp or call our Kadiyam farm desk.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={NURSERY_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-full bg-[#1B5E20] hover:bg-[#2E7D32] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors border border-[#4CAF50]/30 shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Nursery Desk</span>
              </a>
              <button
                type="button"
                onClick={onOpenQuoteModal}
                className="px-4 py-2.5 rounded-full bg-[#D5E6A2] hover:bg-[#c2d787] text-[#102F25] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Request Bulk Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure & Delta Cultivation (From Official Details) */}
      <section className="py-16 bg-[#F7F5EE] border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#1E4E3B] mb-2 flex items-center gap-1.5">
                <Building2 className="w-4 h-4" />
                <span>NURSERY INFRASTRUCTURE & FACILITIES</span>
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-4xl font-bold text-[#081B15] leading-tight">
                Modern Growing Facilities & Delta Soil Care
              </h2>
              <p className="mt-4 text-sm text-[#60685F] leading-relaxed">
                Equipped with extensive polyhouse propagation tunnels, shade net growing bays, and mother-tree germplasm blocks, our infrastructure supports high-volume plant production with rigorous quality oversight.
              </p>
              
              <div className="mt-6 space-y-3.5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1E4E3B] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-bold text-[#081B15]">In-House Cultivation & Mother Blocks: </span>
                    <span className="text-xs text-[#60685F]">All commercial varieties are propagated from verified parent stock to guarantee genetic trueness.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1E4E3B] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-bold text-[#081B15]">Specialized Root-Ball Packaging: </span>
                    <span className="text-xs text-[#60685F]">Burlap wrapping with moisture-retention polymers prevents dehydration during multi-day highway transit.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1E4E3B] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-bold text-[#081B15]">National Highway NH-16 Proximity: </span>
                    <span className="text-xs text-[#60685F]">Located just 3 km from the Chennai-Kolkata corridor for seamless dedicated truck dispatches across all Indian states.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-[#E1E5DC] shadow-sm space-y-6">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#B86B45] mb-1">
                  🌱 OUR VISION
                </div>
                <h3 className="font-serif-editorial text-lg font-bold text-[#081B15]">
                  Sustainable Greenery Across India
                </h3>
                <p className="mt-1.5 text-xs text-[#60685F] leading-relaxed">
                  To be the most trusted and innovative wholesale plant nursery and landscape partner in East Godavari and nationwide, promoting ecological balance and thriving green environments.
                </p>
              </div>

              <div className="border-t border-[#E1E5DC] pt-5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#1E4E3B] mb-1">
                  🌸 OUR MISSION
                </div>
                <h3 className="font-serif-editorial text-lg font-bold text-[#081B15]">
                  Botanical Quality, Service & Integrity
                </h3>
                <ul className="mt-2 text-xs text-[#60685F] space-y-2 list-disc list-inside">
                  <li>Supply healthy, vigorous fruit, flowering, avenue, and ornamental plants.</li>
                  <li>Promote green living across homes, civic spaces, institutions, and townships.</li>
                  <li>Ensure excellence in root vigor, safe packaging, and on-time interstate logistics.</li>
                  <li>Operate with integrity, agricultural stewardship, and transparent commercial pricing.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-white border-b border-[#E1E5DC]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#081B15]">
              Our Nursery Principles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 bg-[#FAF8F5] rounded-xl border border-[#E1E5DC] space-y-3">
              <Sprout className="w-8 h-8 text-[#1E4E3B]" />
              <h3 className="font-serif-editorial text-lg font-bold text-[#081B15]">Root Health Over Cosmetic Height</h3>
              <p className="text-xs text-[#60685F] leading-relaxed">
                We cultivate plants in deep field containers and fertile alluvial mixes that promote fibrous feeder roots, ensuring rapid site establishment rather than fragile top growth.
              </p>
            </div>

            <div className="p-7 bg-[#FAF8F5] rounded-xl border border-[#E1E5DC] space-y-3">
              <ShieldCheck className="w-8 h-8 text-[#1E4E3B]" />
              <h3 className="font-serif-editorial text-lg font-bold text-[#081B15]">Authentic Botanical Strains</h3>
              <p className="text-xs text-[#60685F] leading-relaxed">
                We propagate directly from certified mother blocks to ensure true-to-type fruit yields, exact flower colors, and predictable tree growth habits.
              </p>
            </div>

            <div className="p-7 bg-[#FAF8F5] rounded-xl border border-[#E1E5DC] space-y-3">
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
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link href="/contact/" className="btn-primary bg-[#B86B45] hover:bg-[#9E5734] border border-[#d6855b]/40 text-white text-xs py-2.5 px-6">
              Get Location & Driving Directions
            </Link>
            <button
              onClick={onOpenQuoteModal}
              className="btn-secondary border-white/40 text-white hover:bg-white/10 text-xs py-2.5 px-5 cursor-pointer"
            >
              Request Bulk Quote
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
