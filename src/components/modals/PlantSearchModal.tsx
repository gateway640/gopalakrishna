import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, TreePine, Flower2, Trees, Leaf, Palmtree, MapPin } from 'lucide-react';
import { PLANT_CATEGORIES, CITY_LOCATIONS } from '../../data/nurseryData';
import { useRouter } from '../../context/RouterContext';

interface PlantSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PlantSearchModal: React.FC<PlantSearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const { navigate } = useRouter();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();

  // Filter Categories
  const matchedCategories = PLANT_CATEGORIES.filter(
    (cat) =>
      cat.name.toLowerCase().includes(trimmed) ||
      cat.shortDesc.toLowerCase().includes(trimmed) ||
      cat.popularVarieties.some((v) => v.toLowerCase().includes(trimmed))
  );

  // Filter Cities
  const matchedCities = CITY_LOCATIONS.filter(
    (item) =>
      item.city.toLowerCase().includes(trimmed) ||
      item.state.toLowerCase().includes(trimmed)
  ).slice(0, 5);

  const handleSelect = (url: string) => {
    navigate(url);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="w-full max-w-2xl bg-[#0D271D] border border-[rgba(235,245,221,0.24)] rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 sm:px-6 py-4 border-b border-white/10 gap-3">
          <Search className="w-5 h-5 text-[#D5E6A2] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search wholesale plants, trees, palms, mangoes, cities..."
            className="w-full bg-transparent text-[#F4F1E7] placeholder:text-stone-400 text-base focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-stone-400 hover:text-white p-1 text-xs uppercase"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Container */}
        <div className="p-4 sm:p-6 max-h-[60vh] overflow-y-auto space-y-6">
          {/* Quick Category Chips if no query */}
          {!trimmed && (
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#D5E6A2] mb-3">
                Popular Wholesale Searches
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'Wholesale Price & Rate Guide', url: '/wholesale-price-list/' },
                  { label: 'Wholesale Nursery India', url: '/wholesale-plant-nursery-india/' },
                  { label: 'Kadiyam Wholesale Plants', url: '/kadiyam-wholesale-plants/' },
                  { label: 'Fruit Plants', url: '/wholesale-fruit-plants/' },
                  { label: 'Avenue Trees', url: '/wholesale-avenue-trees/' },
                  { label: 'Royal Palms', url: '/wholesale-palm-plants/' },
                  { label: 'Flowering Shrubs', url: '/wholesale-flowering-plants/' },
                  { label: 'Banganapalli Mango', url: '/plants/banganapalli-mango/' },
                  { label: 'Bamboo Plants', url: '/wholesale-bamboo-plants/' },
                  { label: 'Hyderabad Supply', url: '/wholesale-plants-india/telangana/hyderabad/' },
                  { label: 'Bengaluru Supply', url: '/wholesale-plants-india/karnataka/bengaluru/' },
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={() => handleSelect(item.url)}
                    className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/5 hover:bg-[#D5E6A2] text-[#F4F1E7] hover:text-[#102F25] border border-white/10 transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Matched Plant Categories */}
          {matchedCategories.length > 0 && (
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#AAB8A9] mb-2.5">
                Plant Categories ({matchedCategories.length})
              </div>
              <div className="space-y-1.5">
                {matchedCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleSelect(`/${cat.slug}/`)}
                    className="w-full text-left p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors flex items-center justify-between group border border-transparent hover:border-white/15"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#D5E6A2]/10 text-[#D5E6A2] flex items-center justify-center shrink-0">
                        <Leaf className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[#F4F1E7] group-hover:text-[#D5E6A2] transition-colors">
                          {cat.name}
                        </div>
                        <div className="text-xs text-[#AAB8A9] line-clamp-1">
                          {cat.popularVarieties.slice(0, 4).join(', ')}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-[#D5E6A2] transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Matched Delivery Locations */}
          {matchedCities.length > 0 && (
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#AAB8A9] mb-2.5">
                City Supply Hubs
              </div>
              <div className="space-y-1.5">
                {matchedCities.map((item) => (
                  <button
                    key={item.slug}
                    onClick={() => handleSelect(item.path)}
                    className="w-full text-left p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors flex items-center justify-between group border border-transparent hover:border-white/15"
                  >
                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-[#D5E6A2] shrink-0" />
                      <div className="text-sm text-[#F4F1E7] font-medium">
                        {item.city}, {item.state}
                      </div>
                    </div>
                    <span className="text-xs text-stone-400 group-hover:text-white">
                      Direct truck dispatch corridor →
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {trimmed && matchedCategories.length === 0 && matchedCities.length === 0 && (
            <div className="text-center py-8 text-stone-400">
              <p className="text-sm">No exact plant match found for &ldquo;{query}&rdquo;.</p>
              <p className="text-xs mt-1 text-stone-500">
                You can browse our complete plant catalogue or contact our nursery desk for specific BOQ items.
              </p>
              <button
                onClick={() => handleSelect('/plant-catalogue/')}
                className="mt-4 px-4 py-2 rounded-lg bg-[#D5E6A2] text-[#102F25] text-xs font-semibold"
              >
                Open Full Plant Catalogue
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
