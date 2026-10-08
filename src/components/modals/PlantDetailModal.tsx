import React from 'react';
import { PlantItem } from '../../types';
import { SafeImage } from '../common/SafeImage';
import { X, Sun, Droplets, Ruler, CheckCircle, ShoppingBag, ShieldCheck } from 'lucide-react';

interface PlantDetailModalProps {
  plant: PlantItem | null;
  onClose: () => void;
  onInquire: (plantId: string) => void;
}

export const PlantDetailModal: React.FC<PlantDetailModalProps> = ({
  plant,
  onClose,
  onInquire,
}) => {
  if (!plant) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-[#FAF8F5] w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl border border-stone-300 relative my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close details"
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Plant Image */}
          <div className="relative h-64 md:h-full bg-stone-900">
            <SafeImage
              src={plant.image}
              alt={plant.name}
              aspectRatio="h-full w-full"
              categoryTag={plant.category}
              className="h-full w-full object-cover"
            />
            {plant.badge && (
              <div className="absolute bottom-4 left-4 px-3 py-1 rounded-md bg-[#163828]/95 backdrop-blur-sm text-xs font-medium text-[#C49746] border border-[#C49746]/40">
                {plant.badge}
              </div>
            )}
          </div>

          {/* Plant Specs & Details */}
          <div className="p-6 sm:p-8 flex flex-col justify-between max-h-[80vh] overflow-y-auto">
            <div>
              <span className="text-xs font-mono italic text-emerald-800 font-semibold">
                {plant.botanicalName}
              </span>
              <h3 className="font-serif-editorial text-2xl font-bold text-[#163828] mt-1">
                {plant.name}
              </h3>

              <p className="mt-3 text-xs sm:text-sm text-stone-600 font-light leading-relaxed">
                {plant.description}
              </p>

              {/* Botanical Parameters */}
              <div className="mt-5 grid grid-cols-3 gap-2 p-3 bg-stone-100 rounded-xl border border-stone-200 text-center text-xs">
                <div>
                  <Sun className="w-4 h-4 text-amber-600 mx-auto mb-1" />
                  <div className="text-[10px] text-stone-500">Sunlight</div>
                  <div className="font-semibold text-stone-800">{plant.sunlight}</div>
                </div>
                <div className="border-x border-stone-200">
                  <Droplets className="w-4 h-4 text-blue-600 mx-auto mb-1" />
                  <div className="text-[10px] text-stone-500">Watering</div>
                  <div className="font-semibold text-stone-800">{plant.waterNeed}</div>
                </div>
                <div>
                  <Ruler className="w-4 h-4 text-emerald-700 mx-auto mb-1" />
                  <div className="text-[10px] text-stone-500">Mature Height</div>
                  <div className="font-semibold text-stone-800">{plant.matureHeight}</div>
                </div>
              </div>

              {/* Container Sizes Available */}
              <div className="mt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#163828] mb-2">
                  Available Nursery Specifications:
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {plant.containerSizes.map((size, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-white border border-stone-200 text-xs text-stone-700 font-medium"
                    >
                      ✓ {size}
                    </span>
                  ))}
                </div>
              </div>

              {/* Recommended Applications */}
              <div className="mt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#163828] mb-2">
                  Ideal Landscape Uses:
                </h4>
                <div className="space-y-1 text-xs text-stone-600">
                  {plant.idealFor.map((use, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{use}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Action CTA */}
            <div className="mt-6 pt-4 border-t border-stone-200 flex items-center gap-3">
              <button
                onClick={() => {
                  onClose();
                  onInquire(plant.id);
                }}
                className="w-full py-3 px-4 text-xs font-semibold text-white bg-[#163828] hover:bg-[#1d5337] rounded-xl transition-all shadow flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4 text-[#C49746]" />
                <span>Add to Wholesale Quote</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
