import React from 'react';
import { Logo } from '../common/Logo';
import { NURSERY_CONTACT, PLANT_CATEGORIES, BUYER_INDUSTRIES, CITY_LOCATIONS } from '../../data/nurseryData';
import { Phone, Mail, MapPin, MessageCircle, ArrowUp } from 'lucide-react';
import { Link } from '../../context/RouterContext';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#123328] text-stone-300 pt-16 pb-12 border-t border-emerald-900/60 relative overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-emerald-900/40">
          {/* Column 1 — Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <Logo variant="light" showSubtitle={true} />
            </Link>
            <p className="text-xs text-stone-300 leading-relaxed font-light mt-3">
              Kadiyam-based nursery supplying plant varieties for wholesale buyers, landscapers, farms, resorts and commercial projects. Contact our team for plant availability, bulk quotations and transportation planning across India.
            </p>

            <div className="pt-2 text-xs text-stone-300 space-y-1.5 font-light">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#B86B45] shrink-0 mt-0.5" />
                <span>
                  {NURSERY_CONTACT.address.line1}, {NURSERY_CONTACT.address.landmark}, {NURSERY_CONTACT.address.locality}, East Godavari, AP – {NURSERY_CONTACT.address.pincode}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#B86B45] shrink-0" />
                <a href={`tel:${NURSERY_CONTACT.primaryPhone}`} className="hover:text-white font-mono">
                  +91 9866594908 / 8688645451
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#B86B45] shrink-0" />
                <a href={`mailto:${NURSERY_CONTACT.email}`} className="hover:text-white truncate">
                  {NURSERY_CONTACT.email}
                </a>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-2">
              <a
                href={NURSERY_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-emerald-900/60 hover:bg-emerald-800 text-emerald-300 border border-emerald-700/50 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
              </a>
              <a
                href={`tel:${NURSERY_CONTACT.primaryPhone}`}
                className="p-2 rounded-lg bg-emerald-900/60 hover:bg-emerald-800 text-[#B86B45] border border-emerald-700/50 transition-colors"
                aria-label="Call Nursery"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${NURSERY_CONTACT.email}`}
                className="p-2 rounded-lg bg-emerald-900/60 hover:bg-emerald-800 text-stone-300 border border-emerald-700/50 transition-colors"
                aria-label="Email Nursery"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2 — Wholesale */}
          <div className="space-y-3">
            <h4 className="font-serif-editorial text-sm font-bold text-white tracking-wide">
              Wholesale Supply
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/wholesale-plants-india/" className="hover:text-[#B86B45] transition-colors">
                  Wholesale Plants India
                </Link>
              </li>
              <li>
                <Link href="/wholesale-plant-supplier-india/" className="hover:text-[#B86B45] transition-colors">
                  Wholesale Plant Supplier
                </Link>
              </li>
              <li>
                <Link href="/bulk-plants-for-landscaping-projects/" className="hover:text-[#B86B45] transition-colors">
                  Plant Supply for Landscaping
                </Link>
              </li>
              <li>
                <Link href="/plant-supply-for-resorts/" className="hover:text-[#B86B45] transition-colors">
                  Plant Supply for Resorts
                </Link>
              </li>
              <li>
                <Link href="/plant-supply-for-builders/" className="hover:text-[#B86B45] transition-colors">
                  Plant Supply for Builders
                </Link>
              </li>
              <li>
                <Link href="/plant-supply-for-nurseries/" className="hover:text-[#B86B45] transition-colors">
                  Plant Supply for Nurseries
                </Link>
              </li>
              <li>
                <Link href="/plant-supply-for-commercial-projects/" className="hover:text-[#B86B45] transition-colors">
                  Commercial Project Supply
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 — Plant Categories */}
          <div className="space-y-3">
            <h4 className="font-serif-editorial text-sm font-bold text-white tracking-wide">
              Plant Categories
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/wholesale-fruit-plants/" className="hover:text-[#B86B45] transition-colors">
                  Fruit Plants & Grafts
                </Link>
              </li>
              <li>
                <Link href="/wholesale-avenue-trees/" className="hover:text-[#B86B45] transition-colors">
                  Avenue & Shade Trees
                </Link>
              </li>
              <li>
                <Link href="/wholesale-flowering-plants/" className="hover:text-[#B86B45] transition-colors">
                  Flowering Plants & Shrubs
                </Link>
              </li>
              <li>
                <Link href="/wholesale-ornamental-plants/" className="hover:text-[#B86B45] transition-colors">
                  Ornamental Foliage Plants
                </Link>
              </li>
              <li>
                <Link href="/wholesale-palm-plants/" className="hover:text-[#B86B45] transition-colors">
                  Palms & Cycads
                </Link>
              </li>
              <li>
                <Link href="/wholesale-bamboo-plants/" className="hover:text-[#B86B45] transition-colors">
                  Bamboo & Privacy Screens
                </Link>
              </li>
              <li>
                <Link href="/wholesale-landscaping-plants/" className="hover:text-[#B86B45] transition-colors">
                  Landscaping Plants
                </Link>
              </li>
              <li>
                <Link href="/plant-categories/" className="hover:text-emerald-300 font-medium transition-colors">
                  View All 13 Categories →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 — Locations */}
          <div className="space-y-3">
            <h4 className="font-serif-editorial text-sm font-bold text-white tracking-wide">
              Key Locations
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/wholesale-plants-india/telangana/hyderabad/" className="hover:text-[#B86B45] transition-colors">
                  Wholesale Plants in Hyderabad
                </Link>
              </li>
              <li>
                <Link href="/wholesale-plants-india/karnataka/bengaluru/" className="hover:text-[#B86B45] transition-colors">
                  Wholesale Plants in Bengaluru
                </Link>
              </li>
              <li>
                <Link href="/wholesale-plants-india/tamil-nadu/chennai/" className="hover:text-[#B86B45] transition-colors">
                  Wholesale Plants in Chennai
                </Link>
              </li>
              <li>
                <Link href="/wholesale-plants-india/maharashtra/pune/" className="hover:text-[#B86B45] transition-colors">
                  Wholesale Plants in Pune
                </Link>
              </li>
              <li>
                <Link href="/wholesale-plants-india/maharashtra/mumbai/" className="hover:text-[#B86B45] transition-colors">
                  Wholesale Plants in Mumbai
                </Link>
              </li>
              <li>
                <Link href="/wholesale-plants-india/delhi-ncr/" className="hover:text-[#B86B45] transition-colors">
                  Wholesale Plants in Delhi NCR
                </Link>
              </li>
              <li>
                <Link href="/locations/" className="hover:text-emerald-300 font-medium transition-colors">
                  Browse All Locations Directory →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5 — Resources & Contact */}
          <div className="space-y-3">
            <h4 className="font-serif-editorial text-sm font-bold text-white tracking-wide">
              Resources & Inquiries
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/blog/wholesale-plants-india-buyers-guide/" className="hover:text-[#B86B45] transition-colors">
                  Wholesale Buying Guide
                </Link>
              </li>
              <li>
                <Link href="/blog/how-to-buy-wholesale-plants-from-kadiyam/" className="hover:text-[#B86B45] transition-colors">
                  Buying from Kadiyam Guide
                </Link>
              </li>
              <li>
                <Link href="/blog/" className="hover:text-[#B86B45] transition-colors">
                  Horticulture Blog (10 Guides)
                </Link>
              </li>
              <li>
                <Link href="/about/" className="hover:text-[#B86B45] transition-colors">
                  About Our Nursery
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-[#B86B45] transition-colors">
                  Contact & Direct Nursery Visit
                </Link>
              </li>
              <li className="pt-2">
                <a
                  href={NURSERY_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 hover:text-white"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp: +91 9866594908</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <div className="text-center sm:text-left">
            © {new Date().getFullYear()} Sri Gopala Krishna Nursery (Kadiyam Plants Nursery). All Rights Reserved.
          </div>

          <div className="flex items-center gap-6">
            <Link href="/about/" className="hover:text-white transition-colors">
              About
            </Link>
            <Link href="/locations/" className="hover:text-white transition-colors">
              Service Areas
            </Link>
            <Link href="/contact/" className="hover:text-white transition-colors">
              Contact
            </Link>
            <a href="/sitemap.xml" className="hover:text-white transition-colors" target="_blank" rel="noopener">
              Sitemap.xml
            </a>
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
