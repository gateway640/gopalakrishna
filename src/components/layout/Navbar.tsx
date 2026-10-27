import React, { useState, useEffect, useRef } from 'react';
import { Logo } from '../common/Logo';
import { NURSERY_CONTACT } from '../../data/nurseryData';
import { 
  ChevronDown, 
  Menu, 
  X, 
  ArrowRight,
  ArrowUpRight,
  Search,
  TreePine,
  Flower2,
  Trees,
  Leaf,
  Palmtree,
  Sparkles,
  Building2,
  Hotel,
  Landmark,
  MapPin,
  Compass
} from 'lucide-react';
import { Link, useRouter } from '../../context/RouterContext';
import { PlantSearchModal } from '../modals/PlantSearchModal';

interface NavbarProps {
  onOpenQuoteModal: (topic?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuoteModal }) => {
  const { currentPath } = useRouter();
  const [activeDropdown, setActiveDropdown] = useState<'catalogue' | 'wholesale' | 'locations' | 'guides' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  const [mobileAccordion, setMobileAccordion] = useState<{
    catalogue: boolean;
    wholesale: boolean;
    locations: boolean;
  }>({
    catalogue: false,
    wholesale: false,
    locations: false,
  });

  const navRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Monitor scroll for subtle height / background opacity transition
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle body scroll-lock when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Handle outside click to close dropdowns
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Escape key handler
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

  const handleMouseEnter = (menu: 'catalogue' | 'wholesale' | 'locations' | 'guides') => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(menu);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  const closeMenus = () => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  };

  const plantCategoriesList = [
    { name: 'Fruit Plants', slug: 'wholesale-fruit-plants', icon: TreePine, desc: 'Mangoes, guavas, coconuts & commercial orchard grafts' },
    { name: 'Flowering Plants', slug: 'wholesale-flowering-plants', icon: Flower2, desc: 'Bougainvillea, hibiscus, plumeria & flowering hedges' },
    { name: 'Avenue Trees', slug: 'wholesale-avenue-trees', icon: Trees, desc: 'Tabebuia, peltophorum, gulmohar & civic shade trees' },
    { name: 'Ornamental Plants', slug: 'wholesale-ornamental-plants', icon: Leaf, desc: 'Crotons, dracaena, cordylines & colorful foliage' },
    { name: 'Palms & Cycads', slug: 'wholesale-palm-plants', icon: Palmtree, desc: 'Royal, foxtail, areca, bismarckia & cycads' },
    { name: 'Bamboo Plants', slug: 'wholesale-bamboo-plants', icon: Sparkles, desc: 'Golden, privacy & boundary windbreak bamboos' },
    { name: 'Indoor Plants', slug: 'wholesale-indoor-plants', icon: Leaf, desc: 'Air-purifiers, snake plants, ZZ plants & atriums' },
    { name: 'Outdoor Plants', slug: 'wholesale-outdoor-plants', icon: Trees, desc: 'Hardened sun-loving shrubs & boundary hedges' },
    { name: 'Bonsai & Topiary', slug: 'wholesale-bonsai-topiary', icon: Sparkles, desc: 'Ficus panda globes, cones & architectural specimens' },
    { name: 'Ground Covers', slug: 'wholesale-ground-covers', icon: Leaf, desc: 'Wedelia, mondo grass & low-maintenance lawns' },
  ];

  const wholesaleSupplyList = [
    { title: 'Wholesale Plant Nursery in India', path: '/wholesale-plant-nursery-india/', desc: 'Direct farm-gate supply overview and Kadiyam operations' },
    { title: 'Bulk Plant Orders (National)', path: '/wholesale-plants-india/', desc: 'Volume procurement process and consolidated container dispatch' },
    { title: 'Plants for Landscaping Projects', path: '/bulk-plants-for-landscaping-projects/', desc: 'BOQ fulfillment for commercial landscape contractors' },
    { title: 'Plants for Resorts & Hotels', path: '/plant-supply-for-resorts/', desc: 'Lush tropical aesthetics, poolside palms & fragrant borders' },
    { title: 'Plants for Builders & Developers', path: '/plant-supply-for-builders/', desc: 'Direct supply for townships, IT parks & gated communities' },
  ];

  const priorityLocations = [
    { state: 'Andhra Pradesh', path: '/wholesale-plants-india/andhra-pradesh/vijayawada/', hub: 'Vijayawada, Vizag, Guntur, Rajahmundry' },
    { state: 'Telangana', path: '/wholesale-plants-india/telangana/hyderabad/', hub: 'Hyderabad, Warangal, Medchal' },
    { state: 'Karnataka', path: '/wholesale-plants-india/karnataka/bengaluru/', hub: 'Bengaluru, Mysuru, Hubballi' },
    { state: 'Tamil Nadu', path: '/wholesale-plants-india/tamil-nadu/chennai/', hub: 'Chennai, Coimbatore, Madurai' },
    { state: 'Maharashtra', path: '/wholesale-plants-india/maharashtra/mumbai/', hub: 'Mumbai, Pune, Nagpur, Nashik' },
    { state: 'Delhi NCR', path: '/wholesale-plants-india/delhi-ncr/', hub: 'Delhi, Gurugram, Noida, Faridabad' },
  ];

  return (
    <>
      {/* Floating Dark Botanical Glass Capsule Container */}
      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 lg:px-8 pointer-events-none transition-all duration-300 ${
          isScrolled ? 'pt-2 sm:pt-3' : 'pt-4 sm:pt-5 lg:pt-6'
        }`}
      >
        <div className="max-w-[1440px] mx-auto pointer-events-auto">
          {/* Main Floating Capsule */}
          <div
            className={`w-full transition-all duration-300 rounded-full !rounded-full ${
              isScrolled ? 'glass-nav-capsule-scrolled' : 'glass-nav-capsule'
            } px-4 sm:px-6 flex items-center justify-between ${
              isScrolled ? 'h-[66px] sm:h-[70px]' : 'h-[72px] sm:h-[78px]'
            }`}
          >
            {/* 1. Exact Brand Wordmark & Icon */}
            <Link
              href="/"
              onClick={closeMenus}
              className="flex items-center shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D5E6A2] rounded-lg py-1 select-none pr-3"
            >
              <Logo 
                variant="dark" 
                showSubtitle={true} 
                primaryTitle="KADIYAM"
                descriptor="PLANTS NURSERY"
              />
            </Link>

            {/* 2. Desktop Single-Line Navigation Menu (lg:flex) */}
            <nav className="hidden lg:flex items-center gap-0.5 lg:gap-1 text-[12px] lg:text-[12.5px] font-medium text-[#F4F1E7]">
              
              {/* Home */}
              <Link
                href="/"
                onClick={closeMenus}
                className={`relative px-3 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  currentPath === '/' 
                    ? 'text-white font-semibold' 
                    : 'text-[#F4F1E7]/85 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>Home</span>
                {currentPath === '/' && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#D5E6A2] rounded-full" />
                )}
              </Link>

              {/* Our Nursery */}
              <Link
                href="/about/"
                onClick={closeMenus}
                className={`relative px-3 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  currentPath === '/about/' 
                    ? 'text-white font-semibold' 
                    : 'text-[#F4F1E7]/85 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>Our Nursery</span>
                {currentPath === '/about/' && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#D5E6A2] rounded-full" />
                )}
              </Link>

              {/* Plant Catalogue (Mega Menu) */}
              <div 
                className="relative"
                onMouseEnter={() => handleMouseEnter('catalogue')}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => setActiveDropdown(activeDropdown === 'catalogue' ? null : 'catalogue')}
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    activeDropdown === 'catalogue' || currentPath.includes('/wholesale-') || currentPath === '/plant-catalogue/'
                      ? 'text-white font-semibold bg-white/10'
                      : 'text-[#F4F1E7]/85 hover:text-white hover:bg-white/5'
                  }`}
                  aria-expanded={activeDropdown === 'catalogue'}
                >
                  <span>Plant Catalogue</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 text-[#D5E6A2] ${activeDropdown === 'catalogue' ? 'rotate-180' : ''}`} />
                </button>

                {/* Plant Catalogue Dark Glass Mega Menu */}
                {activeDropdown === 'catalogue' && (
                  <div 
                    className="absolute top-full left-0 mt-3 w-[780px] glass-mega-menu p-6 z-50 text-[#F4F1E7] animate-in fade-in slide-in-from-top-2 duration-200"
                    onMouseEnter={() => handleMouseEnter('catalogue')}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="grid grid-cols-12 gap-6">
                      
                      {/* Left: 10 Categories (7 cols) */}
                      <div className="col-span-7 pr-4 border-r border-white/10">
                        <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#D5E6A2] flex items-center gap-1.5">
                            <Trees className="w-3.5 h-3.5" />
                            Wholesale Plant Categories
                          </span>
                          <Link
                            href="/plant-catalogue/"
                            onClick={closeMenus}
                            className="text-xs font-semibold text-[#D5E6A2] hover:underline flex items-center gap-1"
                          >
                            <span>View All</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-x-2 gap-y-1.5">
                          {plantCategoriesList.map((cat) => {
                            const IconComp = cat.icon;
                            return (
                              <Link
                                key={cat.slug}
                                href={`/${cat.slug}/`}
                                onClick={closeMenus}
                                className="group p-2 rounded-xl hover:bg-white/10 transition-colors flex items-start gap-2.5"
                              >
                                <div className="w-7 h-7 rounded-lg bg-[#D5E6A2]/15 text-[#D5E6A2] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#D5E6A2] group-hover:text-[#102F25] transition-colors">
                                  <IconComp className="w-3.5 h-3.5" />
                                </div>
                                <div className="min-w-0">
                                  <div className="text-xs font-semibold text-white group-hover:text-[#D5E6A2] truncate">
                                    {cat.name}
                                  </div>
                                  <div className="text-[10px] text-[#AAB8A9] leading-tight line-clamp-1">
                                    {cat.desc}
                                  </div>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      {/* Right: Commercial Sourcing & BOQ (5 cols) */}
                      <div className="col-span-5 flex flex-col justify-between">
                        <div>
                          <div className="pb-3 mb-3 border-b border-white/10">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#D5E6A2] flex items-center gap-1.5">
                              <Building2 className="w-3.5 h-3.5" />
                              Commercial Sourcing
                            </span>
                          </div>

                          <div className="space-y-1.5">
                            {wholesaleSupplyList.slice(0, 3).map((item) => (
                              <Link
                                key={item.path}
                                href={item.path}
                                onClick={closeMenus}
                                className="group block p-2 rounded-xl hover:bg-white/10 transition-colors"
                              >
                                <div className="text-xs font-semibold text-white group-hover:text-[#D5E6A2] flex items-center justify-between">
                                  <span>{item.title}</span>
                                  <ArrowUpRight className="w-3 h-3 text-[#D5E6A2]" />
                                </div>
                                <div className="text-[10px] text-[#AAB8A9] leading-tight mt-0.5">
                                  {item.desc}
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>

                        {/* BOQ Callout Card */}
                        <div className="mt-4 p-3.5 rounded-xl bg-black/25 border border-white/10">
                          <div className="text-xs font-bold text-white mb-1">
                            Have a Project BOQ Ready?
                          </div>
                          <p className="text-[10.5px] text-[#AAB8A9] mb-2.5 leading-relaxed">
                            Send species, quantity, and destination for direct farm-gate quotation.
                          </p>
                          <button
                            onClick={() => {
                              closeMenus();
                              onOpenQuoteModal('Project BOQ');
                            }}
                            className="w-full py-2 px-3 bg-[#D5E6A2] hover:bg-[#c2d787] text-[#102F25] text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <span>Request Bulk Quote</span>
                            <ArrowRight className="w-3 h-3 text-[#102F25]" />
                          </button>
                        </div>

                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Wholesale Supply (Mega Menu) */}
              <div 
                className="relative"
                onMouseEnter={() => handleMouseEnter('wholesale')}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => setActiveDropdown(activeDropdown === 'wholesale' ? null : 'wholesale')}
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    activeDropdown === 'wholesale' || currentPath.includes('/wholesale-plant') || currentPath.includes('/plant-supply-')
                      ? 'text-white font-semibold bg-white/10'
                      : 'text-[#F4F1E7]/85 hover:text-white hover:bg-white/5'
                  }`}
                  aria-expanded={activeDropdown === 'wholesale'}
                >
                  <span>Wholesale Supply</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 text-[#D5E6A2] ${activeDropdown === 'wholesale' ? 'rotate-180' : ''}`} />
                </button>

                {activeDropdown === 'wholesale' && (
                  <div 
                    className="absolute top-full left-0 mt-3 w-[460px] glass-mega-menu p-5 z-50 text-[#F4F1E7] animate-in fade-in slide-in-from-top-2 duration-200"
                    onMouseEnter={() => handleMouseEnter('wholesale')}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="pb-2.5 mb-2.5 border-b border-white/10">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#D5E6A2]">
                        Wholesale Sourcing & Industry Supply
                      </div>
                    </div>

                    <div className="space-y-1">
                      {wholesaleSupplyList.map((item) => (
                        <Link
                          key={item.path}
                          href={item.path}
                          onClick={closeMenus}
                          className="p-2.5 rounded-xl hover:bg-white/10 transition-colors group flex items-start gap-3"
                        >
                          <div className="w-8 h-8 rounded-lg bg-[#D5E6A2]/15 text-[#D5E6A2] flex items-center justify-center shrink-0 mt-0.5">
                            <Building2 className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-white group-hover:text-[#D5E6A2]">
                              {item.title}
                            </div>
                            <div className="text-[10.5px] text-[#AAB8A9] mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Locations */}
              <div 
                className="relative"
                onMouseEnter={() => handleMouseEnter('locations')}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => setActiveDropdown(activeDropdown === 'locations' ? null : 'locations')}
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    activeDropdown === 'locations' || currentPath.includes('/locations')
                      ? 'text-white font-semibold bg-white/10'
                      : 'text-[#F4F1E7]/85 hover:text-white hover:bg-white/5'
                  }`}
                  aria-expanded={activeDropdown === 'locations'}
                >
                  <span>Locations</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 text-[#D5E6A2] ${activeDropdown === 'locations' ? 'rotate-180' : ''}`} />
                </button>

                {activeDropdown === 'locations' && (
                  <div 
                    className="absolute top-full left-0 mt-3 w-[420px] glass-mega-menu p-5 z-50 text-[#F4F1E7] animate-in fade-in slide-in-from-top-2 duration-200"
                    onMouseEnter={() => handleMouseEnter('locations')}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-white/10">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#D5E6A2]" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#D5E6A2]">
                          Pan-India Supply Corridors
                        </span>
                      </div>
                      <Link
                        href="/locations/"
                        onClick={closeMenus}
                        className="text-xs font-semibold text-[#D5E6A2] hover:underline flex items-center gap-1"
                      >
                        <span>Browse All</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>

                    <div className="space-y-1">
                      {priorityLocations.map((loc) => (
                        <Link
                          key={loc.state}
                          href={loc.path}
                          onClick={closeMenus}
                          className="p-2 rounded-xl hover:bg-white/10 transition-colors flex items-center justify-between group"
                        >
                          <div>
                            <div className="text-xs font-bold text-white group-hover:text-[#D5E6A2]">
                              {loc.state}
                            </div>
                            <div className="text-[10px] text-[#AAB8A9]">
                              {loc.hub}
                            </div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-[#D5E6A2] transition-colors" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Plant Guides (Blog) */}
              <Link
                href="/blog/"
                onClick={closeMenus}
                className={`relative px-3 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  currentPath.startsWith('/blog/') 
                    ? 'text-white font-semibold' 
                    : 'text-[#F4F1E7]/85 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>Plant Guides</span>
                {currentPath.startsWith('/blog/') && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#D5E6A2] rounded-full" />
                )}
              </Link>

              {/* Contact */}
              <Link
                href="/contact/"
                onClick={closeMenus}
                className={`relative px-3 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  currentPath === '/contact/' 
                    ? 'text-white font-semibold' 
                    : 'text-[#F4F1E7]/85 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>Contact</span>
                {currentPath === '/contact/' && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#D5E6A2] rounded-full" />
                )}
              </Link>

            </nav>

            {/* 3. Right Action Zone (Search | WhatsApp | Request Bulk Quote) */}
            <div className="hidden lg:flex items-center gap-1 lg:gap-1.5 shrink-0">
              
              {/* Functional Search Trigger */}
              <button
                type="button"
                onClick={() => setSearchModalOpen(true)}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#F4F1E7] hover:text-white hover:bg-white/10 transition-colors border border-white/10 shrink-0"
                aria-label="Search plant varieties"
                title="Search plant catalogue"
              >
                <Search className="w-4 h-4" />
              </button>

              {/* Hairline Divider */}
              <div className="h-5 w-[1px] bg-white/25 mx-0.5 shrink-0" aria-hidden="true" />

              {/* Secondary WhatsApp Contact Icon Button */}
              <a
                href={NURSERY_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Direct WhatsApp Enquiry"
                title="Direct WhatsApp Enquiry to Kadiyam Desk"
                className="w-9 h-9 rounded-full flex items-center justify-center bg-[#1B5E20]/60 hover:bg-[#2E7D32] text-[#D5E6A2] hover:text-white transition-all duration-200 border border-[#4CAF50]/30 shadow-xs shrink-0"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c.97.53 1.771.82 2.796.82 3.18 0 5.767-2.587 5.768-5.766.001-3.182-2.585-5.767-5.768-5.767zm7.575 5.766c-.002 4.175-3.4 7.572-7.575 7.572-1.328 0-2.483-.344-3.528-.963l-4.143 1.087 1.107-4.041c-.689-1.096-1.011-2.298-1.01-3.655.002-4.175 3.4-7.572 7.576-7.572 4.174 0 7.573 3.398 7.573 7.572z"/>
                </svg>
              </a>

              {/* Primary Action Button: REQUEST BULK QUOTE */}
              <button
                type="button"
                onClick={() => onOpenQuoteModal()}
                className="group inline-flex items-center justify-center gap-1.5 bg-[#D5E6A2] hover:bg-[#C3DA86] text-[#102F25] px-4 h-9 rounded-full font-semibold text-[11.5px] tracking-wider uppercase shadow-md transition-all duration-200 hover:shadow-lg cursor-pointer border border-[#D5E6A2]/40 whitespace-nowrap shrink-0"
              >
                <span>Request Bulk Quote</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#102F25] transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>

            {/* Mobile & Tablet Header Controls [Search] [WhatsApp] [MENU] */}
            <div className="flex lg:hidden items-center gap-2">

              <button
                type="button"
                onClick={() => setSearchModalOpen(true)}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#F4F1E7] hover:bg-white/10 border border-white/10"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </button>

              <a
                href={NURSERY_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Direct WhatsApp Message"
                className="w-9 h-9 rounded-full flex items-center justify-center bg-[#1B5E20]/60 text-[#D5E6A2] border border-[#4CAF50]/40"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c.97.53 1.771.82 2.796.82 3.18 0 5.767-2.587 5.768-5.766.001-3.182-2.585-5.767-5.768-5.767zm7.575 5.766c-.002 4.175-3.4 7.572-7.575 7.572-1.328 0-2.483-.344-3.528-.963l-4.143 1.087 1.107-4.041c-.689-1.096-1.011-2.298-1.01-3.655.002-4.175 3.4-7.572 7.576-7.572 4.174 0 7.573 3.398 7.573 7.572z"/>
                </svg>
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-[#F4F1E7] hover:bg-white/10 transition-colors"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation with Scroll Lock */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={closeMenus} 
          />

          {/* Drawer Content (Dark Botanical Theme) */}
          <div className="fixed inset-y-0 right-0 max-w-sm w-full bg-[#0D241B] text-[#F4F1E7] shadow-2xl p-6 overflow-y-auto flex flex-col justify-between z-50 border-l border-white/10">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <Logo 
                  variant="dark" 
                  showSubtitle={true} 
                  primaryTitle="KADIYAM"
                  descriptor="PLANTS NURSERY"
                />
                <button
                  onClick={closeMenus}
                  className="p-2 rounded-lg text-stone-300 hover:text-white hover:bg-white/10"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links Accordion */}
              <div className="py-4 space-y-1 text-sm">
                
                {/* Home */}
                <Link
                  href="/"
                  onClick={closeMenus}
                  className="block py-2 px-3 rounded-lg font-medium text-[#F4F1E7] hover:bg-white/10"
                >
                  Home
                </Link>

                {/* Our Nursery */}
                <Link
                  href="/about/"
                  onClick={closeMenus}
                  className="block py-2 px-3 rounded-lg font-medium text-[#F4F1E7] hover:bg-white/10"
                >
                  Our Nursery (Kadiyam)
                </Link>

                {/* Expandable Plant Categories */}
                <div className="border-t border-b border-white/10 py-1 my-1">
                  <button
                    onClick={() => setMobileAccordion(prev => ({ ...prev, catalogue: !prev.catalogue }))}
                    className="w-full py-2 px-3 rounded-lg font-semibold text-[#F4F1E7] flex items-center justify-between"
                  >
                    <span>Plant Catalogue</span>
                    <ChevronDown className={`w-4 h-4 transition-transform text-[#D5E6A2] ${mobileAccordion.catalogue ? 'rotate-180' : ''}`} />
                  </button>

                  {mobileAccordion.catalogue && (
                    <div className="pl-4 pr-2 pb-2 space-y-1 text-xs text-[#AAB8A9]">
                      <Link
                        href="/plant-catalogue/"
                        onClick={closeMenus}
                        className="block py-1.5 font-bold text-[#D5E6A2]"
                      >
                        Browse All Plant Categories ↗
                      </Link>
                      {plantCategoriesList.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/${cat.slug}/`}
                          onClick={closeMenus}
                          className="block py-1.5 hover:text-white"
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Expandable Wholesale Services */}
                <div className="border-b border-white/10 py-1 my-1">
                  <button
                    onClick={() => setMobileAccordion(prev => ({ ...prev, wholesale: !prev.wholesale }))}
                    className="w-full py-2 px-3 rounded-lg font-semibold text-[#F4F1E7] flex items-center justify-between"
                  >
                    <span>Wholesale Supply</span>
                    <ChevronDown className={`w-4 h-4 transition-transform text-[#D5E6A2] ${mobileAccordion.wholesale ? 'rotate-180' : ''}`} />
                  </button>

                  {mobileAccordion.wholesale && (
                    <div className="pl-4 pr-2 pb-2 space-y-1 text-xs text-[#AAB8A9]">
                      {wholesaleSupplyList.map((item) => (
                        <Link
                          key={item.path}
                          href={item.path}
                          onClick={closeMenus}
                          className="block py-1.5 hover:text-white"
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Expandable Locations */}
                <div className="border-b border-white/10 py-1 my-1">
                  <button
                    onClick={() => setMobileAccordion(prev => ({ ...prev, locations: !prev.locations }))}
                    className="w-full py-2 px-3 rounded-lg font-semibold text-[#F4F1E7] flex items-center justify-between"
                  >
                    <span>Locations</span>
                    <ChevronDown className={`w-4 h-4 transition-transform text-[#D5E6A2] ${mobileAccordion.locations ? 'rotate-180' : ''}`} />
                  </button>

                  {mobileAccordion.locations && (
                    <div className="pl-4 pr-2 pb-2 space-y-1 text-xs text-[#AAB8A9]">
                      <Link
                        href="/locations/"
                        onClick={closeMenus}
                        className="block py-1.5 font-bold text-[#D5E6A2]"
                      >
                        Browse All Locations ↗
                      </Link>
                      {priorityLocations.map((loc) => (
                        <Link
                          key={loc.state}
                          href={loc.path}
                          onClick={closeMenus}
                          className="block py-1.5 hover:text-white"
                        >
                          {loc.state}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Plant Guides */}
                <Link
                  href="/blog/"
                  onClick={closeMenus}
                  className="block py-2 px-3 rounded-lg font-medium text-[#F4F1E7] hover:bg-white/10"
                >
                  Plant Guides & Articles
                </Link>

                {/* Contact */}
                <Link
                  href="/contact/"
                  onClick={closeMenus}
                  className="block py-2 px-3 rounded-lg font-medium text-[#F4F1E7] hover:bg-white/10"
                >
                  Contact & Nursery Desk
                </Link>

              </div>
            </div>

            {/* Bottom Drawer Actions */}
            <div className="pt-4 border-t border-white/10 space-y-2.5">
              <button
                onClick={() => {
                  closeMenus();
                  onOpenQuoteModal();
                }}
                className="w-full h-11 bg-[#D5E6A2] hover:bg-[#c2d787] text-[#102F25] rounded-full font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
              >
                <span>REQUEST BULK QUOTE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <a
                href={NURSERY_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 bg-[#1B5E20] hover:bg-[#2E7D32] text-white rounded-full font-semibold text-xs flex items-center justify-center gap-2 shadow-sm border border-[#4CAF50]/30"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c.97.53 1.771.82 2.796.82 3.18 0 5.767-2.587 5.768-5.766.001-3.182-2.585-5.767-5.768-5.767zm7.575 5.766c-.002 4.175-3.4 7.572-7.575 7.572-1.328 0-2.483-.344-3.528-.963l-4.143 1.087 1.107-4.041c-.689-1.096-1.011-2.298-1.01-3.655.002-4.175 3.4-7.572 7.576-7.572 4.174 0 7.573 3.398 7.573 7.572z"/>
                </svg>
                <span>WhatsApp Nursery Desk</span>
              </a>

              <div className="text-center pt-1 text-[11px] text-[#AAB8A9]">
                Direct Nursery Desk: +91 9866594908 / 8688645451
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Global Functional Search Modal */}
      <PlantSearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
      />
    </>
  );
};
