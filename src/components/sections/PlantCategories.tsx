import React from 'react';
import { ArrowRight, Trees, TreePine, Palmtree, Flower2, Leaf, Sparkles, Sprout } from 'lucide-react';
import { Link } from '../../context/RouterContext';

export const PlantCategories: React.FC = () => {
  return (
    <section id="plant-collections" className="py-20 lg:py-28 bg-[#FCFBF6] border-b border-[#E5E9E2]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#617D45] mb-2">
              CURATED WHOLESALE INVENTORY
            </div>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#102F25] tracking-tight">
              Commercial Plant Collections
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#536259] leading-relaxed">
            Propagated across Kadiyam acres with high fibrous root mass for rapid landscape establishment and minimal interstate transit shock.
          </p>
        </div>

        {/* Sophisticated Asymmetrical Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          
          {/* 1. Large Feature Card: Avenue Trees & Civic Canopies (Spans 7 cols, 2 rows on large) */}
          <div className="md:col-span-7 rounded-3xl overflow-hidden relative group bg-[#0A1F18] border border-[#E5E9E2] shadow-lg flex flex-col justify-end min-h-[460px] lg:min-h-[540px]">
            <img
              src="https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=1400&q=85"
              alt="Avenue Trees and Shade Trees wholesale supply"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#081B15] via-[#081B15]/60 to-transparent" />
            
            <div className="relative z-10 p-6 sm:p-10 text-white">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D5E6A2]/20 backdrop-blur-md text-[#D5E6A2] text-xs font-semibold tracking-wider uppercase mb-3 border border-[#D5E6A2]/30">
                <Trees className="w-3.5 h-3.5" />
                <span>Primary Category • 45+ Varieties</span>
              </div>
              <h3 className="font-serif-editorial text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">
                Avenue Trees & Civic Shade Canopies
              </h3>
              <p className="text-sm text-[#E5E9E2]/90 max-w-xl leading-relaxed mb-6 font-light">
                Straight-stemmed, staked 8–14ft avenue trees propagated for highway corridors, residential township boulevards, and public parks. Includes Tabebuia, Gulmohar, Peltophorum, and Mahua.
              </p>
              <Link
                href="/wholesale-avenue-trees/"
                className="btn-primary"
              >
                <span>View Avenue Trees Catalogue</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* 2. Top-Right Column: Two Medium Category Panels (Spans 5 cols) */}
          <div className="md:col-span-5 flex flex-col gap-6">
            
            {/* Medium Panel A: Fruit Plants & Commercial Grafts */}
            <Link
              href="/wholesale-fruit-plants/"
              className="rounded-3xl overflow-hidden relative group bg-[#0A1F18] border border-[#E5E9E2] shadow-sm flex-1 min-h-[250px] flex flex-col justify-end p-6 sm:p-7"
            >
              <img
                src="https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=800&q=80"
                alt="Fruit Plants & Commercial Grafts from Kadiyam"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081B15] via-[#081B15]/65 to-transparent" />
              
              <div className="relative z-10 text-white">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D5E6A2]">
                    50+ Commercial Grafts
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#D5E6A2] transition-transform group-hover:translate-x-1" />
                </div>
                <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold text-white">
                  Fruit Plants & Orchard Saplings
                </h3>
                <p className="text-xs text-[#E5E9E2]/80 mt-1 line-clamp-2">
                  Banganapalli mangoes, hybrid coconuts, Taiwan pink guavas & commercial citrus.
                </p>
              </div>
            </Link>

            {/* Medium Panel B: Palms & Large Architectural Specimens */}
            <Link
              href="/wholesale-palm-plants/"
              className="rounded-3xl overflow-hidden relative group bg-[#0A1F18] border border-[#E5E9E2] shadow-sm flex-1 min-h-[250px] flex flex-col justify-end p-6 sm:p-7"
            >
              <img
                src="https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80"
                alt="Palms and cycads in nursery rows"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081B15] via-[#081B15]/65 to-transparent" />
              
              <div className="relative z-10 text-white">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D5E6A2]">
                    30+ Palm Varieties
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#D5E6A2] transition-transform group-hover:translate-x-1" />
                </div>
                <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold text-white">
                  Palms & Architectural Cycads
                </h3>
                <p className="text-xs text-[#E5E9E2]/80 mt-1 line-clamp-2">
                  Field-dug root-balled Foxtail, Royal, Areca, and Bismarckia palms up to 25ft.
                </p>
              </div>
            </Link>

          </div>

          {/* 3. Narrow Editorial Text Panel (Spans 4 cols on second tier) */}
          <div className="md:col-span-4 rounded-3xl bg-[#102F25] text-[#F4F1E7] p-8 border border-[rgba(235,245,221,0.18)] shadow-md flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-widest text-[#D5E6A2] mb-3">
                HORTICULTURAL ADVANTAGE
              </div>
              <h3 className="font-serif-editorial text-2xl font-bold text-white leading-snug">
                Why Godavari Alluvial Silt Creates Superior Root Balls
              </h3>
              <p className="mt-4 text-xs sm:text-sm text-[#E5E9E2]/85 leading-relaxed font-light">
                Kadiyam soil holds just the right ratio of natural river silt and organic matter, forming a compact, dense root-ball that does not crumble or lose moisture during multi-day container truck transit across India.
              </p>
            </div>
            
            <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-[#D5E6A2]">
              <span>Direct Nursery Sourcing</span>
              <span className="text-white/40">•</span>
              <span>Zero Middleman</span>
            </div>
          </div>

          {/* 4. Supporting Image Tiles (Spans 8 cols, grid of 4 cards) */}
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Tile 1: Flowering Plants */}
            <Link
              href="/wholesale-flowering-plants/"
              className="rounded-3xl overflow-hidden relative group bg-[#0A1F18] border border-[#E5E9E2] min-h-[220px] flex flex-col justify-end p-6"
            >
              <img
                src="https://images.unsplash.com/photo-1508615039623-a25605d2b022?auto=format&fit=crop&w=700&q=80"
                alt="Flowering plants wholesale"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081B15] via-[#081B15]/60 to-transparent" />
              <div className="relative z-10 text-white">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#D5E6A2]">80+ Varieties</span>
                <h4 className="font-serif-editorial text-lg font-bold text-white">Flowering Shrubs & Hedges</h4>
                <div className="text-xs text-[#D5E6A2] flex items-center gap-1 mt-1 font-medium">
                  <span>Explore category</span>
                  <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>

            {/* Tile 2: Ornamental Plants */}
            <Link
              href="/wholesale-ornamental-plants/"
              className="rounded-3xl overflow-hidden relative group bg-[#0A1F18] border border-[#E5E9E2] min-h-[220px] flex flex-col justify-end p-6"
            >
              <img
                src="https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=700&q=80"
                alt="Ornamental plants wholesale"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081B15] via-[#081B15]/60 to-transparent" />
              <div className="relative z-10 text-white">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#D5E6A2]">55+ Varieties</span>
                <h4 className="font-serif-editorial text-lg font-bold text-white">Ornamental Foliage & Shrubs</h4>
                <div className="text-xs text-[#D5E6A2] flex items-center gap-1 mt-1 font-medium">
                  <span>Explore category</span>
                  <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>

            {/* Tile 3: Bamboo Plants */}
            <Link
              href="/wholesale-bamboo-plants/"
              className="rounded-3xl overflow-hidden relative group bg-[#0A1F18] border border-[#E5E9E2] min-h-[220px] flex flex-col justify-end p-6"
            >
              <img
                src="https://images.unsplash.com/photo-1516205651411-aef33a44f7c2?auto=format&fit=crop&w=700&q=80"
                alt="Bamboo plants wholesale"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081B15] via-[#081B15]/60 to-transparent" />
              <div className="relative z-10 text-white">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#D5E6A2]">15+ Varieties</span>
                <h4 className="font-serif-editorial text-lg font-bold text-white">Bamboo & Privacy Screens</h4>
                <div className="text-xs text-[#D5E6A2] flex items-center gap-1 mt-1 font-medium">
                  <span>Explore category</span>
                  <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>

            {/* Tile 4: Indoor & Acclimatized Plants */}
            <Link
              href="/wholesale-indoor-plants/"
              className="rounded-3xl overflow-hidden relative group bg-[#0A1F18] border border-[#E5E9E2] min-h-[220px] flex flex-col justify-end p-6"
            >
              <img
                src="https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=700&q=80"
                alt="Indoor plants wholesale"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081B15] via-[#081B15]/60 to-transparent" />
              <div className="relative z-10 text-white">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#D5E6A2]">40+ Varieties</span>
                <h4 className="font-serif-editorial text-lg font-bold text-white">Indoor & Shade-House Foliage</h4>
                <div className="text-xs text-[#D5E6A2] flex items-center gap-1 mt-1 font-medium">
                  <span>Explore category</span>
                  <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>

          </div>

        </div>

        {/* Bottom CTA to View Complete Directory */}
        <div className="mt-14 text-center">
          <Link
            href="/plant-catalogue/"
            className="btn-secondary"
          >
            <span>Browse Full 12-Category Plant Catalogue</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
};
