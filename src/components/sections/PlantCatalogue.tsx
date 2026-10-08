import React, { useState, useMemo } from 'react';
import { PLANT_CATEGORIES, FEATURED_PLANTS } from '../../data/nurseryData';
import { PlantItem } from '../../types';
import { SafeImage } from '../common/SafeImage';
import { Search, Sun, Droplets, Ruler, ShoppingBag, Eye, CheckCircle2 } from 'lucide-react';

interface PlantCatalogueProps {
  selectedCategory: string;
  onSelectCategory: (catId: string) => void;
  onOpenPlantDetail: (plant: PlantItem) => void;
  onOpenQuoteModal: (plantId?: string) => void;
}

export const PlantCatalogue: React.FC<PlantCatalogueProps> = ({
  selectedCategory,
  onSelectCategory,
  onOpenPlantDetail,
  onOpenQuoteModal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [quickAddedId, setQuickAddedId] = useState<string | null>(null);

  const filteredPlants = useMemo(() => {
    return FEATURED_PLANTS.filter((plant) => {
      const matchesCategory =
        selectedCategory === 'all' || plant.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        plant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        plant.botanicalName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        plant.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        plant.idealFor.some((use) =>
          use.toLowerCase().includes(searchQuery.toLowerCase())
        );

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleQuickAdd = (plant: PlantItem) => {
    setQuickAddedId(plant.id);
    onOpenQuoteModal(plant.id);
    setTimeout(() => setQuickAddedId(null), 2500);
  };

  return (
    <section id="plants" className="py-20 lg:py-28 bg-[#F4F0EA] text-[#1A2421]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1d5337] mb-2">
              <span className="w-5 h-0.5 bg-[#C49746]" />
              <span>SPECIMEN CATALOGUE</span>
            </div>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#163828]">
              Plants That Grow With Purpose
            </h2>
            <p className="mt-2 text-sm text-stone-600 max-w-xl font-light">
              Acclimatized botanical stock ready for landscaping, commercial forestry, orchards, and luxury interiors.
            </p>
          </div>

          {/* Search Input Bar */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              placeholder="Search plants, palms, trees..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs bg-white rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#163828] focus:border-transparent transition-all shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-stone-700"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Category Interactive Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-8">
          <button
            onClick={() => onSelectCategory('all')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg whitespace-nowrap transition-all ${
              selectedCategory === 'all'
                ? 'bg-[#163828] text-white shadow-sm'
                : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
            }`}
          >
            All Categories ({FEATURED_PLANTS.length})
          </button>
          {PLANT_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-4 py-2 text-xs font-semibold rounded-lg whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#163828] text-white shadow-sm'
                  : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Plants Catalogue Grid */}
        {filteredPlants.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPlants.map((plant) => (
              <div
                key={plant.id}
                className="group bg-white rounded-2xl overflow-hidden border border-stone-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Image Section */}
                <div className="relative overflow-hidden">
                  <SafeImage
                    src={plant.image}
                    alt={`${plant.name} grown in Kadiyam Sri Gopala Krishna Nursery`}
                    aspectRatio="aspect-[4/3]"
                    categoryTag={plant.category}
                    className="transform transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Badge */}
                  {plant.badge && (
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#163828]/90 backdrop-blur-sm text-[11px] font-medium text-[#C49746] border border-[#C49746]/30">
                      {plant.badge}
                    </div>
                  )}
                  {/* Wholesale Tag */}
                  <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-sm text-[10px] font-semibold text-emerald-900 border border-emerald-100">
                    Wholesale & Retail Ready
                  </div>
                </div>

                {/* Card Info */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-mono italic text-emerald-800">
                      {plant.botanicalName}
                    </div>
                    <h3 className="font-serif-editorial text-xl font-bold text-[#163828] mt-1 group-hover:text-[#1d5337] transition-colors">
                      {plant.name}
                    </h3>
                    <p className="mt-2 text-xs text-stone-600 font-light leading-relaxed line-clamp-3">
                      {plant.description}
                    </p>

                    {/* Horticultural Quick Specs */}
                    <div className="mt-4 grid grid-cols-3 gap-2 py-3 px-3 bg-stone-50 rounded-xl border border-stone-200/60 text-[11px] text-stone-600">
                      <div className="flex flex-col items-center text-center">
                        <Sun className="w-3.5 h-3.5 text-amber-600 mb-1" />
                        <span className="text-[10px] text-stone-400">Sunlight</span>
                        <span className="font-medium truncate max-w-full">{plant.sunlight}</span>
                      </div>
                      <div className="flex flex-col items-center text-center border-x border-stone-200">
                        <Droplets className="w-3.5 h-3.5 text-blue-600 mb-1" />
                        <span className="text-[10px] text-stone-400">Water</span>
                        <span className="font-medium truncate max-w-full">{plant.waterNeed}</span>
                      </div>
                      <div className="flex flex-col items-center text-center">
                        <Ruler className="w-3.5 h-3.5 text-emerald-700 mb-1" />
                        <span className="text-[10px] text-stone-400">Height</span>
                        <span className="font-medium truncate max-w-full">{plant.matureHeight}</span>
                      </div>
                    </div>

                    {/* Ideal Applications (Clean Text) */}
                    <div className="mt-3 flex flex-wrap gap-1 text-[10px] text-stone-500">
                      <span className="text-stone-400">Ideal for:</span>
                      {plant.idealFor.slice(0, 3).map((use, i) => (
                        <span key={i} className="after:content-[','] last:after:content-none font-medium text-stone-700">
                          {use}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="mt-6 pt-4 border-t border-stone-100 flex items-center gap-2">
                    <button
                      onClick={() => onOpenPlantDetail(plant)}
                      className="flex-1 py-2.5 px-3 text-xs font-semibold text-[#163828] bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Specifications</span>
                    </button>

                    <button
                      onClick={() => handleQuickAdd(plant)}
                      className="flex-1 py-2.5 px-3 text-xs font-semibold text-white bg-[#163828] hover:bg-[#1d5337] rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      {quickAddedId === plant.id ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Quote Added</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5 text-[#C49746]" />
                          <span>Request Quote</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty Search Fallback */
          <div className="bg-white rounded-2xl p-12 text-center border border-stone-200 max-w-lg mx-auto">
            <h3 className="font-serif-editorial text-lg font-bold text-stone-800">
              No matching varieties found
            </h3>
            <p className="text-xs text-stone-500 mt-2">
              We cultivate 500+ additional varieties at our Kadiyam nursery grounds that may not be displayed online.
            </p>
            <button
              onClick={() => {
                onSelectCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 text-xs font-semibold text-emerald-900 bg-emerald-100 hover:bg-emerald-200 rounded-lg transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
