import React, { useState, useEffect } from 'react';
import { PRODUCTS } from '../data/fritamData';
import { QuoteRequestData } from '../types';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProduct?: string;
  initialCategory?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose, initialProduct, initialCategory }) => {
  const [formData, setFormData] = useState<QuoteRequestData>({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    country: 'France',
    selectedCategory: initialCategory || 'AGRUMES',
    selectedProduct: initialProduct || 'Clémentine Nadorcott & Nour',
    estimatedQuantity: '20',
    unit: 'tonnes',
    packagingPreference: 'Carton télescopique 10kg',
    incoterm: 'FOB',
    destinationPort: 'Port de Marseille / Rotterdam',
    targetDate: '',
    additionalNotes: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialProduct) {
      setFormData((prev) => ({ ...prev, selectedProduct: initialProduct }));
    }
    if (initialCategory) {
      setFormData((prev) => ({ ...prev, selectedCategory: initialCategory }));
    }
  }, [initialProduct, initialCategory]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const currentCategoryProducts = PRODUCTS.filter((p) => p.category === formData.selectedCategory);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-10 shadow-2xl relative border border-slate-100">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-11 h-11 rounded-full bg-slate-100 text-slate-600 hover:bg-rose-500 hover:text-white flex items-center justify-center transition-colors z-10"
        >
          <i className="fa-solid fa-xmark text-lg"></i>
        </button>

        {submitted ? (
          <div className="py-12 text-center space-y-6">
            <div className="w-20 h-20 bg-[#4B8F1D] text-white rounded-full flex items-center justify-center text-4xl mx-auto shadow-xl shadow-[#4B8F1D]/30">
              <i className="fa-solid fa-calculator"></i>
            </div>
            
            <div className="space-y-2 max-w-lg mx-auto">
              <span className="text-xs font-extrabold text-[#F58220] uppercase tracking-wider">Demande enregistrée</span>
              <h3 className="text-3xl font-extrabold text-slate-900">Merci pour votre Cotation !</h3>
              <p className="text-slate-600 text-sm">
                Votre demande de devis concernant <strong>{formData.estimatedQuantity} {formData.unit}</strong> de <strong>{formData.selectedProduct}</strong> vers <strong>{formData.country}</strong> a été transmise au pôle Exportation de <strong>FRITAM SARL</strong>.
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-600 max-w-md mx-auto space-y-1 text-left">
              <p><strong>Référence Devis :</strong> FRT-{Math.floor(100000 + Math.random() * 900000)}</p>
              <p><strong>Incoterm :</strong> {formData.incoterm} - {formData.destinationPort}</p>
              <p><strong>Conditionnement :</strong> {formData.packagingPreference}</p>
              <p><strong>Contact commercial :</strong> +212 6 66 83 15 84 / contact@fritam.ma</p>
            </div>

            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-8 py-3 bg-[#4B8F1D] text-white font-bold rounded-xl hover:bg-[#3a7116] transition-colors"
            >
              Fermer et retourner au site
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            
            {/* Header */}
            <div className="space-y-2 border-b border-slate-100 pb-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F58220]/10 text-[#F58220] text-xs font-bold uppercase tracking-wider">
                <i className="fa-solid fa-calculator"></i>
                <span>Calculateur & Demande de Devis Instantané</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Demande de Cotation Export <span className="text-[#4B8F1D]">FRITAM SARL</span>
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm">
                Indiquez vos besoins en fruits, légumes, agrumes ou herbes. Notre équipe commerciale étudie vos spécifications frigorifiques sous 24h.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Step 1: Product & Quantity */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-4">
                <h4 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#4B8F1D] text-white text-xs flex items-center justify-center">1</span>
                  <span>Sélection du Produit & Volume</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Category */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Catégorie</label>
                    <select
                      value={formData.selectedCategory}
                      onChange={(e) => {
                        const newCat = e.target.value;
                        const firstProd = PRODUCTS.find((p) => p.category === newCat)?.name || '';
                        setFormData({ ...formData, selectedCategory: newCat, selectedProduct: firstProd });
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 text-sm focus:ring-2 focus:ring-[#4B8F1D]"
                    >
                      <option value="AGRUMES">Agrumes (Clémentines, Oranges, Citrons)</option>
                      <option value="LEGUMES">Légumes (Tomates cerises, Poivrons, Haricots)</option>
                      <option value="FRITAM">Fruits (Berries, Avocats, Pastèques)</option>
                      <option value="HERBES">Herbes Aromatiques (Menthe, Persil, Basilic)</option>
                    </select>
                  </div>

                  {/* Product */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Produit Spécifique</label>
                    <select
                      value={formData.selectedProduct}
                      onChange={(e) => setFormData({ ...formData, selectedProduct: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 text-sm focus:ring-2 focus:ring-[#4B8F1D]"
                    >
                      {currentCategoryProducts.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                      <option value="Autre produit sur demande">Autre variété sur demande</option>
                    </select>
                  </div>

                  {/* Quantity */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Quantité Estimée</label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        min="1"
                        required
                        value={formData.estimatedQuantity}
                        onChange={(e) => setFormData({ ...formData, estimatedQuantity: e.target.value })}
                        className="w-1/2 px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 text-sm focus:ring-2 focus:ring-[#4B8F1D]"
                      />
                      <select
                        value={formData.unit}
                        onChange={(e) => setFormData({ ...formData, unit: e.target.value as any })}
                        className="w-1/2 px-3 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 text-sm"
                      >
                        <option value="tonnes">Tonnes</option>
                        <option value="palettes">Palettes</option>
                        <option value="conteneurs">Conteneurs 40ft Reefer</option>
                      </select>
                    </div>
                  </div>

                  {/* Packaging */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Type de Conditionnement</label>
                    <select
                      value={formData.packagingPreference}
                      onChange={(e) => setFormData({ ...formData, packagingPreference: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 text-sm"
                    >
                      <option value="Carton télescopique 10kg">Carton télescopique 10kg / 15kg</option>
                      <option value="Barquettes plastique 250g/500g">Barquettes Ravier 250g / 500g</option>
                      <option value="Plateau IFCO / Caisse bois">Plateau IFCO / Bois alvéolé</option>
                      <option value="Filet Girsac 1kg/2kg">Filet Girsac 1kg / 2kg</option>
                      <option value="Emballage personnalisé">Packaging sur-mesure sous marque client</option>
                    </select>
                  </div>

                </div>
              </div>

              {/* Step 2: Logistics & Incoterm */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-4">
                <h4 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#F58220] text-white text-xs flex items-center justify-center">2</span>
                  <span>Logistique, Incoterm & Destination</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Incoterm */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Incoterm Souhaité</label>
                    <select
                      value={formData.incoterm}
                      onChange={(e) => setFormData({ ...formData, incoterm: e.target.value as any })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 text-sm"
                    >
                      <option value="FOB">FOB (Port Tanger Med / Agadir)</option>
                      <option value="CIF">CIF (Coût, Assurance & Fret)</option>
                      <option value="CFR">CFR (Coût & Fret)</option>
                      <option value="DDP">DDP (Rendu Droits Acquittés)</option>
                    </select>
                  </div>

                  {/* Destination Country */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Pays de Destination</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: France, Royaume-Uni, EAU..."
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 text-sm"
                    />
                  </div>

                  {/* Destination Port/City */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Port / Entrepôt Final</label>
                    <input
                      type="text"
                      placeholder="Ex: Port de Marseille / Rungis"
                      value={formData.destinationPort}
                      onChange={(e) => setFormData({ ...formData, destinationPort: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Step 3: Contact Details */}
              <div className="space-y-4">
                <h4 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs flex items-center justify-center">3</span>
                  <span>Coordonnées de l'Acheteur</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Nom Complet *</label>
                    <input
                      type="text"
                      required
                      placeholder="Nom & Prénom"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Société / Importateur *</label>
                    <input
                      type="text"
                      required
                      placeholder="Nom de l'entreprise"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Email Professionnel *</label>
                    <input
                      type="email"
                      required
                      placeholder="email@societe.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Téléphone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+33 6 00 00 00 00"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Submit */}
              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl text-sm hover:bg-slate-200"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-8 py-3.5 bg-[#F58220] hover:bg-[#d96d13] text-white font-extrabold rounded-xl shadow-lg shadow-[#F58220]/30 transition-all flex items-center gap-2 text-sm"
                >
                  {loading ? (
                    <>
                      <i className="fa-solid fa-spinner animate-spin"></i>
                      <span>Génération de la cotation...</span>
                    </>
                  ) : (
                    <>
                      <i className="fa-solid fa-paper-plane"></i>
                      <span>Envoyer la demande de devis</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
};
