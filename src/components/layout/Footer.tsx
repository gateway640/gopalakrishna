import React from 'react';
import { Logo } from '../common/Logo';
import { NURSERY_CONTACT, PLANT_CATEGORIES } from '../../data/nurseryData';
import { Phone, Mail, MapPin, MessageCircle, Heart, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0E241A] text-stone-300 pt-16 pb-12 border-t border-emerald-900/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-emerald-900/40">
          {/* Column 1: Exact Logo & Legacy */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="light" showSubtitle={true} />
            <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed mt-4">
              Sri Gopala Krishna Nursery (Kadiyam Plants Nursery) is a premier Indian horticulture and plant nursery business based in Kadiyam, Andhra Pradesh. Cultivating and supplying 500+ plant varieties to homes, landscapers, resorts, and commercial developments across India for over 25 years.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={NURSERY_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-emerald-950 hover:bg-emerald-900 text-emerald-400 border border-emerald-800 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
              </a>
              <a
                href={`tel:${NURSERY_CONTACT.primaryPhone}`}
                className="p-2 rounded-lg bg-emerald-950 hover:bg-emerald-900 text-[#C49746] border border-emerald-800 transition-colors"
                aria-label="Call Nursery"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${NURSERY_CONTACT.email}`}
                className="p-2 rounded-lg bg-emerald-950 hover:bg-emerald-900 text-stone-300 border border-emerald-800 transition-colors"
                aria-label="Email Nursery"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif-editorial text-sm font-bold text-white tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#about" className="hover:text-[#C49746] transition-colors">
                  About Our Nursery
                </a>
              </li>
              <li>
                <a href="#plants" className="hover:text-[#C49746] transition-colors">
                  Plant Catalogue
                </a>
              </li>
              <li>
                <a href="#wholesale" className="hover:text-[#C49746] transition-colors">
                  Wholesale Supply
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#C49746] transition-colors">
                  Horticultural Services
                </a>
              </li>
              <li>
                <a href="#supply-map" className="hover:text-[#C49746] transition-colors">
                  Pan-India Supply Map
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#C49746] transition-colors">
                  Visual Gallery
                </a>
              </li>
              <li>
                <a href="#journal" className="hover:text-[#C49746] transition-colors">
                  Nursery Journal
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#C49746] transition-colors">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#C49746] transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Plant Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif-editorial text-sm font-bold text-white tracking-wide">
              Plant Categories
            </h4>
            <ul className="space-y-2 text-xs">
              {PLANT_CATEGORIES.slice(0, 8).map((cat) => (
                <li key={cat.id}>
                  <a href="#plants" className="hover:text-[#C49746] transition-colors">
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif-editorial text-sm font-bold text-white tracking-wide">
              Nursery Location
            </h4>
            <div className="text-xs space-y-2.5 text-stone-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C49746] shrink-0 mt-0.5" />
                <span>
                  {NURSERY_CONTACT.address.line1}, {NURSERY_CONTACT.address.landmark}, {NURSERY_CONTACT.address.locality}, East Godavari, AP – {NURSERY_CONTACT.address.pincode}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#C49746] shrink-0" />
                <span className="font-mono">+91 9866594908 / 8688645451</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#C49746] shrink-0" />
                <span className="truncate">{NURSERY_CONTACT.email}</span>
              </div>
            </div>

            <div className="pt-2">
              <div className="text-[11px] text-emerald-400 font-medium">
                Open Daily: 7:00 AM – 7:00 PM IST
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <div className="text-center sm:text-left">
            © {new Date().getFullYear()} Sri Gopala Krishna Nursery (Kadiyam Plants Nursery). All Rights Reserved.
          </div>

          <div className="flex items-center gap-6">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Supply</span>
            <span className="hover:text-white cursor-pointer transition-colors">Sitemap</span>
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
