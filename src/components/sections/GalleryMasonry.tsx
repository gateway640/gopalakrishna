import React, { useState } from 'react';
import { Camera, MapPin, ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface PhotoStoryItem {
  id: string;
  title: string;
  caption: string;
  location: string;
  image: string;
  type: 'wide' | 'portrait' | 'square';
}

export const GalleryMasonry: React.FC = () => {
  const photoStory: PhotoStoryItem[] = [
    {
      id: 'wide-field-1',
      title: 'Godavari Alluvial Growing Beds',
      caption: 'Rows of hardened container nursery stock acclimatizing under natural tropical sunlight before dispatch.',
      location: 'Kadiyam, Andhra Pradesh',
      image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1400&q=85',
      type: 'wide',
    },
    {
      id: 'portrait-foliage-2',
      title: 'Acclimatized Tropical Foliage',
      caption: 'Dense chlorophyll reserves developed under 75% shade netting in Kadiyam polyhouses.',
      location: 'Nursery Polyhouse 4',
      image: 'https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=800&q=85',
      type: 'portrait',
    },
    {
      id: 'square-palms-3',
      title: 'Field-Conditioned Specimen Palms',
      caption: 'Heavy root-balls wrapped with reinforced burlap ready for crane offloading on project sites.',
      location: 'Palm Farm Sector B',
      image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=85',
      type: 'square',
    },
    {
      id: 'square-orchard-4',
      title: 'Grafted Commercial Fruit Saplings',
      caption: 'Air-layered and certified scion mother grafts selected for commercial orchard yields.',
      location: 'Grafting Division, Kadiyam',
      image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=800&q=85',
      type: 'square',
    },
    {
      id: 'wide-avenue-5',
      title: 'Civic Avenue Tree Plantation',
      caption: 'Straight central leader trunks staked to 10–14ft for municipal highway and boulevard planting.',
      location: 'Highway Supply Corridor',
      image: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=1400&q=85',
      type: 'wide',
    },
  ];

  const [activePhoto, setActivePhoto] = useState<PhotoStoryItem | null>(null);

  return (
    <section id="photographic-story" className="py-20 lg:py-28 bg-[#F4F1E7] border-b border-[#E5E9E2] text-[#20271F]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#617D45] mb-2 flex items-center gap-2">
            <Camera className="w-4 h-4 text-[#617D45]" />
            <span>NURSERY GROUNDS & CULTIVATION ARCHIVE</span>
          </div>
          <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#102F25] tracking-tight">
            Nursery Photographic Story
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#536259] leading-relaxed">
            Documenting cultivation acreage in Kadiyam, Godavari delta irrigation canals, root-ball conditioning, and commercial consignment dispatches.
          </p>
        </div>

        {/* Magazine-Style Editorial Photographic Collage */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Top Wide Feature (8 cols) */}
          <div 
            onClick={() => setActivePhoto(photoStory[0])}
            className="md:col-span-8 rounded-3xl overflow-hidden relative group cursor-pointer bg-[#0A1F18] border border-[#DCD5C5] shadow-md min-h-[360px] sm:min-h-[440px] flex flex-col justify-end p-6 sm:p-8"
          >
            <img
              src={photoStory[0].image}
              alt={photoStory[0].title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102F25]/90 via-[#102F25]/30 to-transparent" />
            <div className="relative z-10 text-white">
              <div className="flex items-center gap-2 text-xs text-[#D5E6A2] mb-1 font-medium">
                <MapPin className="w-3.5 h-3.5" />
                <span>{photoStory[0].location}</span>
              </div>
              <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold text-white">
                {photoStory[0].title}
              </h3>
              <p className="text-xs text-[#E5E9E2]/90 mt-1 max-w-xl font-light">
                {photoStory[0].caption}
              </p>
            </div>
            <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <ZoomIn className="w-4 h-4 text-white" />
            </div>
          </div>

          {/* Right Portrait Shot (4 cols) */}
          <div 
            onClick={() => setActivePhoto(photoStory[1])}
            className="md:col-span-4 rounded-3xl overflow-hidden relative group cursor-pointer bg-[#0A1F18] border border-[#DCD5C5] shadow-md min-h-[360px] sm:min-h-[440px] flex flex-col justify-end p-6 sm:p-8"
          >
            <img
              src={photoStory[1].image}
              alt={photoStory[1].title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102F25]/90 via-[#102F25]/30 to-transparent" />
            <div className="relative z-10 text-white">
              <div className="flex items-center gap-2 text-xs text-[#D5E6A2] mb-1 font-medium">
                <MapPin className="w-3.5 h-3.5" />
                <span>{photoStory[1].location}</span>
              </div>
              <h3 className="font-serif-editorial text-lg sm:text-xl font-bold text-white">
                {photoStory[1].title}
              </h3>
              <p className="text-xs text-[#E5E9E2]/90 mt-1 font-light">
                {photoStory[1].caption}
              </p>
            </div>
            <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <ZoomIn className="w-4 h-4 text-white" />
            </div>
          </div>

          {/* Bottom Left Square (4 cols) */}
          <div 
            onClick={() => setActivePhoto(photoStory[2])}
            className="md:col-span-4 rounded-3xl overflow-hidden relative group cursor-pointer bg-[#0A1F18] border border-[#DCD5C5] shadow-md min-h-[280px] flex flex-col justify-end p-6"
          >
            <img
              src={photoStory[2].image}
              alt={photoStory[2].title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102F25]/90 via-[#102F25]/30 to-transparent" />
            <div className="relative z-10 text-white">
              <span className="text-[10px] font-semibold uppercase text-[#D5E6A2]">{photoStory[2].location}</span>
              <h4 className="font-serif-editorial text-base font-bold text-white mt-0.5">{photoStory[2].title}</h4>
              <p className="text-[11px] text-[#E5E9E2]/85 mt-1 font-light line-clamp-2">{photoStory[2].caption}</p>
            </div>
          </div>

          {/* Bottom Middle Square (4 cols) */}
          <div 
            onClick={() => setActivePhoto(photoStory[3])}
            className="md:col-span-4 rounded-3xl overflow-hidden relative group cursor-pointer bg-[#0A1F18] border border-[#DCD5C5] shadow-md min-h-[280px] flex flex-col justify-end p-6"
          >
            <img
              src={photoStory[3].image}
              alt={photoStory[3].title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102F25]/90 via-[#102F25]/30 to-transparent" />
            <div className="relative z-10 text-white">
              <span className="text-[10px] font-semibold uppercase text-[#D5E6A2]">{photoStory[3].location}</span>
              <h4 className="font-serif-editorial text-base font-bold text-white mt-0.5">{photoStory[3].title}</h4>
              <p className="text-[11px] text-[#E5E9E2]/85 mt-1 font-light line-clamp-2">{photoStory[3].caption}</p>
            </div>
          </div>

          {/* Bottom Right Wide (4 cols) */}
          <div 
            onClick={() => setActivePhoto(photoStory[4])}
            className="md:col-span-4 rounded-3xl overflow-hidden relative group cursor-pointer bg-[#0A1F18] border border-[#DCD5C5] shadow-md min-h-[280px] flex flex-col justify-end p-6"
          >
            <img
              src={photoStory[4].image}
              alt={photoStory[4].title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102F25]/90 via-[#102F25]/30 to-transparent" />
            <div className="relative z-10 text-white">
              <span className="text-[10px] font-semibold uppercase text-[#D5E6A2]">{photoStory[4].location}</span>
              <h4 className="font-serif-editorial text-base font-bold text-white mt-0.5">{photoStory[4].title}</h4>
              <p className="text-[11px] text-[#E5E9E2]/85 mt-1 font-light line-clamp-2">{photoStory[4].caption}</p>
            </div>
          </div>

        </div>

      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setActivePhoto(null)}
        >
          <button
            onClick={() => setActivePhoto(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
          
          <div 
            className="max-w-4xl max-h-[85vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rounded-2xl overflow-hidden max-h-[70vh] shadow-2xl border border-white/20">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="w-auto h-auto max-h-[70vh] object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="mt-4 text-center text-white max-w-xl">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#D5E6A2]">
                {activePhoto.location}
              </div>
              <h3 className="font-serif-editorial text-xl font-bold mt-1">
                {activePhoto.title}
              </h3>
              <p className="text-xs text-stone-300 mt-1">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
