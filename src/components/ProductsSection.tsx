import React, { useState, useMemo } from 'react';
import { PRODUCTS } from '../data/fritamData';
import { ProductItem, CategoryType } from '../types';

interface ProductsSectionProps {
  openQuoteModalWithProduct?: (productName: string, category: string) => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({ openQuoteModalWithProduct }) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProductModal, setActiveProductModal] = useState<ProductItem | null>(null);

  const categories = [
    { id: 'ALL' as CategoryType, label: 'Tous les produits', icon: 'fa-cubes' },
    { id: 'LEGUMES' as CategoryType, label: 'Légumes', icon: 'fa-carrot' },
    { id: 'FRUITS' as CategoryType, label: 'Fruits', icon: 'fa-apple-whole' },
    { id: 'AGRUMES' as CategoryType, label: 'Agrumes', icon: 'fa-lemon' },
    { id: 'HERBES' as CategoryType, label: 'Herbes Aromatiques', icon: 'fa-seedling' },
  ];

  // All 40+ products from prompt
  const allProductsList = useMemo(() => {
    return PRODUCTS;
  }, []);

  const filteredProducts = useMemo(() => {
    return allProductsList.filter((item) => {
      const matchesCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.origin.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery, allProductsList]);

  return (
    <section id="produits" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4B8F1D]/10 text-[#4B8F1D] text-xs font-bold uppercase tracking-wider">
            <i className="fa-solid fa-[#4B8F1D] fa-basket-shopping"></i>
            <span>Catalogue d'Exportation</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Nos Produits <span className="text-[#4B8F1D]">Sélectionnés</span> du Maroc
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Fruits, légumes, agrumes et herbes aromatiques de fraîcheur supérieure, cultivés dans les plus beaux terroirs marocains et conditionnés aux normes internationales.
          </p>
        </div>

        {/* Category Tabs & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 w-full md:w-auto">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2.5 ${
                    isActive
                      ? 'bg-[#4B8F1D] text-white shadow-lg shadow-[#4B8F1D]/25 scale-105'
                      : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  <i className={`fa-solid ${cat.icon}`}></i>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
            <input
              type="text"
              placeholder="Rechercher un produit..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#4B8F1D] text-slate-800 shadow-sm"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <i className="fa-solid fa-circle-xmark"></i>
              </button>
            )}
          </div>

        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
            >
              <div>
                {/* Product Image & Badge */}
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                    {product.categoryLabel}
                  </div>
                  {product.featured && (
                    <div className="absolute top-3 right-3 bg-[#F58220] text-white text-[10px] font-extrabold px-2 py-0.5 rounded uppercase shadow-sm">
                      Best-Seller
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-5 space-y-3">
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#4B8F1D] transition-colors">
                    {product.name}
                  </h3>

                  <p className="text-slate-600 text-xs line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="space-y-1.5 text-xs text-slate-500 pt-2 border-t border-slate-100">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-700">Saison :</span>
                      <span className="text-[#4B8F1D] font-bold">{product.seasonality}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-700">Origine :</span>
                      <span>{product.origin}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Action Bar */}
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => setActiveProductModal(product)}
                  className="px-3.5 py-2 bg-white hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-lg border border-slate-200 transition-colors flex items-center gap-1.5"
                >
                  <i className="fa-solid fa-circle-info text-[#4B8F1D]"></i>
                  <span>Fiche Produit</span>
                </button>

                <button
                  onClick={() => {
                    if (openQuoteModalWithProduct) {
                      openQuoteModalWithProduct(product.name, product.category);
                    }
                  }}
                  className="px-3.5 py-2 bg-[#F58220] hover:bg-[#d96d13] text-white font-bold text-xs rounded-lg transition-colors flex items-center gap-1 shadow-sm"
                >
                  <i className="fa-solid fa-calculator"></i>
                  <span>Devis</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-300">
            <i className="fa-solid fa-basket-shopping text-4xl text-slate-300 mb-3"></i>
            <h3 className="text-lg font-bold text-slate-700">Aucun produit trouvé</h3>
            <p className="text-xs text-slate-500 mt-1">Essayez un autre mot-clé ou réinitialisez la catégorie.</p>
            <button
              onClick={() => { setSelectedCategory('ALL'); setSearchQuery(''); }}
              className="mt-4 px-4 py-2 bg-[#4B8F1D] text-white font-bold text-xs rounded-xl"
            >
              Voir tous les produits
            </button>
          </div>
        )}

      </div>

      {/* Product Detail Modal */}
      {activeProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative">
            <button
              onClick={() => setActiveProductModal(null)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-slate-100 text-slate-600 hover:bg-rose-500 hover:text-white flex items-center justify-center transition-colors z-10"
            >
              <i className="fa-solid fa-xmark text-lg"></i>
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              <div className="md:col-span-5 h-64 md:h-full rounded-2xl overflow-hidden bg-slate-100 relative">
                <img
                  src={activeProductModal.image}
                  alt={activeProductModal.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 bg-slate-900/80 text-white text-xs font-bold px-3 py-1 rounded-md">
                  {activeProductModal.categoryLabel}
                </div>
              </div>

              <div className="md:col-span-7 space-y-4">
                <div>
                  <span className="text-xs font-extrabold text-[#F58220] uppercase tracking-wider">FRITAM Export Specification</span>
                  <h3 className="text-2xl font-extrabold text-slate-900">{activeProductModal.name}</h3>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed">
                  {activeProductModal.description}
                </p>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-slate-200">
                    <span className="font-bold text-slate-700">Période de Disponibilité :</span>
                    <span className="text-[#4B8F1D] font-bold">{activeProductModal.seasonality}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-200">
                    <span className="font-bold text-slate-700">Température de Transport :</span>
                    <span className="font-semibold">{activeProductModal.optimalTemp}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-200">
                    <span className="font-bold text-slate-700">Régions de Production :</span>
                    <span>{activeProductModal.origin}</span>
                  </div>
                  <div className="py-1">
                    <span className="font-bold text-slate-700 block mb-1">Options de Conditionnement :</span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeProductModal.packagingOptions.map((opt, i) => (
                        <span key={i} className="bg-white border border-slate-200 text-slate-700 font-medium px-2 py-0.5 rounded-md text-[11px]">
                          {opt}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-3 flex items-center justify-between gap-3">
                  <button
                    onClick={() => setActiveProductModal(null)}
                    className="px-4 py-2 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-200"
                  >
                    Fermer
                  </button>

                  <button
                    onClick={() => {
                      const prodName = activeProductModal.name;
                      const catName = activeProductModal.category;
                      setActiveProductModal(null);
                      if (openQuoteModalWithProduct) {
                        openQuoteModalWithProduct(prodName, catName);
                      }
                    }}
                    className="px-5 py-2.5 bg-[#F58220] hover:bg-[#d96d13] text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-md shadow-[#F58220]/30"
                  >
                    <i className="fa-solid fa-calculator"></i>
                    <span>Commander / Demander un Devis</span>
                  </button>
                </div>

              </div>

            </div>
          </div>
        </div>
      )}
    </section>
  );
};
