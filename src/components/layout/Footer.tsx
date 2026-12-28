import React from 'react';
import { Logo } from '../common/Logo';
import { SOCIAL_PROFILES } from '../common/SocialIcons';
import { NURSERY_CONTACT } from '../../data/nurseryData';
import { Phone, Mail, MapPin, MessageCircle, ArrowUp, ArrowUpRight, Clock } from 'lucide-react';
import { Link } from '../../context/RouterContext';

interface FooterProps {
  onOpenQuoteModal?: (topic?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenQuoteModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#122B22] text-stone-300 pt-16 pb-10 border-t border-[#1E4033]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Multi-Column Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/12">
          {/* Column 1: Logo & Short Nursery Description */}
          <div className="lg:col-span-4 space-y-5 text-left">
            <Link href="/" className="inline-block">
              <Logo variant="dark" size="lg" showSubtitle={false} />
            </Link>

            <p className="text-sm text-stone-300 leading-relaxed max-w-sm">
              Gopala Krishna Nursery (Kadiyam Plants Nursery) is an established grower in Kadiyam, Andhra Pradesh, supplying healthy fruit grafts, palms, flowering shrubs, and avenue trees across India for over 25 years.
            </p>

            <div className="space-y-2.5 text-xs text-stone-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#DFC07A] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {NURSERY_CONTACT.address.line1}, {NURSERY_CONTACT.address.landmark},{' '}
                  {NURSERY_CONTACT.address.locality}, {NURSERY_CONTACT.address.district},{' '}
                  {NURSERY_CONTACT.address.state} – {NURSERY_CONTACT.address.pincode}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#DFC07A] shrink-0" />
                <span>{NURSERY_CONTACT.operatingHours}</span>
              </div>
            </div>

            {onOpenQuoteModal && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenQuoteModal('Footer Consultation')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FAF8F4] text-[#122B22] hover:bg-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <span>Request Bulk Quote</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <div className="pt-2 space-y-2">
              <div className="text-[11px] uppercase tracking-wider text-stone-400">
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
            <ul className="space-y-2.5 text-sm text-stone-300">
              <li>
                <Link href="/" className="hover:text-[#DFC07A] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about/" className="hover:text-[#DFC07A] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/wholesale-plant-nursery-india/" className="hover:text-[#DFC07A] transition-colors">
                  Wholesale Plant Nursery India
                </Link>
              </li>
              <li>
                <Link href="/wholesale-price-list/" className="hover:text-[#DFC07A] transition-colors">
                  Wholesale Price &amp; Size Guide
                </Link>
              </li>
              <li>
                <Link href="/kadiyam-wholesale-plants/" className="hover:text-[#DFC07A] transition-colors">
                  Kadiyam Wholesale Plants
                </Link>
              </li>
              <li>
                <Link href="/buy-bulk-plants-online-india/" className="hover:text-[#DFC07A] transition-colors">
                  Buy Bulk Plants Online
                </Link>
              </li>
              <li>
                <Link href="/plant-catalogue/" className="hover:text-[#DFC07A] transition-colors">
                  Plants Catalogue
                </Link>
              </li>
              <li>
                <Link href="/plant-categories/" className="hover:text-[#DFC07A] transition-colors">
                  Plant Categories
                </Link>
              </li>
              <li>
                <Link href="/garden-plants/" className="hover:text-[#DFC07A] transition-colors">
                  Garden Plants &amp; Calculator
                </Link>
              </li>
              <li>
                <Link href="/indoor-outdoor-plants/" className="hover:text-[#DFC07A] transition-colors">
                  Indoor &amp; Outdoor Guide
                </Link>
              </li>
              <li>
                <Link href="/kadiyam-nursery-plants/" className="hover:text-[#DFC07A] transition-colors">
                  Kadiyam Nursery Guide
                </Link>
              </li>
              <li>
                <Link href="/plant-nursery-near-me-india/" className="hover:text-[#DFC07A] transition-colors">
                  Nursery Near Me India
                </Link>
              </li>
              <li>
                <Link href="/services/" className="hover:text-[#DFC07A] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/#gallery" className="hover:text-[#DFC07A] transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/blog/" className="hover:text-[#DFC07A] transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-[#DFC07A] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Plant Categories */}
          <div className="lg:col-span-3 space-y-3.5 text-left">
            <h2 className="font-serif-editorial text-base font-semibold text-[#FAF8F4]">
              Plant Categories
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-y-2.5 gap-x-4 text-sm text-stone-300">
              <li>
                <Link href="/wholesale-fruit-plants/" className="hover:text-[#DFC07A] transition-colors">
                  Fruit Plants
                </Link>
              </li>
              <li>
                <Link href="/wholesale-flowering-plants/" className="hover:text-[#DFC07A] transition-colors">
                  Flowering Plants
                </Link>
              </li>
              <li>
                <Link href="/wholesale-indoor-plants/" className="hover:text-[#DFC07A] transition-colors">
                  Indoor Plants
                </Link>
              </li>
              <li>
                <Link href="/wholesale-outdoor-plants/" className="hover:text-[#DFC07A] transition-colors">
                  Outdoor Plants
                </Link>
              </li>
              <li>
                <Link href="/wholesale-avenue-trees/" className="hover:text-[#DFC07A] transition-colors">
                  Avenue Trees
                </Link>
              </li>
              <li>
                <Link href="/wholesale-ornamental-plants/" className="hover:text-[#DFC07A] transition-colors">
                  Ornamental Plants
                </Link>
              </li>
              <li>
                <Link href="/wholesale-bamboo-plants/" className="hover:text-[#DFC07A] transition-colors">
                  Bamboo
                </Link>
              </li>
              <li>
                <Link href="/wholesale-palm-plants/" className="hover:text-[#DFC07A] transition-colors">
                  Palms &amp; Cycads
                </Link>
              </li>
              <li>
                <Link href="/wholesale-landscaping-plants/" className="hover:text-[#DFC07A] transition-colors">
                  Landscaping Plants
                </Link>
              </li>
              <li>
                <Link href="/wholesale-plant-supplier-india/" className="hover:text-[#DFC07A] transition-colors">
                  Reseller Nursery Supply
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Wholesale Supply & Contact Details */}
          <div className="lg:col-span-3 space-y-3.5 text-left">
            <h2 className="font-serif-editorial text-base font-semibold text-[#FAF8F4]">
              Contact &amp; Supply Desk
            </h2>
            <ul className="space-y-3 text-sm text-stone-300">
              <li>
                <div className="text-[11px] uppercase tracking-wider text-stone-400">
                  Nursery Phone Lines
                </div>
                <a
                  href={`tel:${NURSERY_CONTACT.primaryPhone}`}
                  className="inline-flex items-center gap-2 text-[#FAF8F4] hover:text-[#DFC07A] font-medium mt-0.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#DFC07A]" />
                  <span>+91 86886 45451</span>
                </a>
                <div className="mt-2 pt-2 border-t border-white/10">
                  <div className="text-[10px] uppercase tracking-wider text-[#DFC07A]">
                    Visakhapatnam (Vizag) &amp; Srikakulam Region
                  </div>
                  <a
                    href={`tel:${NURSERY_CONTACT.visakhapatnamRawPhone}`}
                    className="inline-flex items-center gap-2 text-[#FAF8F4] hover:text-[#DFC07A] font-medium text-xs mt-0.5"
                  >
                    <Phone className="w-3 h-3 text-[#DFC07A]" />
                    <span>{NURSERY_CONTACT.visakhapatnamPhone}</span>
                  </a>
                </div>
              </li>

              <li>
                <div className="text-[11px] uppercase tracking-wider text-stone-400">
                  Email Nursery Desk
                </div>
                <div className="space-y-1 mt-0.5">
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
              </li>

              <li className="pt-1">
                <a
                  href={NURSERY_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1B5E20] hover:bg-[#237529] text-white text-xs font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp ({NURSERY_CONTACT.whatsappPhone})</span>
                </a>
              </li>

              <li className="pt-2 border-t border-white/10 space-y-1.5">
                <div className="text-[11px] uppercase tracking-wider text-stone-400">
                  Key Regional Supply Hubs
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs">
                  <Link href="/wholesale-plants-india/andhra-pradesh/visakhapatnam/" className="text-[#DFC07A] hover:underline">
                    Visakhapatnam (Vizag)
                  </Link>
                  <Link href="/wholesale-plants-india/andhra-pradesh/srikakulam/" className="text-[#DFC07A] hover:underline">
                    Srikakulam
                  </Link>
                  <Link href="/wholesale-plants-india/andhra-pradesh/vizianagaram/" className="text-[#DFC07A] hover:underline">
                    Vizianagaram
                  </Link>
                  <Link href="/wholesale-plants-india/andhra-pradesh/kakinada/" className="text-[#DFC07A] hover:underline">
                    Kakinada
                  </Link>
                  <Link href="/wholesale-plants-india/andhra-pradesh/rajahmundry/" className="text-[#DFC07A] hover:underline">
                    Rajahmundry
                  </Link>
                  <Link href="/wholesale-plants-india/telangana/hyderabad/" className="text-[#DFC07A] hover:underline">
                    Hyderabad
                  </Link>
                </div>
                <Link
                  href="/locations/"
                  className="text-xs font-semibold text-stone-200 hover:text-[#DFC07A] hover:underline inline-flex items-center gap-1 pt-1"
                >
                  <span>Pan-India Supply Corridors</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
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
              Nursery Policy & Inquiries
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
