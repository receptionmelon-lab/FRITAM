import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/fritamData';
import { GalleryItem } from '../types';

export const GallerySection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filterTabs = [
    { id: 'all', label: 'Toutes les photos' },
    { id: 'conditionnement', label: 'Conditionnement' },
    { id: 'champs', label: 'Nos Vergers' },
    { id: 'export', label: 'Export & Logistique' },
    { id: 'qualite', label: 'Contrôle Qualité' },
  ];

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (activeFilter === 'all') return true;
    return item.category === activeFilter;
  });

  return (
    <section id="galerie" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4B8F1D]/10 text-[#4B8F1D] text-xs font-bold uppercase tracking-wider">
            <i className="fa-solid fa-[#4B8F1D] fa-images"></i>
            <span>Médiathèque Professionnelle</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Galerie <span className="text-[#4B8F1D]">Photos</span> & Installation
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Découvrez en images nos infrastructures de conditionnement à Tamansourt, nos vergers partenaires et le soin apporté à chaque conteneur expédié.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
                  isActive
                    ? 'bg-[#4B8F1D] text-white shadow-lg shadow-[#4B8F1D]/25 scale-105'
                    : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Masonry / Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className="group relative rounded-2xl overflow-hidden bg-slate-900 shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer h-72"
            >
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 space-y-1 transform group-hover:translate-y-0 transition-transform">
                <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded bg-[#F58220] text-white uppercase tracking-wider inline-block">
                  {item.categoryLabel}
                </span>
                <h3 className="text-lg font-bold text-white group-hover:text-[#4B8F1D] transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-300 text-xs line-clamp-2">
                  {item.caption}
                </p>
              </div>

              {/* Zoom Icon Badge */}
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-900/60 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:scale-105">
                <i className="fa-solid fa-magnifying-glass-plus text-sm"></i>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-200">
          <button
            onClick={() => setLightboxItem(null)}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-slate-800 text-white hover:bg-rose-500 flex items-center justify-center transition-colors z-20"
          >
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>

          <div className="max-w-4xl w-full bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800 relative">
            <div className="max-h-[75vh] overflow-hidden flex items-center justify-center bg-black">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
            <div className="p-6 bg-slate-900 text-white space-y-2 border-t border-slate-800">
              <span className="text-xs font-bold text-[#F58220] uppercase tracking-wider">
                {lightboxItem.categoryLabel}
              </span>
              <h3 className="text-xl font-bold">{lightboxItem.title}</h3>
              <p className="text-slate-300 text-sm">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
