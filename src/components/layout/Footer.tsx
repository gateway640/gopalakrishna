import React from 'react';
import { Logo } from '../common/Logo';
import { SOCIAL_PROFILES } from '../common/SocialIcons';
import { NURSERY_CONTACT } from '../../data/nurseryData';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ArrowUp,
  ArrowUpRight,
  Clock,
  Sprout,
  Calendar,
  UserCheck,
  Truck,
  ShieldCheck,
  ExternalLink,
} from 'lucide-react';
import { Link } from '../../context/RouterContext';

interface FooterProps {
  onOpenQuoteModal?: (topic?: string) => void;
}

const QUICK_LINKS = [
  { label: 'About Us', href: '/about/' },
  { label: 'Services Overview', href: '/services/' },
  { label: 'Landscape Solutions', href: '/services/landscaping-solutions/' },
  { label: 'Wholesale Plant Supply', href: '/services/wholesale-plant-supply/' },
  { label: 'Vertical Bio-Walls', href: '/services/vertical-gardening/' },
  { label: 'Orchard & Care Advisory', href: '/services/plant-supply-maintenance/' },
  { label: 'Wholesale Nursery India', href: '/wholesale-plant-nursery-india/' },
  { label: 'Wholesale Price & Sizes', href: '/wholesale-price-list/' },
  { label: 'Plants Catalogue', href: '/plant-catalogue/' },
  { label: 'Plant Categories', href: '/plant-categories/' },
  { label: 'Horticulture Blog', href: '/blog/' },
  { label: 'Contact Us', href: '/contact/' },
];

const INDUSTRY_LINKS = [
  { label: 'Resorts & Hotels', href: '/plant-supply-for-resorts/' },
  { label: 'Real Estate & Builders', href: '/plant-supply-for-builders/' },
  { label: 'Landscape Contractors', href: '/bulk-plants-for-landscaping-projects/' },
  { label: 'Commercial Campuses', href: '/plant-supply-for-commercial-projects/' },
  { label: 'Govt & NHAI Projects', href: '/highway-smart-city-plantation-plants/' },
  { label: 'Universities & Hospitals', href: '/institutions-hospitals-greenbelt-plants/' },
  { label: 'Plant Resellers & Nurseries', href: '/plant-supply-for-nurseries/' },
  { label: 'Home & Terrace Gardens', href: '/home-terrace-garden-plants/' },
];

const REGIONAL_NODE_LINKS = [
  { label: 'Kadiyam HQ Hub', href: '/kadiyam-wholesale-plants/' },
  { label: 'Visakhapatnam (Vizag)', href: '/wholesale-plants-india/andhra-pradesh/visakhapatnam/' },
  { label: 'Srikakulam Coast', href: '/wholesale-plants-india/andhra-pradesh/srikakulam/' },
  { label: 'Hyderabad Hub', href: '/wholesale-plants-india/telangana/hyderabad/' },
  { label: 'Bengaluru Hub', href: '/wholesale-plants-india/karnataka/bengaluru/' },
  { label: 'Chennai Hub', href: '/wholesale-plants-india/tamil-nadu/chennai/' },
  { label: 'Mumbai Hub', href: '/wholesale-plants-india/maharashtra/mumbai/' },
  { label: 'Pune Logistics', href: '/wholesale-plants-india/maharashtra/pune/' },
  { label: 'Delhi NCR Supply', href: '/wholesale-plants-india/delhi-ncr/new-delhi/' },
  { label: 'Bhubaneswar Corridor', href: '/wholesale-plants-india/odisha/bhubaneswar/' },
  { label: 'Kadiyam Plant Guide', href: '/kadiyam-nursery-plants/' },
  { label: 'All 18 States & 53 Cities', href: '/locations/' },
];

const TOP_RESOURCE_LINKS = [
  { label: 'Buy Bulk Plants Online', href: '/buy-bulk-plants-online-india/' },
  { label: 'Commercial Bulk Supply', href: '/wholesale-plants-india/' },
  { label: 'Reseller Nursery Supplier', href: '/wholesale-plant-supplier-india/' },
  { label: 'Gopala Krishna Entity', href: '/gopala-krishna-nursery/' },
  { label: 'Nursery Near Me India', href: '/plant-nursery-near-me-india/' },
  { label: 'Indoor & Outdoor Guide', href: '/indoor-outdoor-plants/' },
  { label: 'Garden Spacing Calculator', href: '/garden-plants/' },
  { label: 'Wholesale Avenue Trees', href: '/wholesale-avenue-trees/' },
  { label: 'Wholesale Fruit Grafts', href: '/wholesale-fruit-plants/' },
  { label: 'Wholesale Flowering Shrubs', href: '/wholesale-flowering-plants/' },
  { label: 'Wholesale Palms & Cycads', href: '/wholesale-palm-plants/' },
  { label: 'Wholesale Bamboo', href: '/wholesale-bamboo-plants/' },
];

const MAJOR_CITY_HUBS = [
  { label: 'Mumbai Hub', href: '/wholesale-plants-india/maharashtra/mumbai/' },
  { label: 'Bengaluru Hub', href: '/wholesale-plants-india/karnataka/bengaluru/' },
  { label: 'Delhi NCR Supply', href: '/wholesale-plants-india/delhi-ncr/new-delhi/' },
  { label: 'Hyderabad Hub', href: '/wholesale-plants-india/telangana/hyderabad/' },
  { label: 'Kolkata Node', href: '/wholesale-plants-india/west-bengal/kolkata/' },
  { label: 'Pune Logistics', href: '/wholesale-plants-india/maharashtra/pune/' },
  { label: 'Ahmedabad', href: '/wholesale-plants-india/gujarat/ahmedabad/' },
  { label: 'Surat', href: '/wholesale-plants-india/gujarat/surat/' },
  { label: 'Jaipur', href: '/wholesale-plants-india/rajasthan/jaipur/' },
  { label: 'Bhopal', href: '/wholesale-plants-india/madhya-pradesh/bhopal/' },
  { label: 'Indore', href: '/wholesale-plants-india/madhya-pradesh/indore/' },
  { label: 'Kanpur', href: '/wholesale-plants-india/uttar-pradesh/kanpur/' },
  { label: 'Lucknow', href: '/wholesale-plants-india/uttar-pradesh/lucknow/' },
  { label: 'Nagpur', href: '/wholesale-plants-india/maharashtra/nagpur/' },
  { label: 'Patna', href: '/wholesale-plants-india/bihar/patna/' },
  { label: 'Vadodara', href: '/wholesale-plants-india/gujarat/vadodara/' },
  { label: 'Chandigarh Hub', href: '/wholesale-plants-india/punjab-haryana/chandigarh/' },
  { label: 'Bhubaneswar', href: '/wholesale-plants-india/odisha/bhubaneswar/' },
];

const AP_CITY_HUBS = [
  { label: 'Kadiyam (HQ)', href: '/kadiyam-wholesale-plants/' },
  { label: 'Visakhapatnam', href: '/wholesale-plants-india/andhra-pradesh/visakhapatnam/' },
  { label: 'Vijayawada', href: '/wholesale-plants-india/andhra-pradesh/vijayawada/' },
  { label: 'Guntur', href: '/wholesale-plants-india/andhra-pradesh/guntur/' },
  { label: 'Nellore', href: '/wholesale-plants-india/andhra-pradesh/nellore/' },
  { label: 'Ongole', href: '/wholesale-plants-india/andhra-pradesh/ongole/' },
  { label: 'Tirupati', href: '/wholesale-plants-india/andhra-pradesh/tirupati/' },
  { label: 'Anantapur', href: '/wholesale-plants-india/andhra-pradesh/anantapur/' },
  { label: 'Kadapa', href: '/wholesale-plants-india/andhra-pradesh/kadapa/' },
  { label: 'Kurnool', href: '/wholesale-plants-india/andhra-pradesh/kurnool/' },
  { label: 'Srikakulam', href: '/wholesale-plants-india/andhra-pradesh/srikakulam/' },
  { label: 'Vizianagaram', href: '/wholesale-plants-india/andhra-pradesh/vizianagaram/' },
  { label: 'Kakinada Node', href: '/wholesale-plants-india/andhra-pradesh/kakinada/' },
  { label: 'Rajahmundry', href: '/wholesale-plants-india/andhra-pradesh/rajahmundry/' },
  { label: 'Eluru', href: '/wholesale-plants-india/andhra-pradesh/eluru/' },
  { label: 'Amalapuram', href: '/wholesale-plants-india/andhra-pradesh/amalapuram/' },
];

const REGIONAL_CORRIDOR_HUBS = [
  { label: 'Chennai', href: '/wholesale-plants-india/tamil-nadu/chennai/' },
  { label: 'Kochi Hub', href: '/wholesale-plants-india/kerala/kochi/' },
  { label: 'Coimbatore', href: '/wholesale-plants-india/tamil-nadu/coimbatore/' },
  { label: 'Thiruvananthapuram', href: '/wholesale-plants-india/kerala/thiruvananthapuram/' },
  { label: 'Madurai', href: '/wholesale-plants-india/tamil-nadu/madurai/' },
  { label: 'Hosur', href: '/wholesale-plants-india/tamil-nadu/hosur/' },
  { label: 'Mangalore', href: '/wholesale-plants-india/karnataka/mangalore/' },
  { label: 'Mysuru', href: '/wholesale-plants-india/karnataka/mysuru/' },
  { label: 'Hubballi', href: '/wholesale-plants-india/karnataka/hubballi/' },
  { label: 'Warangal', href: '/wholesale-plants-india/telangana/warangal/' },
  { label: 'Khammam', href: '/wholesale-plants-india/telangana/khammam/' },
  { label: 'Karimnagar', href: '/wholesale-plants-india/telangana/karimnagar/' },
  { label: 'Berhampur', href: '/wholesale-plants-india/odisha/berhampur/' },
  { label: 'Puri', href: '/wholesale-plants-india/odisha/puri/' },
  { label: 'Cuttack', href: '/wholesale-plants-india/odisha/cuttack/' },
  { label: 'Nashik Node', href: '/wholesale-plants-india/maharashtra/nashik/' },
  { label: 'Raipur', href: '/wholesale-plants-india/chhattisgarh/raipur/' },
  { label: 'Guwahati', href: '/wholesale-plants-india/assam/guwahati/' },
];

const BOTTOM_RESOURCE_LINKS = [
  { label: 'Wholesale Plant Nursery India', href: '/wholesale-plant-nursery-india/' },
  { label: 'Wholesale Price & Bag Size Guide', href: '/wholesale-price-list/' },
  { label: 'Kadiyam Wholesale Plants', href: '/kadiyam-wholesale-plants/' },
  { label: 'Buy Bulk Plants Online India', href: '/buy-bulk-plants-online-india/' },
  { label: 'Commercial Sector Wholesale', href: '/wholesale-plants-india/' },
  { label: 'Reseller Nursery Supplier', href: '/wholesale-plant-supplier-india/' },
  { label: 'Gopala Krishna Nursery Profile', href: '/gopala-krishna-nursery/' },
  { label: 'Kadiyam Nursery Plants Guide', href: '/kadiyam-nursery-plants/' },
  { label: 'Plant Nursery Near Me India', href: '/plant-nursery-near-me-india/' },
  { label: 'Indoor & Outdoor Light Guide', href: '/indoor-outdoor-plants/' },
  { label: 'Garden Plants & Spacing Tool', href: '/garden-plants/' },
  { label: 'NHAI & CPWD Avenue Tree Specs', href: '/blog/nhai-cpwd-avenue-trees-specification-wholesale-india/' },
  { label: 'Wholesale Bag Sizes & MOQ Guide', href: '/blog/kadiyam-wholesale-plant-price-guide-bag-sizes-moq/' },
  { label: 'Reseller Nursery Stock List Guide', href: '/blog/wholesale-nursery-reseller-stock-list-high-margin-plants/' },
];

const BOTTOM_CATEGORY_LINKS = [
  { label: 'Wholesale Fruit Plants', href: '/wholesale-fruit-plants/' },
  { label: 'Wholesale Flowering Plants', href: '/wholesale-flowering-plants/' },
  { label: 'Wholesale Avenue Trees', href: '/wholesale-avenue-trees/' },
  { label: 'Wholesale Ornamental Plants', href: '/wholesale-ornamental-plants/' },
  { label: 'Wholesale Palm & Cycad Plants', href: '/wholesale-palm-plants/' },
  { label: 'Wholesale Bamboo Plants', href: '/wholesale-bamboo-plants/' },
  { label: 'Wholesale Indoor Plants', href: '/wholesale-indoor-plants/' },
  { label: 'Wholesale Outdoor Plants', href: '/wholesale-outdoor-plants/' },
  { label: 'Wholesale Landscaping Plants', href: '/wholesale-landscaping-plants/' },
  { label: 'Wholesale Bonsai & Topiary', href: '/wholesale-bonsai-topiary/' },
  { label: 'Wholesale Ground Covers', href: '/wholesale-ground-covers/' },
  { label: 'Wholesale Agroforestry Plants', href: '/wholesale-agroforestry-plants/' },
  { label: 'Wholesale Medicinal Plants', href: '/wholesale-medicinal-plants/' },
  { label: 'Wholesale Cacti & Aquatic Plants', href: '/wholesale-cacti-succulents/' },
];

const BOTTOM_COMMERCIAL_LINKS = [
  { label: 'Landscape Contractors BOQ Supply', href: '/bulk-plants-for-landscaping-projects/' },
  { label: 'Hotels & Resorts Landscaping', href: '/plant-supply-for-resorts/' },
  { label: 'Real Estate & Townships Supply', href: '/plant-supply-for-builders/' },
  { label: 'Commercial & IT Park Campuses', href: '/plant-supply-for-commercial-projects/' },
  { label: 'Govt, NHAI & Civic Plantations', href: '/highway-smart-city-plantation-plants/' },
  { label: 'Universities & Hospital Campuses', href: '/institutions-hospitals-greenbelt-plants/' },
  { label: 'Retail Nursery Wholesale Lots', href: '/plant-supply-for-nurseries/' },
  { label: 'Home, Villa & Terrace Gardens', href: '/home-terrace-garden-plants/' },
  { label: '42 Botanical Species Guides', href: '/plant-catalogue/' },
  { label: 'Pan-India Truckload Transport', href: '/services/wholesale-plant-supply/' },
];

export const Footer: React.FC<FooterProps> = ({ onOpenQuoteModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${NURSERY_CONTACT.coordinates.lat},${NURSERY_CONTACT.coordinates.lng}`;

  return (
    <footer className="bg-[#0B1E17] text-stone-300 pt-16 pb-10 border-t border-[#1E4033]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Band 1A: Brand Entity + Core Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-7 pb-12 border-b border-white/10">
          {/* Column 1: Brand Entity & Grower Credentials */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/" className="inline-block">
                <Logo variant="dark" size="lg" showSubtitle={false} />
              </Link>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#153529] border border-[#DFC07A]/30 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#DFC07A]">
                Direct From Kadiyam
              </span>
            </div>

            <p className="text-sm text-stone-300 leading-relaxed max-w-sm">
              Established in 1998 by Founder Palla Subrahmanyam, Gopala Krishna Nursery (Kadiyam Plants Nursery) is a direct wholesale plant grower in Kadiyam, Andhra Pradesh, supplying bulk botanical stock across India.
            </p>

            {/* Clean Verified Credentials Strip */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-stone-300 pt-1">
              <div className="flex items-center gap-2">
                <Sprout className="w-3.5 h-3.5 text-[#DFC07A] shrink-0" />
                <span>Wholesale Nursery &amp; Grower</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-[#DFC07A] shrink-0" />
                <span>
                  <strong className="font-semibold text-[#FAF8F4]">Est:</strong> 1998 (25+ Yrs)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <UserCheck className="w-3.5 h-3.5 text-[#DFC07A] shrink-0" />
                <span>
                  <strong className="font-semibold text-[#FAF8F4]">Founder:</strong> Palla Subrahmanyam
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#DFC07A] shrink-0" />
                <span>Kadiyam, Andhra Pradesh</span>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {onOpenQuoteModal && (
                <button
                  type="button"
                  onClick={() => onOpenQuoteModal('Footer Wholesale Consultation')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FAF8F4] text-[#122B22] hover:bg-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <span>Request Bulk Quote</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}

              <Link
                href="/wholesale-price-list/"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-white/20 bg-white/5 hover:bg-white/10 text-[#FAF8F4] text-xs font-semibold transition-colors"
              >
                <span>Price &amp; Size Guide</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#DFC07A]" />
              </Link>
            </div>

            <div className="pt-2 space-y-2">
              <div className="text-[11px] uppercase tracking-[0.16em] text-stone-400">
                Follow Us
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {SOCIAL_PROFILES.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.ariaLabel}
                    title={item.name}
                    className={`w-9 h-9 rounded-lg text-white flex items-center justify-center border border-white/20 shadow-sm transition-transform duration-150 hover:-translate-y-0.5 ${item.boxClass}`}
                  >
                    <item.Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3.5 text-left">
            <h2 className="font-serif-editorial text-base font-semibold text-[#FAF8F4]">
              Quick Links
            </h2>
            <ul className="space-y-2 text-[13px] text-stone-300">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#DFC07A] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Industries */}
          <div className="lg:col-span-2 space-y-3.5 text-left">
            <h2 className="font-serif-editorial text-base font-semibold text-[#FAF8F4]">
              Industries
            </h2>
            <ul className="space-y-2 text-[13px] text-stone-300">
              {INDUSTRY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#DFC07A] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Regional Nodes */}
          <div className="lg:col-span-2 space-y-3.5 text-left">
            <h2 className="font-serif-editorial text-base font-semibold text-[#FAF8F4]">
              Regional Nodes
            </h2>
            <ul className="space-y-2 text-[13px] text-stone-300">
              {REGIONAL_NODE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#DFC07A] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Nursery Resources */}
          <div className="lg:col-span-2 space-y-3.5 text-left">
            <h2 className="font-serif-editorial text-base font-semibold text-[#FAF8F4]">
              Nursery Resources
            </h2>
            <ul className="space-y-2 text-[13px] text-stone-300">
              {TOP_RESOURCE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#DFC07A] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Band 1B: Nursery Location Desk & National Logistics Highlight */}
        <div className="py-9 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 space-y-4 text-left">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif-editorial text-lg font-semibold text-[#FAF8F4]">
                Nursery Location &amp; Direct Procurement Desk
              </h2>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFC07A] hover:underline"
              >
                <span>Open Kadiyam Nursery on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-xs text-stone-300">
              {/* Address & Hours */}
              <div className="space-y-2">
                <div className="text-[11px] uppercase tracking-wider text-stone-400">
                  Nursery Head Office
                </div>
                <p className="leading-relaxed text-stone-200">
                  {NURSERY_CONTACT.address.line1}, {NURSERY_CONTACT.address.landmark},{' '}
                  {NURSERY_CONTACT.address.locality}, {NURSERY_CONTACT.address.district},{' '}
                  {NURSERY_CONTACT.address.state} – {NURSERY_CONTACT.address.pincode}
                </p>
                <div className="flex items-center gap-2 text-stone-300 pt-1">
                  <Clock className="w-3.5 h-3.5 text-[#DFC07A] shrink-0" />
                  <span>{NURSERY_CONTACT.operatingHours}</span>
                </div>
              </div>

              {/* Phone & Coastal Desk */}
              <div className="space-y-2">
                <div className="text-[11px] uppercase tracking-wider text-stone-400">
                  Direct Nursery Lines
                </div>
                <a
                  href={`tel:${NURSERY_CONTACT.primaryPhone}`}
                  className="inline-flex items-center gap-2 text-sm text-[#FAF8F4] hover:text-[#DFC07A] font-semibold"
                >
                  <Phone className="w-3.5 h-3.5 text-[#DFC07A]" />
                  <span>{NURSERY_CONTACT.primaryPhoneDisplay}</span>
                </a>
                <div className="pt-1 border-t border-white/10">
                  <div className="text-[10px] uppercase tracking-wider text-[#DFC07A]">
                    Visakhapatnam (Vizag) &amp; Srikakulam Desk
                  </div>
                  <a
                    href={`tel:${NURSERY_CONTACT.visakhapatnamRawPhone}`}
                    className="inline-flex items-center gap-1.5 text-xs text-[#FAF8F4] hover:text-[#DFC07A] font-medium mt-0.5"
                  >
                    <Phone className="w-3 h-3 text-[#DFC07A]" />
                    <span>{NURSERY_CONTACT.visakhapatnamPhone}</span>
                  </a>
                </div>
                <div className="pt-1">
                  <a
                    href={NURSERY_CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#1B5E20] hover:bg-[#237529] text-white text-xs font-semibold transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp ({NURSERY_CONTACT.whatsappPhone})</span>
                  </a>
                </div>
              </div>

              {/* Emails & Grower Sign-off */}
              <div className="space-y-2">
                <div className="text-[11px] uppercase tracking-wider text-stone-400">
                  Official Quotation Emails
                </div>
                <div className="space-y-1.5">
                  {NURSERY_CONTACT.emails.map((emailAddr) => (
                    <a
                      key={emailAddr}
                      href={`mailto:${emailAddr}`}
                      className="flex items-center gap-2 text-[#FAF8F4] hover:text-[#DFC07A] break-all"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#DFC07A] shrink-0" />
                      <span>{emailAddr}</span>
                    </a>
                  ))}
                </div>
                <p className="text-stone-400 pt-1">
                  Proprietor / Grower: <span className="text-stone-200 font-medium">Palla Subrahmanyam</span>
                </p>
              </div>
            </div>
          </div>

          {/* National Supply Logistics Card */}
          <div className="lg:col-span-5 rounded-2xl bg-[#112A20] border border-white/12 p-5 sm:p-6 flex flex-col justify-between gap-4 text-left">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#DFC07A]">
                <Truck className="w-3.5 h-3.5" />
                <span>Logistics Excellence · Pan-India Dispatch</span>
              </div>
              <h3 className="font-serif-editorial text-base sm:text-lg font-semibold text-[#FAF8F4]">
                National Greenfield Specimen Supply
              </h3>
              <p className="text-xs text-stone-300 leading-relaxed">
                Dedicated NH-16 multi-tier container transit from Kadiyam for mature avenue trees, commercial orchard grafts, and wholesale landscaping shrubs with zero distributor markups.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10 text-[11px] text-stone-300">
              <span className="inline-flex items-center gap-1.5 text-stone-200">
                <ShieldCheck className="w-3.5 h-3.5 text-[#DFC07A]" />
                <span>GST Invoice, E-Way Bill &amp; Supply Since 1998</span>
              </span>
              <Link
                href="/buy-bulk-plants-online-india/"
                className="inline-flex items-center gap-1 font-semibold text-[#DFC07A] hover:underline"
              >
                <span>Pan-India Order Process</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Band 2: Regional Wholesale Hubs (Clean 3-Column City Directory) */}
        <div className="py-10 border-b border-white/10 text-left">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DFC07A]">
                Pan-India Direct Nursery Delivery Corridors
              </div>
              <h2 className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#FAF8F4] mt-1">
                Regional Wholesale Hubs
              </h2>
            </div>
            <Link
              href="/locations/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFC07A] hover:underline"
            >
              <span>Explore All 18 States &amp; 53 City Hubs</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DFC07A] mb-3.5">
                Major Cities
              </h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-stone-300">
                {MAJOR_CITY_HUBS.map((city) => (
                  <li key={city.href}>
                    <Link href={city.href} className="hover:text-[#DFC07A] transition-colors">
                      {city.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DFC07A] mb-3.5">
                Andhra Pradesh Cities
              </h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-stone-300">
                {AP_CITY_HUBS.map((city) => (
                  <li key={city.href}>
                    <Link href={city.href} className="hover:text-[#DFC07A] transition-colors">
                      {city.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DFC07A] mb-3.5">
                South, West &amp; East Corridors
              </h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-stone-300">
                {REGIONAL_CORRIDOR_HUBS.map((city) => (
                  <li key={city.href}>
                    <Link href={city.href} className="hover:text-[#DFC07A] transition-colors">
                      {city.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Band 3: Complete Wholesale Plant Resources, Categories, Commercial Landscaping & Official Entity */}
        <div className="py-10 border-b border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAF8F4] mb-4">
              Wholesale Plant Resources
            </h3>
            <ul className="space-y-2 text-xs text-stone-300">
              {BOTTOM_RESOURCE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-[#DFC07A]/90 hover:text-[#DFC07A] hover:underline transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAF8F4] mb-4">
              Wholesale Categories
            </h3>
            <ul className="space-y-2 text-xs text-stone-300">
              {BOTTOM_CATEGORY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#DFC07A] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAF8F4] mb-4">
              Commercial Landscaping
            </h3>
            <ul className="space-y-2 text-xs text-stone-300">
              {BOTTOM_COMMERCIAL_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#DFC07A] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAF8F4]">
              Official Grower Entity
            </h3>
            <p className="text-xs text-stone-300 leading-relaxed">
              <strong className="font-semibold text-[#FAF8F4]">
                GOPALA KRISHNA NURSERY (Kadiyam Plants Nursery)
              </strong>{' '}
              is a leading direct wholesale plant supplier and cultivation grower based in Kadiyam, Andhra Pradesh since 1998. Cultivated directly in Godavari alluvial soil beds and shade net houses, we dispatch avenue trees, fruit grafts, palms, flowering shrubs, and bamboo nationwide to Hyderabad, Bengaluru, Chennai, Visakhapatnam, Mumbai, Pune, and Delhi NCR.
            </p>
            <Link
              href="/sitemap/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFC07A] hover:underline pt-1"
            >
              <span>Browse Complete 291-Page Directory</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Band 4: Bottom Copyright & Utility Bar */}
        <div className="pt-7 pb-16 sm:pb-2 lg:pr-28 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <div className="text-center sm:text-left">
            © {new Date().getFullYear()} Gopala Krishna Nursery (Kadiyam Plants Nursery). All Rights Reserved.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/gopala-krishna-nursery/" className="hover:text-white transition-colors">
              Gopala Krishna Nursery
            </Link>
            <Link href="/wholesale-plant-nursery-india/" className="hover:text-white transition-colors">
              Wholesale Nursery
            </Link>
            <Link href="/locations/" className="hover:text-white transition-colors">
              Delivery Locations
            </Link>
            <Link href="/contact/" className="hover:text-white transition-colors">
              Nursery Policy &amp; Inquiries
            </Link>
            <Link href="/sitemap/" className="hover:text-white transition-colors">
              HTML Directory
            </Link>
            <a href="/sitemap.xml" className="hover:text-white transition-colors" target="_blank" rel="noopener">
              XML Sitemap
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
