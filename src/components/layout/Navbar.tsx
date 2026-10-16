import React, { useState, useEffect, useRef } from 'react';
import { Logo } from '../common/Logo';
import { 
  MessageCircle, 
  Menu, 
  X, 
  ChevronDown, 
  ArrowUpRight, 
  ArrowRight,
  Sprout,
  Truck,
  Building2,
  MapPin,
  BookOpen,
  ShieldCheck,
  PhoneCall
} from 'lucide-react';
import { 
  NURSERY_CONTACT, 
  PLANT_CATEGORIES, 
  BUYER_INDUSTRIES, 
  CITY_LOCATIONS 
} from '../../data/nurseryData';
import { Link, useRouter } from '../../context/RouterContext';

interface NavbarProps {
  onOpenQuoteModal: (topic?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuoteModal }) => {
  const { currentPath } = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle escape key to close menus
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handle outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('click', handleOutsideClick);
    return () => document.removeEventListener('click', handleOutsideClick);
  }, []);

  // Hover management with smooth delay to avoid flicker
  const handleMouseEnter = (menuKey: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(menuKey);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  const closeMenus = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  };

  // Top featured categories for mega menu preview
  const featuredCategories = PLANT_CATEGORIES.slice(0, 8);
  const topIndustries = BUYER_INDUSTRIES.slice(0, 5);
  const primaryCities = CITY_LOCATIONS.slice(0, 8);

  return (
    <>
      {/* Floating Glassmorphic Navigation Capsule */}
      <div 
        ref={navRef}
        className="fixed top-3.5 sm:top-5 left-0 right-0 z-50 px-3 sm:px-6 lg:px-8 max-w-[1360px] mx-auto pointer-events-none"
      >
        <header
          className={`pointer-events-auto transition-all duration-300 w-full flex items-center justify-between ${
            isScrolled
              ? 'glass-nav-capsule-scrolled py-2.5 px-4 sm:px-6'
              : 'glass-nav-capsule py-3 px-4 sm:px-6'
          }`}
          style={{ minHeight: isScrolled ? '68px' : '74px' }}
        >
          {/* Zone 1: Exact Original Logo */}
          <Link
            href="/"
            onClick={closeMenus}
            className="flex items-center shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2A5C45] rounded-lg"
          >
            <Logo variant="light" showSubtitle={true} />
          </Link>

          {/* Zone 2: Single-Line Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1 text-[13.5px] font-medium text-[#14201A]">
            {/* 1. Plants Mega Menu */}
            <div 
              className="relative"
              onMouseEnter={() => handleMouseEnter('plants')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'plants' ? null : 'plants')}
                className={`flex items-center gap-1 px-3 py-2 rounded-xl transition-colors duration-150 ${
                  activeDropdown === 'plants'
                    ? 'bg-[#0F2D24]/10 text-[#0F2D24] font-semibold'
                    : 'text-[#2A3831] hover:text-[#0F2D24] hover:bg-[#0F2D24]/5'
                }`}
                aria-expanded={activeDropdown === 'plants'}
              >
                <span>Plants</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 text-[#536259] ${activeDropdown === 'plants' ? 'rotate-180 text-[#0F2D24]' : ''}`} />
              </button>

              {/* Plants Floating Mega Dropdown */}
              {activeDropdown === 'plants' && (
                <div 
                  className="absolute top-full left-0 mt-3 w-[620px] glass-mega-menu p-6 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
                  onMouseEnter={() => handleMouseEnter('plants')}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-[#E5E9E2]">
                    <div className="flex items-center gap-2">
                      <Sprout className="w-4 h-4 text-[#2A5C45]" />
                      <span className="text-xs font-semibold tracking-wider uppercase text-[#0F2D24]">
                        Plant Collections Grown in Kadiyam
                      </span>
                    </div>
                    <Link
                      href="/plant-categories/"
                      onClick={closeMenus}
                      className="text-xs font-medium text-[#2A5C45] hover:text-[#0F2D24] flex items-center gap-1 group/link"
                    >
                      <span>All 13 Categories</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {featuredCategories.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/${cat.slug}/`}
                        onClick={closeMenus}
                        className="p-2.5 rounded-xl hover:bg-[#0F2D24]/5 transition-colors group flex items-start gap-2.5"
                      >
                        <div className="w-9 h-9 rounded-lg bg-[#E2ECE5] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#2A5C45] group-hover:text-white text-[#0F2D24] transition-colors">
                          <Sprout className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-semibold text-[#0F2D24] group-hover:text-[#2A5C45] truncate">
                            {cat.name}
                          </div>
                          <div className="text-[11px] text-[#536259] line-clamp-1 font-normal mt-0.5">
                            {cat.shortDesc}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E5E9E2] flex items-center justify-between bg-[#F4EFE6]/70 p-3 rounded-xl">
                    <span className="text-xs text-[#536259]">
                      Need custom root-balled mature specimens or avenue trees?
                    </span>
                    <button
                      onClick={() => {
                        closeMenus();
                        onOpenQuoteModal('Wholesale Plant Enquiry');
                      }}
                      className="text-xs font-semibold text-[#0F2D24] hover:text-[#2A5C45] flex items-center gap-1 underline underline-offset-2"
                    >
                      <span>Inquire Variety</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* 2. Wholesale Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => handleMouseEnter('wholesale')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'wholesale' ? null : 'wholesale')}
                className={`flex items-center gap-1 px-3 py-2 rounded-xl transition-colors duration-150 ${
                  activeDropdown === 'wholesale'
                    ? 'bg-[#0F2D24]/10 text-[#0F2D24] font-semibold'
                    : 'text-[#2A3831] hover:text-[#0F2D24] hover:bg-[#0F2D24]/5'
                }`}
                aria-expanded={activeDropdown === 'wholesale'}
              >
                <span>Wholesale</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 text-[#536259] ${activeDropdown === 'wholesale' ? 'rotate-180 text-[#0F2D24]' : ''}`} />
              </button>

              {activeDropdown === 'wholesale' && (
                <div 
                  className="absolute top-full left-0 mt-3 w-[460px] glass-mega-menu p-5 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
                  onMouseEnter={() => handleMouseEnter('wholesale')}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="space-y-1.5">
                    <Link
                      href="/wholesale-plants-india/"
                      onClick={closeMenus}
                      className="p-3 rounded-xl hover:bg-[#0F2D24]/5 transition-colors group flex items-start gap-3"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#E2ECE5] flex items-center justify-center shrink-0 text-[#0F2D24] group-hover:bg-[#0F2D24] group-hover:text-white transition-colors">
                        <Truck className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#0F2D24] group-hover:text-[#2A5C45]">
                          Wholesale Plants India — Main Hub
                        </div>
                        <div className="text-[11px] text-[#536259] mt-0.5">
                          Full nursery capabilities, root-balled trees, farm gate pricing, and pan-India logistics.
                        </div>
                      </div>
                    </Link>

                    <Link
                      href="/wholesale-plant-supplier-india/"
                      onClick={closeMenus}
                      className="p-3 rounded-xl hover:bg-[#0F2D24]/5 transition-colors group flex items-start gap-3"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#E2ECE5] flex items-center justify-center shrink-0 text-[#0F2D24] group-hover:bg-[#0F2D24] group-hover:text-white transition-colors">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#0F2D24] group-hover:text-[#2A5C45]">
                          Wholesale Plant Supplier Standards
                        </div>
                        <div className="text-[11px] text-[#536259] mt-0.5">
                          Quality assurance, Godavari Delta silt cultivation, nursery visit guidelines, and packing specs.
                        </div>
                      </div>
                    </Link>
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-[#E5E9E2] flex items-center justify-between">
                    <span className="text-[11px] text-[#536259]">
                      Minimum bulk truckload & container inquiries
                    </span>
                    <button
                      onClick={() => {
                        closeMenus();
                        onOpenQuoteModal('Wholesale Supply');
                      }}
                      className="text-xs font-semibold text-[#0F2D24] hover:text-[#2A5C45] flex items-center gap-1"
                    >
                      <span>Request Quote</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* 3. Industries Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => handleMouseEnter('industries')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'industries' ? null : 'industries')}
                className={`flex items-center gap-1 px-3 py-2 rounded-xl transition-colors duration-150 ${
                  activeDropdown === 'industries'
                    ? 'bg-[#0F2D24]/10 text-[#0F2D24] font-semibold'
                    : 'text-[#2A3831] hover:text-[#0F2D24] hover:bg-[#0F2D24]/5'
                }`}
                aria-expanded={activeDropdown === 'industries'}
              >
                <span>Industries</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 text-[#536259] ${activeDropdown === 'industries' ? 'rotate-180 text-[#0F2D24]' : ''}`} />
              </button>

              {activeDropdown === 'industries' && (
                <div 
                  className="absolute top-full left-0 mt-3 w-[480px] glass-mega-menu p-5 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
                  onMouseEnter={() => handleMouseEnter('industries')}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="text-xs font-semibold tracking-wider uppercase text-[#0F2D24] pb-2.5 mb-2 border-b border-[#E5E9E2]">
                    Dedicated Project Solutions
                  </div>

                  <div className="space-y-1">
                    {topIndustries.map((ind) => (
                      <Link
                        key={ind.id}
                        href={ind.path}
                        onClick={closeMenus}
                        className="p-2 rounded-lg hover:bg-[#0F2D24]/5 transition-colors group flex items-start gap-2.5"
                      >
                        <Building2 className="w-4 h-4 text-[#2A5C45] shrink-0 mt-0.5 group-hover:text-[#0F2D24]" />
                        <div>
                          <div className="text-xs font-semibold text-[#0F2D24] group-hover:text-[#2A5C45]">
                            {ind.title}
                          </div>
                          <div className="text-[11px] text-[#536259] line-clamp-1">
                            {ind.shortDescription}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 4. Locations Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => handleMouseEnter('locations')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'locations' ? null : 'locations')}
                className={`flex items-center gap-1 px-3 py-2 rounded-xl transition-colors duration-150 ${
                  activeDropdown === 'locations'
                    ? 'bg-[#0F2D24]/10 text-[#0F2D24] font-semibold'
                    : 'text-[#2A3831] hover:text-[#0F2D24] hover:bg-[#0F2D24]/5'
                }`}
                aria-expanded={activeDropdown === 'locations'}
              >
                <span>Locations</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 text-[#536259] ${activeDropdown === 'locations' ? 'rotate-180 text-[#0F2D24]' : ''}`} />
              </button>

              {activeDropdown === 'locations' && (
                <div 
                  className="absolute top-full left-0 mt-3 w-[460px] glass-mega-menu p-5 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
                  onMouseEnter={() => handleMouseEnter('locations')}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#E5E9E2]">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#2A5C45]" />
                      <span className="text-xs font-semibold tracking-wider uppercase text-[#0F2D24]">
                        Pan-India Delivery Hubs
                      </span>
                    </div>
                    <Link
                      href="/locations/"
                      onClick={closeMenus}
                      className="text-xs font-medium text-[#2A5C45] hover:text-[#0F2D24] flex items-center gap-1"
                    >
                      <span>All 28+ States</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {primaryCities.map((city) => (
                      <Link
                        key={city.slug}
                        href={city.path}
                        onClick={closeMenus}
                        className="px-2.5 py-1.5 rounded-lg hover:bg-[#0F2D24]/5 transition-colors group flex items-center justify-between"
                      >
                        <span className="text-xs font-medium text-[#0F2D24] group-hover:text-[#2A5C45]">
                          {city.cityName}
                        </span>
                        <span className="text-[10px] text-[#536259]">
                          {city.state}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 5. Resources Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => handleMouseEnter('resources')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'resources' ? null : 'resources')}
                className={`flex items-center gap-1 px-3 py-2 rounded-xl transition-colors duration-150 ${
                  activeDropdown === 'resources'
                    ? 'bg-[#0F2D24]/10 text-[#0F2D24] font-semibold'
                    : 'text-[#2A3831] hover:text-[#0F2D24] hover:bg-[#0F2D24]/5'
                }`}
                aria-expanded={activeDropdown === 'resources'}
              >
                <span>Resources</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 text-[#536259] ${activeDropdown === 'resources' ? 'rotate-180 text-[#0F2D24]' : ''}`} />
              </button>

              {activeDropdown === 'resources' && (
                <div 
                  className="absolute top-full left-0 mt-3 w-[400px] glass-mega-menu p-5 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
                  onMouseEnter={() => handleMouseEnter('resources')}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="space-y-1.5">
                    <Link
                      href="/blog/"
                      onClick={closeMenus}
                      className="p-2.5 rounded-xl hover:bg-[#0F2D24]/5 transition-colors group flex items-start gap-3"
                    >
                      <BookOpen className="w-4 h-4 text-[#2A5C45] shrink-0 mt-0.5 group-hover:text-[#0F2D24]" />
                      <div>
                        <div className="text-xs font-bold text-[#0F2D24] group-hover:text-[#2A5C45]">
                          Nursery Blog & Field Guides
                        </div>
                        <div className="text-[11px] text-[#536259]">
                          Horticulture insights, species identification, and landscape specs.
                        </div>
                      </div>
                    </Link>

                    <Link
                      href="/blog/wholesale-plants-india-buyers-guide/"
                      onClick={closeMenus}
                      className="p-2.5 rounded-xl hover:bg-[#0F2D24]/5 transition-colors group flex items-start gap-3"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#2A5C45] shrink-0 mt-0.5 group-hover:text-[#0F2D24]" />
                      <div>
                        <div className="text-xs font-bold text-[#0F2D24] group-hover:text-[#2A5C45]">
                          Wholesale Buyer's Handbook
                        </div>
                        <div className="text-[11px] text-[#536259]">
                          How to calculate quantities, inspect root balls, and arrange logistics.
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* 6. About Link */}
            <Link
              href="/about/"
              onClick={closeMenus}
              className={`px-3 py-2 rounded-xl transition-colors duration-150 ${
                currentPath === '/about/'
                  ? 'bg-[#0F2D24]/10 text-[#0F2D24] font-semibold'
                  : 'text-[#2A3831] hover:text-[#0F2D24] hover:bg-[#0F2D24]/5'
              }`}
            >
              About
            </Link>
          </nav>

          {/* Zone 3: Actions & WhatsApp (Desktop Single-Line CTAs) */}
          <div className="hidden xl:flex items-center gap-2.5 shrink-0">
            {/* WhatsApp Icon CTA */}
            <a
              href={NURSERY_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Direct WhatsApp Message"
              title="Chat with Nursery Sales on WhatsApp"
              className="w-10 h-10 rounded-full flex items-center justify-center bg-[#25D366]/15 hover:bg-[#25D366] text-[#0C6E3B] hover:text-white transition-all duration-200 border border-[#25D366]/30 shadow-xs"
            >
              <MessageCircle className="w-4.5 h-4.5 fill-current" />
            </a>

            {/* Direct Phone Quick Dial */}
            <a
              href={`tel:${NURSERY_CONTACT.primaryPhone}`}
              title="Call Nursery: +91 9866594908"
              aria-label="Call Nursery"
              className="w-10 h-10 rounded-full flex items-center justify-center bg-[#0F2D24]/5 hover:bg-[#0F2D24]/10 text-[#0F2D24] transition-all duration-200 border border-[#0F2D24]/15"
            >
              <PhoneCall className="w-4 h-4 text-[#0F2D24]" />
            </a>

            {/* Contrasting Forest Green Bulk Quote CTA Button */}
            <button
              type="button"
              onClick={() => onOpenQuoteModal()}
              className="inline-flex items-center gap-1.5 bg-[#0F2D24] text-white hover:bg-[#184236] px-4.5 py-2.5 rounded-full font-medium text-xs tracking-wide shadow-sm transition-all duration-200 hover:shadow-md transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Request Bulk Quote</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#B86B45]" />
            </button>
          </div>

          {/* Zone 4: Mobile & Tablet Compact View [LOGO] [WhatsApp] [MENU] */}
          <div className="flex xl:hidden items-center gap-2">
            <a
              href={NURSERY_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Direct WhatsApp Message"
              className="w-9 h-9 rounded-full flex items-center justify-center bg-[#25D366]/15 text-[#0C6E3B] border border-[#25D366]/30"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#0F2D24] hover:bg-[#0F2D24]/10 transition-colors"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </header>
      </div>

      {/* Mobile Overlay Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 xl:hidden">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
            onClick={closeMenus} 
          />

          {/* Drawer Content */}
          <div className="fixed inset-y-0 right-0 max-w-sm w-full bg-[#FAF8F5] shadow-2xl p-6 overflow-y-auto flex flex-col justify-between z-50">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E5E9E2]">
                <Logo variant="light" showSubtitle={false} />
                <button
                  onClick={closeMenus}
                  className="p-2 rounded-xl text-[#0F2D24] hover:bg-[#0F2D24]/10"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="py-5 space-y-4">
                <div>
                  <div className="text-[11px] font-bold tracking-wider uppercase text-[#B86B45] mb-2">
                    Plants & Nursery
                  </div>
                  <div className="space-y-1 pl-2">
                    <Link
                      href="/plant-categories/"
                      onClick={closeMenus}
                      className="block py-1.5 text-sm font-medium text-[#14201A] hover:text-[#2A5C45]"
                    >
                      All Plant Categories (13)
                    </Link>
                    <Link
                      href="/wholesale-palm-trees/"
                      onClick={closeMenus}
                      className="block py-1.5 text-sm text-[#536259] hover:text-[#0F2D24]"
                    >
                      Royal & Landscape Palms
                    </Link>
                    <Link
                      href="/wholesale-avenue-trees/"
                      onClick={closeMenus}
                      className="block py-1.5 text-sm text-[#536259] hover:text-[#0F2D24]"
                    >
                      Avenue & Canopy Trees
                    </Link>
                    <Link
                      href="/wholesale-fruit-plants/"
                      onClick={closeMenus}
                      className="block py-1.5 text-sm text-[#536259] hover:text-[#0F2D24]"
                    >
                      Commercial Fruit Grafts
                    </Link>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-bold tracking-wider uppercase text-[#B86B45] mb-2">
                    Wholesale Supply
                  </div>
                  <div className="space-y-1 pl-2">
                    <Link
                      href="/wholesale-plants-india/"
                      onClick={closeMenus}
                      className="block py-1.5 text-sm font-medium text-[#14201A] hover:text-[#2A5C45]"
                    >
                      Wholesale Supply Program
                    </Link>
                    <Link
                      href="/wholesale-plant-supplier-india/"
                      onClick={closeMenus}
                      className="block py-1.5 text-sm text-[#536259] hover:text-[#0F2D24]"
                    >
                      Supplier Capabilities
                    </Link>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-bold tracking-wider uppercase text-[#B86B45] mb-2">
                    Industries & Projects
                  </div>
                  <div className="space-y-1 pl-2">
                    <Link
                      href="/bulk-plants-for-landscaping-projects/"
                      onClick={closeMenus}
                      className="block py-1.5 text-sm text-[#536259] hover:text-[#0F2D24]"
                    >
                      Landscape Contractors
                    </Link>
                    <Link
                      href="/plant-supply-for-resorts/"
                      onClick={closeMenus}
                      className="block py-1.5 text-sm text-[#536259] hover:text-[#0F2D24]"
                    >
                      Resorts & Luxury Estates
                    </Link>
                    <Link
                      href="/plant-supply-for-builders/"
                      onClick={closeMenus}
                      className="block py-1.5 text-sm text-[#536259] hover:text-[#0F2D24]"
                    >
                      Builders & Developers
                    </Link>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-bold tracking-wider uppercase text-[#B86B45] mb-2">
                    Company & Locations
                  </div>
                  <div className="space-y-1 pl-2">
                    <Link
                      href="/locations/"
                      onClick={closeMenus}
                      className="block py-1.5 text-sm text-[#536259] hover:text-[#0F2D24]"
                    >
                      Pan-India State Directory
                    </Link>
                    <Link
                      href="/about/"
                      onClick={closeMenus}
                      className="block py-1.5 text-sm text-[#536259] hover:text-[#0F2D24]"
                    >
                      Our 25-Year Kadiyam Legacy
                    </Link>
                    <Link
                      href="/blog/"
                      onClick={closeMenus}
                      className="block py-1.5 text-sm text-[#536259] hover:text-[#0F2D24]"
                    >
                      Horticulture Blog
                    </Link>
                    <Link
                      href="/contact/"
                      onClick={closeMenus}
                      className="block py-1.5 text-sm text-[#536259] hover:text-[#0F2D24]"
                    >
                      Contact & Visit Nursery
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-[#E5E9E2] space-y-2.5">
              <button
                onClick={() => {
                  closeMenus();
                  onOpenQuoteModal();
                }}
                className="w-full btn-primary py-3 justify-center text-sm"
              >
                <span>Request a Bulk Quote</span>
                <ArrowUpRight className="w-4 h-4 text-[#B86B45]" />
              </button>

              <a
                href={NURSERY_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn-whatsapp py-3 justify-center text-sm"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Chat on WhatsApp</span>
              </a>

              <div className="text-center pt-2">
                <a
                  href={`tel:${NURSERY_CONTACT.primaryPhone}`}
                  className="text-xs font-mono text-[#536259] hover:text-[#0F2D24]"
                >
                  Call: +91 9866594908 / 8688645451
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
