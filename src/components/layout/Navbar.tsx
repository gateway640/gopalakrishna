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
  const [activeDropdown, setActiveDropdown] = useState<'plants' | 'services' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const [mobileAccordion, setMobileAccordion] = useState<{
    plants: boolean;
    services: boolean;
  }>({
    plants: false,
    services: false,
  });

  const navRef = useRef<HTMLElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isHomePage = currentPath === '/';
  const useLightText = isHomePage && !isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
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

  const openMenu = (menu: 'plants' | 'services') => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(menu);
  };

  const scheduleCloseMenu = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 160);
  };

  const closeAll = () => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  };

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
    { title: 'Wholesale Plant Supply', path: '/wholesale-plant-nursery-india/', desc: 'Farm-gate bulk rates & pan-India truckloads' },
    { title: 'Plants for Landscaping Projects', path: '/bulk-plants-for-landscaping-projects/', desc: 'BOQ plant curation for architects & contractors' },
    { title: 'Hotels & Resort Landscapes', path: '/plant-supply-for-resorts/', desc: 'Mature palms, bamboo screens & fragrant borders' },
    { title: 'Builders & Townships', path: '/plant-supply-for-builders/', desc: 'Direct boulevard & residential park greenery' },
    { title: 'All Delivery Locations', path: '/locations/', desc: 'Dedicated highway corridors across 28+ states' },
  ];

  const linkBaseClass = (active: boolean) =>
    `relative px-3 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors rounded-md ${
      useLightText
        ? active
          ? 'text-white font-semibold'
          : 'text-[#FAF8F4]/90 hover:text-white hover:bg-white/10'
        : active
        ? 'text-[#122B22] font-semibold'
        : 'text-[#1C241E]/80 hover:text-[#122B22] hover:bg-[#122B22]/5'
    }`;

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          useLightText
            ? 'bg-gradient-to-b from-[#0B1D16]/80 via-[#0B1D16]/40 to-transparent text-[#FAF8F4]'
            : 'bg-[#FAF8F4]/95 backdrop-blur-md text-[#122B22] border-b border-[#E3DFD4] shadow-xs'
        }`}
      >
        <div
          className={`max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-all duration-300 ${
            useLightText ? 'h-20' : 'h-16 sm:h-[68px]'
          }`}
        >
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={closeAll}
            className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F8A2C] rounded-md"
            aria-label="Kadiyam Plants Nursery Homepage"
          >
            <Logo
              variant={useLightText ? 'dark' : 'light'}
              size="md"
              showSubtitle={false}
            />
          </Link>

          {/* Desktop Navigation: Home | About | Plants | Services | Gallery | Blog | Contact */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 xl:gap-2"
          >
            <Link href="/" onClick={closeAll} className={linkBaseClass(currentPath === '/')}>
              <span>Home</span>
              {currentPath === '/' && (
                <span
                  className={`absolute bottom-1 left-3 right-3 h-[2px] rounded-full ${
                    useLightText ? 'bg-[#DFC07A]' : 'bg-[#4F8A2C]'
                  }`}
                />
              )}
            </Link>

            <Link
              href="/about/"
              onClick={closeAll}
              className={linkBaseClass(currentPath === '/about/')}
            >
              <span>About</span>
              {currentPath === '/about/' && (
                <span
                  className={`absolute bottom-1 left-3 right-3 h-[2px] rounded-full ${
                    useLightText ? 'bg-[#DFC07A]' : 'bg-[#4F8A2C]'
                  }`}
                />
              )}
            </Link>

            {/* Plants Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => openMenu('plants')}
              onMouseLeave={scheduleCloseMenu}
            >
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'plants' ? null : 'plants')}
                className={`flex items-center gap-1 cursor-pointer ${linkBaseClass(
                  activeDropdown === 'plants' ||
                    currentPath === '/plant-catalogue/' ||
                    (currentPath.startsWith('/wholesale-') && !currentPath.includes('nursery'))
                )}`}
                aria-expanded={activeDropdown === 'plants'}
              >
                <span>Plants</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeDropdown === 'plants' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {activeDropdown === 'plants' && (
                <div
                  className="absolute top-full left-0 mt-2 w-[600px] bg-[#FAF8F4] text-[#1C241E] border border-[#E3DFD4] rounded-xl shadow-2xl p-6 z-50"
                  onMouseEnter={() => openMenu('plants')}
                  onMouseLeave={scheduleCloseMenu}
                >
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E3DFD4]">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4F8A2C]">
                        500+ Grown Varieties
                      </span>
                      <div className="font-serif-editorial text-lg font-semibold text-[#122B22]">
                        Plant Categories & Wholesale Catalogue
                      </div>
                    </div>
                    <Link
                      href="/plant-catalogue/"
                      onClick={closeAll}
                      className="text-xs font-semibold text-[#122B22] hover:text-[#D95D24] inline-flex items-center gap-1"
                    >
                      <span>View All Plants</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                    {plantLinks.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/${cat.slug}/`}
                        onClick={closeAll}
                        className="px-2.5 py-2 rounded-lg text-sm font-medium text-[#1C241E] hover:bg-[#122B22]/6 hover:text-[#122B22] transition-colors flex items-center justify-between group"
                      >
                        <span>{cat.name}</span>
                        <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#4F8A2C] transition-opacity" />
                      </Link>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E3DFD4] flex items-center justify-between">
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

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => openMenu('services')}
              onMouseLeave={scheduleCloseMenu}
            >
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'services' ? null : 'services')}
                className={`flex items-center gap-1 cursor-pointer ${linkBaseClass(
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
                    activeDropdown === 'services' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {activeDropdown === 'services' && (
                <div
                  className="absolute top-full left-0 mt-2 w-[400px] bg-[#FAF8F4] text-[#1C241E] border border-[#E3DFD4] rounded-xl shadow-2xl p-5 z-50"
                  onMouseEnter={() => openMenu('services')}
                  onMouseLeave={scheduleCloseMenu}
                >
                  <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#E3DFD4]">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4F8A2C]">
                      Horticultural Services
                    </span>
                    <Link
                      href="/#services"
                      onClick={closeAll}
                      className="text-xs font-medium text-[#122B22] hover:text-[#D95D24]"
                    >
                      Overview →
                    </Link>
                  </div>
                  <div className="space-y-1">
                    {serviceLinks.map((item) => (
                      <Link
                        key={item.path}
                        href={item.path}
                        onClick={closeAll}
                        className="block p-2.5 rounded-lg hover:bg-[#122B22]/6 transition-colors group"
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
              href="/#gallery"
              onClick={closeAll}
              className={linkBaseClass(false)}
            >
              <span>Gallery</span>
            </Link>

            <Link
              href="/blog/"
              onClick={closeAll}
              className={linkBaseClass(currentPath.startsWith('/blog/'))}
            >
              <span>Blog</span>
              {currentPath.startsWith('/blog/') && (
                <span
                  className={`absolute bottom-1 left-3 right-3 h-[2px] rounded-full ${
                    useLightText ? 'bg-[#DFC07A]' : 'bg-[#4F8A2C]'
                  }`}
                />
              )}
            </Link>

            <Link
              href="/contact/"
              onClick={closeAll}
              className={linkBaseClass(currentPath === '/contact/')}
            >
              <span>Contact</span>
              {currentPath === '/contact/' && (
                <span
                  className={`absolute bottom-1 left-3 right-3 h-[2px] rounded-full ${
                    useLightText ? 'bg-[#DFC07A]' : 'bg-[#4F8A2C]'
                  }`}
                />
              )}
            </Link>
          </nav>

          {/* Desktop Action Zone: Search + WhatsApp CTA */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchModalOpen(true)}
              className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                useLightText
                  ? 'text-[#FAF8F4] hover:bg-white/15 border border-white/25'
                  : 'text-[#122B22] hover:bg-[#122B22]/8 border border-[#E3DFD4]'
              }`}
              aria-label="Search plant varieties"
              title="Search Plant Catalogue"
            >
              <Search className="w-4 h-4" />
            </button>

            <a
              href={NURSERY_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-4 h-10 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-all ${
                useLightText
                  ? 'bg-[#FAF8F4] text-[#122B22] hover:bg-white shadow-sm'
                  : 'bg-[#1B5E20] text-white hover:bg-[#144A18] shadow-xs'
              }`}
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchModalOpen(true)}
              className={`w-11 h-11 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                useLightText
                  ? 'text-[#FAF8F4] hover:bg-white/15'
                  : 'text-[#122B22] hover:bg-[#122B22]/8'
              }`}
              aria-label="Search plants"
            >
              <Search className="w-5 h-5" />
            </button>

            <a
              href={NURSERY_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="w-11 h-11 rounded-lg flex items-center justify-center bg-[#1B5E20] text-white hover:bg-[#144A18] transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`w-11 h-11 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                useLightText
                  ? 'text-[#FAF8F4] hover:bg-white/15'
                  : 'text-[#122B22] hover:bg-[#122B22]/8'
              }`}
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={closeAll}
          />
          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-[#FAF8F4] text-[#1C241E] shadow-2xl p-6 overflow-y-auto flex flex-col justify-between z-50 border-l border-[#E3DFD4]">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E3DFD4]">
                <Logo variant="light" size="md" showSubtitle={false} />
                <button
                  type="button"
                  onClick={closeAll}
                  className="w-11 h-11 rounded-lg flex items-center justify-center text-[#1C241E] hover:bg-[#122B22]/8"
                  aria-label="Close Navigation Menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-4 space-y-1 text-[15px]">
                <Link
                  href="/"
                  onClick={closeAll}
                  className="flex items-center min-h-[44px] px-3 rounded-lg font-medium hover:bg-[#122B22]/6"
                >
                  Home
                </Link>
                <Link
                  href="/about/"
                  onClick={closeAll}
                  className="flex items-center min-h-[44px] px-3 rounded-lg font-medium hover:bg-[#122B22]/6"
                >
                  About the Nursery
                </Link>

                {/* Mobile Accordion: Plants */}
                <div className="border-y border-[#E3DFD4] py-1 my-1">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion((prev) => ({ ...prev, plants: !prev.plants }))
                    }
                    className="w-full min-h-[44px] px-3 rounded-lg font-semibold text-[#122B22] flex items-center justify-between"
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
                <div className="border-b border-[#E3DFD4] py-1 mb-1">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion((prev) => ({ ...prev, services: !prev.services }))
                    }
                    className="w-full min-h-[44px] px-3 rounded-lg font-semibold text-[#122B22] flex items-center justify-between"
                  >
                    <span>Services & Locations</span>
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
                  className="flex items-center min-h-[44px] px-3 rounded-lg font-medium hover:bg-[#122B22]/6"
                >
                  Nursery Gallery
                </Link>
                <Link
                  href="/blog/"
                  onClick={closeAll}
                  className="flex items-center min-h-[44px] px-3 rounded-lg font-medium hover:bg-[#122B22]/6"
                >
                  Blog & Plant Guides
                </Link>
                <Link
                  href="/contact/"
                  onClick={closeAll}
                  className="flex items-center min-h-[44px] px-3 rounded-lg font-medium hover:bg-[#122B22]/6"
                >
                  Contact
                </Link>
              </div>
            </div>

            {/* Bottom Contact & Quote Drawer Actions */}
            <div className="pt-4 border-t border-[#E3DFD4] space-y-3">
              <button
                type="button"
                onClick={() => {
                  closeAll();
                  onOpenQuoteModal();
                }}
                className="btn-primary w-full"
              >
                <span>Request Bulk Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={NURSERY_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Nursery Desk</span>
              </a>

              <div className="pt-1 flex items-center justify-center gap-4 text-xs text-[#515E55]">
                <a href={`tel:${NURSERY_CONTACT.primaryPhone}`} className="inline-flex items-center gap-1 hover:text-[#122B22]">
                  <Phone className="w-3.5 h-3.5" />
                  <span>+91 9866594908</span>
                </a>
                <Link href="/locations/" onClick={closeAll} className="inline-flex items-center gap-1 hover:text-[#122B22]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Kadiyam, AP</span>
                </Link>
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
