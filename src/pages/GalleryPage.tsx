import React, { useState } from 'react';
import { Image as ImageIcon, X, ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import { getGallery } from '../lib/cmsStore';
import { GalleryItem } from '../types';

export const GalleryPage: React.FC = () => {
  const galleryItems = getGallery();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  const categories = ['All', 'Campus', 'Academics', 'Sports', 'Chapel', 'Hostels', 'Events'];

  const filteredItems = selectedCategory === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedCategory);

  const handlePrev = () => {
    if (activeImageIndex === null) return;
    setActiveImageIndex((prev) => (prev! === 0 ? filteredItems.length - 1 : prev! - 1));
  };

  const handleNext = () => {
    if (activeImageIndex === null) return;
    setActiveImageIndex((prev) => (prev! === filteredItems.length - 1 ? 0 : prev! + 1));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner Tile */}
      <section className="bg-[#800000] text-white rounded-3xl p-8 sm:p-12 border border-[#990000] shadow-sm text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">Visual Tour</span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white">Campus Photo Gallery</h1>
          <p className="text-sm text-white/90 max-w-2xl mx-auto font-normal leading-relaxed">
            Explore moments from academic practicals, chapel worship, athletic galas, and life on Bugema Hill.
          </p>
        </div>
      </section>

      {/* Category Filter Pills */}
      <section className="bg-white border border-[#e5e5e0] rounded-3xl p-4 shadow-xs flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2 rounded-full text-xs font-bold transition-all border ${
              selectedCategory === cat
                ? 'bg-[#800000] text-white border-[#800000] shadow-xs'
                : 'bg-[#f9f9f5] text-[#525252] border-[#e5e5e0] hover:border-[#800000]/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* Gallery Grid */}
      <section>
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 text-[#666666] text-xs">
            No images currently available in the "{selectedCategory}" category.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                onClick={() => setActiveImageIndex(index)}
                className="group relative bg-white border border-[#e5e5e0] rounded-3xl overflow-hidden cursor-pointer hover:border-[#800000]/40 transition-all shadow-xs"
              >
                <div className="h-64 overflow-hidden relative bg-[#f9f9f5]">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-[#1a1a1a]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="p-3 rounded-full bg-[#800000] text-white font-bold shadow-md">
                      <ImageIcon className="w-5 h-5 text-[#d4af37]" />
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-1">
                  <span className="text-[10px] font-bold text-[#800000] uppercase tracking-wider">
                    {item.category}
                  </span>
                  <h3 className="font-serif font-bold text-sm text-[#1a1a1a] group-hover:text-[#800000] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#525252] line-clamp-2">{item.caption}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* LIGHTBOX MODAL */}
      {activeImageIndex !== null && (
        <div className="fixed inset-0 z-50 bg-[#1a1a1a]/80 backdrop-blur-md flex items-center justify-center p-4">
          
          <button
            onClick={() => setActiveImageIndex(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/20 text-white hover:bg-white/30"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={handlePrev}
            className="absolute left-4 p-3 rounded-full bg-white/20 text-white hover:bg-white/30"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="max-w-4xl w-full space-y-4 text-center">
            <img
              src={filteredItems[activeImageIndex].imageUrl}
              alt={filteredItems[activeImageIndex].title}
              className="max-h-[70vh] max-w-full mx-auto rounded-3xl object-contain shadow-2xl border border-white/20"
              referrerPolicy="no-referrer"
            />
            <div className="space-y-1 max-w-xl mx-auto text-white">
              <span className="text-xs font-bold uppercase text-[#d4af37]">
                {filteredItems[activeImageIndex].category}
              </span>
              <h3 className="font-serif font-bold text-lg text-white">
                {filteredItems[activeImageIndex].title}
              </h3>
              <p className="text-xs text-white/80">
                {filteredItems[activeImageIndex].caption}
              </p>
            </div>
          </div>

          <button
            onClick={handleNext}
            className="absolute right-4 p-3 rounded-full bg-white/20 text-white hover:bg-white/30"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

        </div>
      )}

    </div>
  );
};
