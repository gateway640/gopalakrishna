import React, { useState, useEffect } from 'react';
import { Logo } from '../common/Logo';
import { MessageCircle, Menu, X, PhoneCall, ShoppingBag } from 'lucide-react';
import { NURSERY_CONTACT } from '../../data/nurseryData';

interface NavbarProps {
  onOpenQuoteModal: (plantId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuoteModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Plants', href: '#plants' },
    { label: 'Wholesale', href: '#wholesale' },
    { label: 'Services', href: '#services' },
    { label: 'Supply Map', href: '#supply-map' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Journal', href: '#journal' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Notification / Trust Bar (Slim) */}
      <div className="bg-[#0E241A] text-[#FAF8F5] text-[11px] sm:text-xs py-1.5 px-4 border-b border-emerald-900/40 relative z-50">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-3">
            <span className="text-[#C49746] font-medium tracking-wide">
              🌿 Pan-India Wholesale & Retail Supply from Kadiyam, Andhra Pradesh
            </span>
          </div>
          <div className="flex items-center gap-4 text-stone-300">
            <a
              href={`tel:${NURSERY_CONTACT.primaryPhone}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <PhoneCall className="w-3 h-3 text-[#C49746]" />
              <span className="font-mono text-[11px]">+91 9866594908 / 8688645451</span>
            </a>
            <span className="hidden md:inline text-stone-500">|</span>
            <span className="hidden md:inline text-stone-300 text-[11px]">Mon–Sun: 7 AM – 7 PM IST</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#163828]/95 backdrop-blur-md shadow-lg shadow-black/10 py-3 border-b border-emerald-900/30'
            : 'bg-[#163828] py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Zone 1: Exact Brand Lockup */}
          <a href="#" className="flex items-center group">
            <Logo variant="light" />
          </a>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium text-stone-200">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-white transition-colors tracking-wide text-xs uppercase"
                style={{ letterSpacing: '0.06em' }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={NURSERY_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-emerald-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-all shadow-sm"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={() => onOpenQuoteModal()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#C49746] hover:bg-[#b08436] rounded-lg transition-all shadow-sm border border-[#d4a858]/30"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Wholesale Quote</span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={NURSERY_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-emerald-400 hover:text-emerald-300"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-200 hover:text-white focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0E241A] border-b border-emerald-900/60 px-6 py-6 space-y-4 animate-in fade-in slide-in-from-top-4 duration-200">
            <div className="flex flex-col space-y-3 pb-4 border-b border-emerald-900/40">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-stone-200 hover:text-[#C49746] text-sm font-medium py-1 transition-colors uppercase tracking-wider"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-2 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuoteModal();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold text-white bg-[#C49746] rounded-lg shadow"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Request Wholesale Quote</span>
              </button>

              <a
                href={NURSERY_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold text-emerald-950 bg-emerald-400 rounded-lg shadow"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={`tel:${NURSERY_CONTACT.primaryPhone}`}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-medium text-stone-300 bg-white/5 border border-white/10 rounded-lg"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#C49746]" />
                <span>Call +91 9866594908</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
