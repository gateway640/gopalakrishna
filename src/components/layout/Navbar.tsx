import React, { useState, useEffect, useRef } from 'react';
import { Logo } from '../common/Logo';
import { NURSERY_CONTACT } from '../../data/nurseryData';
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Search,
  MessageCircle,
  Phone,
  MapPin,
} from 'lucide-react';
import { Link, useRouter } from '../../context/RouterContext';
import { PlantSearchModal } from '../modals/PlantSearchModal';

interface NavbarProps {
  onOpenQuoteModal: (topic?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuoteModal }) => {
  const { currentPath } = useRouter();
  const [activeDropdown, setActiveDropdown] = useState<'wholesale' | 'plants' | 'services' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const [mobileAccordion, setMobileAccordion] = useState<{
    wholesale: boolean;
    plants: boolean;
    services: boolean;
  }>({
    wholesale: false,
    plants: false,
    services: false,
  });

  const navRef = useRef<HTMLElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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

  const openMenu = (menu: 'wholesale' | 'plants' | 'services') => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(menu);
  };

  const scheduleCloseMenu = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 170);
  };

  const closeAll = () => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  };

  const wholesaleLinks = [
    {
      title: 'Wholesale Plant Nursery India',
      path: '/wholesale-plant-nursery-india/',
      desc: 'Direct farm-gate bulk supply & BOQ procurement',
    },
    {
      title: 'Wholesale Price & Rate Guide',
      path: '/wholesale-price-list/',
      desc: 'Bag sizes, caliper grades, truck capacity & estimator',
    },
    {
      title: 'Kadiyam Wholesale Plants',
      path: '/kadiyam-wholesale-plants/',
      desc: 'Direct Veeravaram farm blocks & batch tagging',
    },
    {
      title: 'Buy Bulk Plants Online India',
      path: '/buy-bulk-plants-online-india/',
      desc: 'Live video verification & Pan-India FTL/PTL dispatch',
    },
    {
      title: 'Commercial Sector Solutions',
      path: '/wholesale-plants-india/',
      desc: 'Builders, resorts, highways & CPCB greenbelts',
    },
    {
      title: 'Reseller & Retail Nursery Supply',
      path: '/wholesale-plant-supplier-india/',
      desc: 'B2B partner sourcing for garden centers across India',
    },
  ];

  const plantLinks = [
    { name: 'Landscaping Plants', slug: 'wholesale-landscaping-plants' },
    { name: 'Fruit Plants & Grafts', slug: 'wholesale-fruit-plants' },
    { name: 'Flowering Plants', slug: 'wholesale-flowering-plants' },
    { name: 'Avenue & Shade Trees', slug: 'wholesale-avenue-trees' },
    { name: 'Ornamental Foliage', slug: 'wholesale-ornamental-plants' },
    { name: 'Indoor Plants', slug: 'wholesale-indoor-plants' },
    { name: 'Outdoor Plants', slug: 'wholesale-outdoor-plants' },
    { name: 'Palms & Cycads', slug: 'wholesale-palm-plants' },
    { name: 'Bamboo Plants', slug: 'wholesale-bamboo-plants' },
    { name: 'Medicinal Plants', slug: 'wholesale-medicinal-plants' },
    { name: 'Bonsai & Topiary', slug: 'wholesale-bonsai-topiary' },
    { name: 'Aquatic & Succulents', slug: 'wholesale-cacti-succulents' },
  ];

  const serviceLinks = [
    {
      title: 'Garden Plants & Spacing Calculator',
      path: '/garden-plants/',
      desc: 'Home garden guide + acreage & compound plant estimator',
    },
    {
      title: 'Wholesale Plant Supply',
      path: '/wholesale-plant-nursery-india/',
      desc: 'Farm-gate bulk rates & pan-India truckloads',
    },
    {
      title: 'Plants for Landscaping Projects',
      path: '/bulk-plants-for-landscaping-projects/',
      desc: 'BOQ plant curation for architects & contractors',
    },
    {
      title: 'Home, Villa & Terrace Gardens',
      path: '/home-terrace-garden-plants/',
      desc: 'Fruit grafts, puja flowers & shade indoor houseplants',
    },
    {
      title: 'Hotels & Resort Landscapes',
      path: '/plant-supply-for-resorts/',
      desc: 'Mature palms, bamboo screens & fragrant borders',
    },
    {
      title: 'Visakhapatnam (Vizag) Nursery',
      path: '/wholesale-plants-india/andhra-pradesh/visakhapatnam/',
      desc: 'Garden, coastal palm & bulk plants (+91 70136 81229)',
    },
    {
      title: 'Srikakulam Nursery Supply',
      path: '/wholesale-plants-india/andhra-pradesh/srikakulam/',
      desc: 'Fruit grafts, home garden & NH-16 delivery',
    },
    {
      title: 'All Delivery Locations & States',
      path: '/locations/',
      desc: 'Dedicated highway corridors across 28+ states',
    },
  ];

  const navLinkClass = (active: boolean) =>
    `relative px-3.5 py-1.5 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 rounded-full liquid-glass-text ${
      active
        ? 'text-white font-semibold bg-white/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.42)]'
        : 'text-[#FAF8F4] hover:text-white hover:bg-white/10'
    }`;

  return (
    <>
      {/* Liquid Glass Dynamic Island Floating Header */}
      <header
        ref={navRef}
        className={`fixed left-0 right-0 z-40 flex justify-center px-3 sm:px-5 pointer-events-none transition-all duration-500 ${
          isScrolled ? 'top-2.5 sm:top-3' : 'top-3.5 sm:top-5'
        }`}
      >
        <div
          className={`pointer-events-auto relative flex items-center justify-between rounded-full liquid-glass-island ${
            isScrolled
              ? 'liquid-glass-island-scrolled w-full max-w-[1150px] h-[56px] sm:h-[60px] px-2.5 sm:px-3.5'
              : 'w-full max-w-[1230px] h-[62px] sm:h-[68px] px-3 sm:px-4'
          }`}
        >
          {/* Curved Top Meniscus Specular Highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-[1px] h-[46%] rounded-t-full liquid-glass-meniscus"
          />

          {/* Subtle Bottom Refracted Rim Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 bottom-0 h-[1px] liquid-glass-bottom-rim"
          />

          {/* Left: Exact Brand Logo */}
          <Link
            href="/"
            onClick={closeAll}
            className="relative z-10 flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC07A] rounded-full pl-0.5"
            aria-label="Kadiyam Plants Nursery Homepage"
          >
            <Logo
              variant="dark"
              size={isScrolled ? 'sm' : 'md'}
              showSubtitle={false}
            />
          </Link>

          {/* Center: Clean Typographic Liquid Glass Navigation (Desktop XL+) */}
          <nav
            aria-label="Primary Navigation"
            className="relative z-10 hidden xl:flex items-center gap-1 px-2 py-1"
          >
            <Link href="/" onClick={closeAll} className={navLinkClass(currentPath === '/')}>
              <span>Home</span>
              {currentPath === '/' && (
                <span className="absolute bottom-1 left-3.5 right-3.5 h-[2px] rounded-full bg-[#DFC07A]" />
              )}
            </Link>

            <Link
              href="/about/"
              onClick={closeAll}
              className={navLinkClass(currentPath === '/about/')}
            >
              <span>About</span>
              {currentPath === '/about/' && (
                <span className="absolute bottom-1 left-3.5 right-3.5 h-[2px] rounded-full bg-[#DFC07A]" />
              )}
            </Link>

            {/* Wholesale Dropdown Trigger */}
            <div
              className="relative"
              onMouseEnter={() => openMenu('wholesale')}
              onMouseLeave={scheduleCloseMenu}
            >
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'wholesale' ? null : 'wholesale')}
                className={`flex items-center gap-1 cursor-pointer ${navLinkClass(
                  activeDropdown === 'wholesale' ||
                    currentPath === '/wholesale-plant-nursery-india/' ||
                    currentPath === '/wholesale-price-list/' ||
                    currentPath === '/wholesale-plants-india/' ||
                    currentPath === '/wholesale-plant-supplier-india/' ||
                    currentPath === '/kadiyam-wholesale-plants/' ||
                    currentPath === '/buy-bulk-plants-online-india/'
                )}`}
                aria-expanded={activeDropdown === 'wholesale'}
              >
                <span>Wholesale</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeDropdown === 'wholesale' ? 'rotate-180 text-[#DFC07A]' : 'opacity-85'
                  }`}
                />
              </button>

              {activeDropdown === 'wholesale' && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-3.5 w-[440px] liquid-glass-dropdown text-[#1C241E] rounded-3xl p-5 z-50"
                  onMouseEnter={() => openMenu('wholesale')}
                  onMouseLeave={scheduleCloseMenu}
                >
                  <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#122B22]/12">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4F8A2C]">
                      Direct Farm-Gate Wholesale
                    </span>
                    <Link
                      href="/wholesale-price-list/"
                      onClick={closeAll}
                      className="text-xs font-semibold text-[#D95D24] hover:underline"
                    >
                      Rate &amp; Size Guide →
                    </Link>
                  </div>
                  <div className="space-y-1">
                    {wholesaleLinks.map((item) => (
                      <Link
                        key={item.path}
                        href={item.path}
                        onClick={closeAll}
                        className="block p-2.5 rounded-xl hover:bg-[#122B22]/8 transition-colors group"
                      >
                        <div className="text-sm font-semibold text-[#122B22] group-hover:text-[#D95D24] transition-colors">
                          {item.title}
                        </div>
                        <div className="text-xs text-[#515E55] mt-0.5">{item.desc}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Plants Dropdown Trigger */}
            <div
              className="relative"
              onMouseEnter={() => openMenu('plants')}
              onMouseLeave={scheduleCloseMenu}
            >
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'plants' ? null : 'plants')}
                className={`flex items-center gap-1 cursor-pointer ${navLinkClass(
                  activeDropdown === 'plants' ||
                    currentPath === '/plant-catalogue/' ||
                    (currentPath.startsWith('/wholesale-') && !currentPath.includes('nursery'))
                )}`}
                aria-expanded={activeDropdown === 'plants'}
              >
                <span>Plants</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeDropdown === 'plants' ? 'rotate-180 text-[#DFC07A]' : 'opacity-85'
                  }`}
                />
              </button>

              {activeDropdown === 'plants' && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-3.5 w-[620px] liquid-glass-dropdown text-[#1C241E] rounded-3xl p-6 z-50"
                  onMouseEnter={() => openMenu('plants')}
                  onMouseLeave={scheduleCloseMenu}
                >
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#122B22]/12">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4F8A2C]">
                        500+ Grown Varieties · Kadiyam
                      </span>
                      <div className="font-serif-editorial text-lg font-semibold text-[#122B22]">
                        Plant Categories &amp; Wholesale Catalogue
                      </div>
                    </div>
                    <Link
                      href="/plant-catalogue/"
                      onClick={closeAll}
                      className="text-xs font-semibold text-[#122B22] hover:text-[#D95D24] inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#122B22]/6 hover:bg-[#122B22]/12 transition-colors"
                    >
                      <span>View All Plants</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                    {plantLinks.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/${cat.slug}/`}
                        onClick={closeAll}
                        className="px-3 py-2 rounded-xl text-sm font-medium text-[#1C241E] hover:bg-[#122B22]/8 hover:text-[#122B22] transition-colors flex items-center justify-between group"
                      >
                        <span>{cat.name}</span>
                        <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#4F8A2C] transition-opacity" />
                      </Link>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#122B22]/12 flex items-center justify-between">
                    <span className="text-xs text-[#515E55]">
                      Need a custom plant BOQ quotation?
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        closeAll();
                        onOpenQuoteModal('Plant Catalogue');
                      }}
                      className="text-xs font-semibold text-[#D95D24] hover:underline cursor-pointer"
                    >
                      Request Bulk Quote →
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Services Dropdown Trigger */}
            <div
              className="relative"
              onMouseEnter={() => openMenu('services')}
              onMouseLeave={scheduleCloseMenu}
            >
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'services' ? null : 'services')}
                className={`flex items-center gap-1 cursor-pointer ${navLinkClass(
                  activeDropdown === 'services' ||
                    currentPath.includes('/wholesale-plant') ||
                    currentPath.includes('/plant-supply-') ||
                    currentPath === '/locations/'
                )}`}
                aria-expanded={activeDropdown === 'services'}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeDropdown === 'services' ? 'rotate-180 text-[#DFC07A]' : 'opacity-85'
                  }`}
                />
              </button>

              {activeDropdown === 'services' && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-3.5 w-[420px] liquid-glass-dropdown text-[#1C241E] rounded-3xl p-5 z-50"
                  onMouseEnter={() => openMenu('services')}
                  onMouseLeave={scheduleCloseMenu}
                >
                  <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#122B22]/12">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4F8A2C]">
                      Horticultural Services
                    </span>
                    <Link
                      href="/services/"
                      onClick={closeAll}
                      className="text-xs font-medium text-[#122B22] hover:text-[#D95D24]"
                    >
                      All Services →
                    </Link>
                  </div>
                  <div className="space-y-1">
                    {serviceLinks.map((item) => (
                      <Link
                        key={item.path}
                        href={item.path}
                        onClick={closeAll}
                        className="block p-2.5 rounded-xl hover:bg-[#122B22]/8 transition-colors group"
                      >
                        <div className="text-sm font-semibold text-[#122B22] group-hover:text-[#D95D24] transition-colors">
                          {item.title}
                        </div>
                        <div className="text-xs text-[#515E55] mt-0.5">{item.desc}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/blog/"
              onClick={closeAll}
              className={navLinkClass(currentPath.startsWith('/blog/'))}
            >
              <span>Blog</span>
              {currentPath.startsWith('/blog/') && (
                <span className="absolute bottom-1 left-3.5 right-3.5 h-[2px] rounded-full bg-[#DFC07A]" />
              )}
            </Link>

            <Link
              href="/contact/"
              onClick={closeAll}
              className={navLinkClass(currentPath === '/contact/')}
            >
              <span>Contact</span>
              {currentPath === '/contact/' && (
                <span className="absolute bottom-1 left-3.5 right-3.5 h-[2px] rounded-full bg-[#DFC07A]" />
              )}
            </Link>
          </nav>

          {/* Right: Liquid Glass Action Controls (Desktop XL+) */}
          <div className="relative z-10 hidden xl:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchModalOpen(true)}
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#FAF8F4] liquid-glass-control transition-all cursor-pointer"
              aria-label="Search plant varieties"
              title="Search Plant Catalogue"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onOpenQuoteModal('Liquid Glass Quote')}
              className="inline-flex items-center gap-1.5 px-4 h-9 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 text-[#FAF8F4] liquid-glass-control transition-all cursor-pointer"
            >
              <span>Bulk Quote</span>
            </button>

            <a
              href={NURSERY_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 h-9 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 bg-gradient-to-b from-[#2E8B34] to-[#1B5E20] hover:from-[#359D3C] hover:to-[#1F6B25] text-white border border-white/35 shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.48),0_4px_12px_rgba(0,0,0,0.28)] transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Compact Liquid Glass Island Controls (< XL Viewports) */}
          <div className="relative z-10 flex xl:hidden items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchModalOpen(true)}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#FAF8F4] liquid-glass-control transition-colors cursor-pointer"
              aria-label="Search plants"
            >
              <Search className="w-4 h-4" />
            </button>

            <a
              href={NURSERY_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex items-center gap-1.5 px-3 h-9 sm:h-10 rounded-full bg-gradient-to-b from-[#2E8B34] to-[#1B5E20] text-white border border-white/35 text-xs font-semibold shadow-[inset_0_1px_1px_rgba(255,255,255,0.42)] transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#FAF8F4] liquid-glass-control transition-colors cursor-pointer"
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Liquid Glass Slide-Out Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 xl:hidden">
          <div
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            onClick={closeAll}
          />
          <div className="fixed inset-y-3 right-3 w-[calc(100%-1.5rem)] max-w-sm liquid-glass-dropdown text-[#1C241E] rounded-3xl p-6 overflow-y-auto flex flex-col justify-between z-50">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#122B22]/12">
                <Logo variant="light" size="md" showSubtitle={false} />
                <button
                  type="button"
                  onClick={closeAll}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-[#1C241E] bg-[#122B22]/6 hover:bg-[#122B22]/12"
                  aria-label="Close Navigation Menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-4 space-y-1 text-[15px]">
                <Link
                  href="/"
                  onClick={closeAll}
                  className="flex items-center min-h-[44px] px-3.5 rounded-xl font-medium hover:bg-[#122B22]/6"
                >
                  Home
                </Link>
                <Link
                  href="/about/"
                  onClick={closeAll}
                  className="flex items-center min-h-[44px] px-3.5 rounded-xl font-medium hover:bg-[#122B22]/6"
                >
                  About the Nursery
                </Link>

                {/* Mobile Accordion: Wholesale */}
                <div className="border-t border-[#122B22]/12 py-1 mt-1">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion((prev) => ({ ...prev, wholesale: !prev.wholesale }))
                    }
                    className="w-full min-h-[44px] px-3.5 rounded-xl font-semibold text-[#122B22] flex items-center justify-between"
                  >
                    <span>Wholesale Supply &amp; Rates</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileAccordion.wholesale ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileAccordion.wholesale && (
                    <div className="pl-4 pr-2 pb-2 space-y-1 text-sm text-[#515E55]">
                      {wholesaleLinks.map((item) => (
                        <Link
                          key={item.path}
                          href={item.path}
                          onClick={closeAll}
                          className="flex items-center min-h-[40px] hover:text-[#122B22]"
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Mobile Accordion: Plants */}
                <div className="border-y border-[#122B22]/12 py-1 my-1">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion((prev) => ({ ...prev, plants: !prev.plants }))
                    }
                    className="w-full min-h-[44px] px-3.5 rounded-xl font-semibold text-[#122B22] flex items-center justify-between"
                  >
                    <span>Plant Categories</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileAccordion.plants ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileAccordion.plants && (
                    <div className="pl-4 pr-2 pb-2 space-y-1 text-sm text-[#515E55]">
                      <Link
                        href="/plant-catalogue/"
                        onClick={closeAll}
                        className="flex items-center min-h-[40px] font-semibold text-[#4F8A2C]"
                      >
                        Browse All Plant Categories →
                      </Link>
                      {plantLinks.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/${cat.slug}/`}
                          onClick={closeAll}
                          className="flex items-center min-h-[40px] hover:text-[#122B22]"
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Mobile Accordion: Services */}
                <div className="border-b border-[#122B22]/12 py-1 mb-1">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion((prev) => ({ ...prev, services: !prev.services }))
                    }
                    className="w-full min-h-[44px] px-3.5 rounded-xl font-semibold text-[#122B22] flex items-center justify-between"
                  >
                    <span>Services &amp; Locations</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileAccordion.services ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileAccordion.services && (
                    <div className="pl-4 pr-2 pb-2 space-y-1 text-sm text-[#515E55]">
                      {serviceLinks.map((item) => (
                        <Link
                          key={item.path}
                          href={item.path}
                          onClick={closeAll}
                          className="flex items-center min-h-[40px] hover:text-[#122B22]"
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  href="/#gallery"
                  onClick={closeAll}
                  className="flex items-center min-h-[44px] px-3.5 rounded-xl font-medium hover:bg-[#122B22]/6"
                >
                  Nursery Gallery
                </Link>
                <Link
                  href="/blog/"
                  onClick={closeAll}
                  className="flex items-center min-h-[44px] px-3.5 rounded-xl font-medium hover:bg-[#122B22]/6"
                >
                  Blog &amp; Wholesale Guides
                </Link>
                <Link
                  href="/contact/"
                  onClick={closeAll}
                  className="flex items-center min-h-[44px] px-3.5 rounded-xl font-medium hover:bg-[#122B22]/6"
                >
                  Contact
                </Link>
              </div>
            </div>

            {/* Bottom Contact & Quote Drawer Actions */}
            <div className="pt-4 border-t border-[#122B22]/12 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  closeAll();
                  onOpenQuoteModal();
                }}
                className="btn-primary w-full rounded-full"
              >
                <span>Request Bulk Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={NURSERY_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full rounded-full"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Nursery Desk</span>
              </a>

              <div className="pt-2 space-y-1 text-center text-xs text-[#515E55]">
                <div className="flex items-center justify-center gap-3">
                  <a
                    href={`tel:${NURSERY_CONTACT.primaryPhone}`}
                    className="inline-flex items-center gap-1 hover:text-[#122B22] font-medium"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#4F8A2C]" />
                    <span>+91 86886 45451</span>
                  </a>
                  <Link
                    href="/locations/"
                    onClick={closeAll}
                    className="inline-flex items-center gap-1 hover:text-[#122B22]"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#D95D24]" />
                    <span>Kadiyam, AP</span>
                  </Link>
                </div>
                <div>
                  <a
                    href={`tel:${NURSERY_CONTACT.visakhapatnamRawPhone}`}
                    className="inline-flex items-center gap-1 text-[11px] text-[#122B22] hover:text-[#D95D24] font-semibold"
                  >
                    <span>Visakhapatnam Region: {NURSERY_CONTACT.visakhapatnamPhone}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <PlantSearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
      />
    </>
  );
};
