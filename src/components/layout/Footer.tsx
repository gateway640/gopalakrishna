import React from 'react';
import { Logo } from '../common/Logo';
import { NURSERY_CONTACT } from '../../data/nurseryData';
import { Phone, Mail, MapPin, MessageCircle, ArrowUp, ArrowUpRight, Clock, ShieldCheck, Truck } from 'lucide-react';
import { Link } from '../../context/RouterContext';

interface FooterProps {
  onOpenQuoteModal?: (topic?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenQuoteModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#081B15] text-stone-300 pt-16 pb-12 border-t border-[#14382C] relative overflow-hidden">
      {/* Ambient background glow */}
      <div 
        className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#14382C]/30 rounded-full blur-3xl pointer-events-none -z-1"
        aria-hidden="true" 
      />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Prominent Bulk Enquiry Banner */}
        <div className="mb-14 p-8 sm:p-10 rounded-2xl bg-[#0D241C] border border-white/10 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#DFC07A] text-xs font-semibold uppercase tracking-wider mb-3 border border-[#DFC07A]/25">
              <span>B2B & WHOLESALE NURSERY DESK</span>
            </div>
            <h3 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Planning a Landscape, Orchard, or Township Greenery Project?
            </h3>
            <p className="mt-2 text-sm text-stone-300 leading-relaxed font-light">
              Direct grower pricing, consolidated multi-variety truckloads, and live field batch verification at Kadiyam, Andhra Pradesh.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            {onOpenQuoteModal && (
              <button
                onClick={() => onOpenQuoteModal('Footer Banner')}
                className="btn-primary py-3 px-6 text-xs sm:text-sm font-semibold flex-1 sm:flex-initial"
              >
                <span>Request Bulk Quote</span>
              </button>
            )}

            <a
              href={NURSERY_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#1B5E20]/50 hover:bg-[#2E7D32] text-[#D5E6A2] hover:text-white border border-[#4CAF50]/30 transition-all text-xs sm:text-sm font-semibold flex-1 sm:flex-initial"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>WhatsApp Inquiry</span>
            </a>

            <a
              href={`tel:${NURSERY_CONTACT.primaryPhone}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-xs sm:text-sm border border-white/20 transition-all flex-1 sm:flex-initial"
            >
              <Phone className="w-4 h-4 text-[#D5E6A2]" />
              <span>Call Nursery</span>
            </a>
          </div>
        </div>

        {/* Multi-Column Grid (Section 11 Architecture) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          
          {/* Column 1: Brand */}
          <div className="space-y-4 lg:col-span-1 text-left">
            <Link href="/" className="inline-block">
              <Logo 
                variant="dark" 
                size="lg"
                showSubtitle={true} 
                primaryTitle="Kadiyam Plants Nursery"
                descriptor="Wholesale Plant Nursery in India"
              />
            </Link>
            
            <p className="text-xs text-stone-300 leading-relaxed font-light mt-3">
              Kadiyam Plants Nursery is a nursery based in Kadiyam, Andhra Pradesh, serving buyers seeking nursery plants for wholesale enquiries, landscaping, farms, resorts and commercial projects.
            </p>

            <div className="pt-2 text-xs text-stone-300 space-y-2 font-light">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#DFC07A] shrink-0 mt-0.5" />
                <span className="leading-snug">
                  {NURSERY_CONTACT.address.line1}, {NURSERY_CONTACT.address.landmark}, {NURSERY_CONTACT.address.locality}, East Godavari, AP – {NURSERY_CONTACT.address.pincode}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#DFC07A] shrink-0" />
                <span>Mon–Sun: 7:00 AM – 7:00 PM IST</span>
              </div>
            </div>
          </div>

          {/* Column 2: Wholesale Nursery */}
          <div className="space-y-3 text-left">
            <h4 className="font-serif-editorial text-sm font-bold text-white tracking-wide">
              Wholesale Nursery
            </h4>
            <ul className="space-y-2 text-xs text-stone-300">
              <li>
                <Link href="/wholesale-plant-nursery-india/" className="hover:text-[#DFC07A] transition-colors">
                  Wholesale Plant Nursery
                </Link>
              </li>
              <li>
                <Link href="/wholesale-plants-india/" className="hover:text-[#DFC07A] transition-colors">
                  Wholesale Plants India
                </Link>
              </li>
              <li>
                <Link href="/wholesale-plant-nursery-india/#wholesale-enquiry" className="hover:text-[#DFC07A] transition-colors">
                  Bulk Plant Orders
                </Link>
              </li>
              <li>
                <Link href="/bulk-plants-for-landscaping-projects/" className="hover:text-[#DFC07A] transition-colors">
                  Plant Supply for Landscapers
                </Link>
              </li>
              <li>
                <Link href="/plant-supply-for-builders/" className="hover:text-[#DFC07A] transition-colors">
                  Plant Supply for Builders
                </Link>
              </li>
              <li>
                <Link href="/plant-supply-for-resorts/" className="hover:text-[#DFC07A] transition-colors">
                  Plant Supply for Resorts
                </Link>
              </li>
              <li>
                <button
                  onClick={() => onOpenQuoteModal && onOpenQuoteModal('Footer Wholesale')}
                  className="text-[#DFC07A] hover:underline font-medium text-xs flex items-center gap-1 mt-1 cursor-pointer"
                >
                  <span>Request a Bulk Quote</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Plant Catalogue */}
          <div className="space-y-3 text-left">
            <h4 className="font-serif-editorial text-sm font-bold text-white tracking-wide">
              Plant Catalogue
            </h4>
            <ul className="space-y-2 text-xs text-stone-300">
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
                <Link href="/wholesale-palm-plants/" className="hover:text-[#DFC07A] transition-colors">
                  Palms
                </Link>
              </li>
              <li>
                <Link href="/wholesale-bamboo-plants/" className="hover:text-[#DFC07A] transition-colors">
                  Bamboo Plants
                </Link>
              </li>
              <li>
                <Link href="/wholesale-indoor-plants/" className="hover:text-[#DFC07A] transition-colors">
                  Indoor Plants
                </Link>
              </li>
              <li>
                <Link href="/wholesale-landscaping-plants/" className="hover:text-[#DFC07A] transition-colors">
                  Landscaping Plants
                </Link>
              </li>
              <li className="pt-1">
                <Link href="/plant-catalogue/" className="text-[#DFC07A] hover:underline font-semibold flex items-center gap-1">
                  <span>Browse All Categories ↗</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Locations */}
          <div className="space-y-3 text-left">
            <h4 className="font-serif-editorial text-sm font-bold text-white tracking-wide">
              Locations
            </h4>
            <ul className="space-y-2 text-xs text-stone-300">
              <li>
                <Link href="/wholesale-plants-india/andhra-pradesh/vijayawada/" className="hover:text-[#DFC07A] transition-colors">
                  Wholesale Plants in Andhra Pradesh
                </Link>
              </li>
              <li>
                <Link href="/wholesale-plants-india/telangana/hyderabad/" className="hover:text-[#DFC07A] transition-colors">
                  Wholesale Plants in Telangana
                </Link>
              </li>
              <li>
                <Link href="/wholesale-plants-india/tamil-nadu/chennai/" className="hover:text-[#DFC07A] transition-colors">
                  Wholesale Plants in Tamil Nadu
                </Link>
              </li>
              <li>
                <Link href="/wholesale-plants-india/karnataka/bengaluru/" className="hover:text-[#DFC07A] transition-colors">
                  Wholesale Plants in Karnataka
                </Link>
              </li>
              <li>
                <Link href="/wholesale-plants-india/maharashtra/mumbai/" className="hover:text-[#DFC07A] transition-colors">
                  Wholesale Plants in Maharashtra
                </Link>
              </li>
              <li>
                <Link href="/wholesale-plants-india/delhi-ncr/" className="hover:text-[#DFC07A] transition-colors">
                  Wholesale Plants in Delhi NCR
                </Link>
              </li>
              <li className="pt-1">
                <Link href="/locations/" className="text-[#DFC07A] hover:underline font-semibold flex items-center gap-1">
                  <span>Browse All Locations ↗</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Resources and Contact */}
          <div className="space-y-3 text-left">
            <h4 className="font-serif-editorial text-sm font-bold text-white tracking-wide">
              Resources & Contact
            </h4>
            <ul className="space-y-2 text-xs text-stone-300">
              <li>
                <Link href="/blog/wholesale-plant-nursery-india-bulk-buyer-guide/" className="hover:text-[#DFC07A] transition-colors">
                  Wholesale Buying Guide
                </Link>
              </li>
              <li>
                <Link href="/blog/" className="hover:text-[#DFC07A] transition-colors">
                  Nursery Blog
                </Link>
              </li>
              <li>
                <Link href="/wholesale-plant-nursery-india/#faqs" className="hover:text-[#DFC07A] transition-colors">
                  Wholesale FAQs
                </Link>
              </li>
              <li>
                <Link href="/about/" className="hover:text-[#DFC07A] transition-colors">
                  About the Nursery
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-[#DFC07A] transition-colors">
                  Contact
                </Link>
              </li>
              <li className="pt-2 border-t border-white/10 space-y-1">
                <div className="text-[11px] text-stone-400">Phone:</div>
                <a href={`tel:${NURSERY_CONTACT.primaryPhone}`} className="text-white hover:text-[#DFC07A] font-mono text-xs block">
                  +91 9866594908
                </a>
              </li>
              <li>
                <div className="text-[11px] text-stone-400">WhatsApp:</div>
                <a href={NURSERY_CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#DFC07A] font-mono text-xs block">
                  +91 9866594908
                </a>
              </li>
              <li>
                <div className="text-[11px] text-stone-400">Email:</div>
                <a href={`mailto:${NURSERY_CONTACT.email}`} className="text-white hover:text-[#DFC07A] text-xs block truncate">
                  {NURSERY_CONTACT.email}
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <div className="text-center sm:text-left">
            © {new Date().getFullYear()} Kadiyam Plants Nursery (Sri Gopala Krishna Nursery). All Rights Reserved.
            <span className="block sm:inline sm:ml-2 text-stone-400 font-light">
              257/7, Veeravaram Road, Kadiyam, East Godavari, Andhra Pradesh 533126.
            </span>
          </div>

          <div className="flex items-center gap-5">
            <Link href="/plant-catalogue/" className="hover:text-white transition-colors">
              Plant Catalogue
            </Link>
            <Link href="/wholesale-plant-nursery-india/" className="hover:text-white transition-colors">
              Wholesale Nursery
            </Link>
            <Link href="/locations/" className="hover:text-white transition-colors">
              Locations
            </Link>
            <a href="/sitemap.xml" className="hover:text-white transition-colors" target="_blank" rel="noopener">
              Sitemap.xml
            </a>
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
