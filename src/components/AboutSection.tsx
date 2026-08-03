import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/fritamData';

interface AboutSectionProps {
  setActiveTab: (tab: string) => void;
  openQuoteModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ setActiveTab, openQuoteModal }) => {
  const [showFullModal, setShowFullModal] = useState(false);

  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      {/* Decorative subtle background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#4B8F1D]/5 rounded-full filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F58220]/5 rounded-full filter blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image Composition & Badge */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-100 group">
              <img
                src="/src/assets/images/fritam_hero_pack_1785749439711.jpg"
                alt="FRITAM SARL Station de Conditionnement"
                referrerPolicy="no-referrer"
                className="w-full h-[450px] sm:h-[520px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6 text-white p-4 rounded-2xl bg-slate-900/60 backdrop-blur-md border border-white/20">
                <p className="text-xs font-bold uppercase tracking-widest text-[#F58220]">
                  Station Agréée EACCE / Morocco FoodEx
                </p>
                <p className="text-sm sm:text-base font-semibold mt-1">
                  Marrakech (Tamansourt, Commune Harbil), Maroc
                </p>
              </div>
            </div>

            {/* Floating Experience Badge */}
            <div className="absolute -bottom-6 -right-2 sm:-right-6 bg-gradient-to-br from-[#4B8F1D] to-[#3a7116] text-white p-6 rounded-2xl shadow-xl shadow-[#4B8F1D]/30 border-2 border-white max-w-[200px] text-center transform hover:scale-105 transition-transform">
              <span className="block text-4xl sm:text-5xl font-extrabold tracking-tight">15+</span>
              <span className="text-xs uppercase font-bold tracking-wider mt-1 block text-slate-100">
                Années d'Excellence Export
              </span>
            </div>
          </div>

          {/* Right Column: Text Content */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4B8F1D]/10 text-[#4B8F1D] font-bold text-xs uppercase tracking-wider">
              <i className="fa-solid fa-building-flag"></i>
              <span>À Propos de FRITAM SARL</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Spécialiste Marocain de <span className="text-[#4B8F1D]">l'Emballage</span>, <span className="text-[#F58220]">Conditionnement</span> & Export
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Basée au cœur de la région de Marrakech (Tamansourt, Commune Harbil), <strong>FRITAM SARL</strong> est une entreprise leader dédiée à l'emballage, au conditionnement frigorifique de pointe et à l'exportation internationale de fruits frais, légumes, agrumes et herbes aromatiques de haute qualité.
            </p>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Notre vocation est de faire rayonner la richesse de la terre marocaine sur les marchés internationaux les plus exigeants (Union Européenne, Royaume-Uni, Amérique du Nord, Moyen-Orient) en garantissant une fraîcheur irréprochable et le respect rigoureux des standards sanitaires mondiaux.
            </p>

            {/* Key Expertise Grid */}
            <div className="grid grid-cols-2 gap-4 py-2">
              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="w-10 h-10 rounded-lg bg-[#4B8F1D]/10 text-[#4B8F1D] flex items-center justify-center shrink-0">
                  <i className="fa-solid fa-boxes-packing text-lg"></i>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Emballage Sur-Mesure</h4>
                  <p className="text-xs text-slate-500">Cartons, barquettes, filets</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="w-10 h-10 rounded-lg bg-[#F58220]/10 text-[#F58220] flex items-center justify-center shrink-0">
                  <i className="fa-solid fa-[#F58220] fa-shield-cat text-lg"></i>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Normes Certifiées</h4>
                  <p className="text-xs text-slate-500">GLOBALG.A.P, BRC, IFS</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="w-10 h-10 rounded-lg bg-[#4B8F1D]/10 text-[#4B8F1D] flex items-center justify-center shrink-0">
                  <i className="fa-solid fa-snowflake text-lg"></i>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Chaîne du Froid</h4>
                  <p className="text-xs text-slate-500">Stockage & transport frigo</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="w-10 h-10 rounded-lg bg-[#F58220]/10 text-[#F58220] flex items-center justify-center shrink-0">
                  <i className="fa-solid fa-globe text-lg"></i>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Réseau Mondial</h4>
                  <p className="text-xs text-slate-500">Plus de 25 pays servis</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => setShowFullModal(true)}
                className="px-6 py-3.5 bg-[#4B8F1D] hover:bg-[#3a7116] text-white font-bold rounded-xl shadow-lg shadow-[#4B8F1D]/25 transition-all flex items-center gap-2"
              >
                <span>Lire Plus</span>
                <i className="fa-solid fa-arrow-right text-xs"></i>
              </button>

              <button
                onClick={openQuoteModal}
                className="px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-xl transition-all flex items-center gap-2"
              >
                <i className="fa-solid fa-calculator text-[#F58220]"></i>
                <span>Demande de devis</span>
              </button>
            </div>

          </div>

        </div>
      </div>

      {/* Expanded Modal for "Lire Plus" */}
      {showFullModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative">
            <button
              onClick={() => setShowFullModal(false)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-slate-100 text-slate-600 hover:bg-rose-500 hover:text-white flex items-center justify-center transition-colors"
            >
              <i className="fa-solid fa-xmark text-lg"></i>
            </button>

            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4B8F1D]/10 text-[#4B8F1D] text-xs font-bold uppercase">
                FRITAM SARL • Histoire & Valeurs
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                L'Engagement Qualité & Traçabilité de FRITAM SARL
              </h3>

              <div className="prose prose-slate max-w-none space-y-4 text-slate-600">
                <p>
                  Créée avec l’ambition d’offrir un service clé en main d’excellence dans la filière horticole marocaine, <strong>FRITAM SARL</strong> s'est imposée comme une référence incontournable du conditionnement et de l'exportation de produits frais.
                </p>
                <p>
                  Notre station moderne implantée à Tamansourt (Commune Harbil, Marrakech) est stratégiquement positionnée à proximité des principaux bassins de production agricole du Maroc : le Souss-Massa, le Haouz, le Gharb et le Saïss. Cette géolocalisation optimale réduit au strict minimum le temps entre la récolte dans les champs et le placement en chambre froide.
                </p>
                
                <h4 className="text-lg font-bold text-slate-900 pt-2">Nos 5 Piliers Stratégiques :</h4>
                <ul className="space-y-2 list-none pl-0">
                  <li className="flex items-start gap-3">
                    <i className="fa-solid fa-circle-check text-[#4B8F1D] mt-1"></i>
                    <span><strong>Sélection à la Source :</strong> Partenariats exclusifs avec des producteurs certifiés GLOBALG.A.P respectant l’agriculture raisonnée.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <i className="fa-solid fa-circle-check text-[#4B8F1D] mt-1"></i>
                    <span><strong>Tri Optique Avancé :</strong> Lignes électroniques de haute précision préservant l’intégrité physique de chaque fruit ou légume.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <i className="fa-solid fa-circle-check text-[#4B8F1D] mt-1"></i>
                    <span><strong>Contrôle Sanitaire MRL :</strong> Analyse systématique en laboratoire afin d’assurer la parfaite conformité aux normes MRL européennes.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <i className="fa-solid fa-circle-check text-[#4B8F1D] mt-1"></i>
                    <span><strong>Logistique Réfrigérée Intégrée :</strong> Transport sécurisé sous atmosphère contrôlée de la station jusqu’au port ou client final.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <i className="fa-solid fa-circle-check text-[#4B8F1D] mt-1"></i>
                    <span><strong>Flexibilité & Sur-Mesure :</strong> Personnalisation intégrale des emballages, marques privées et formats de distribution.</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button
                  onClick={() => setShowFullModal(false)}
                  className="px-6 py-2.5 bg-[#4B8F1D] text-white font-bold rounded-xl hover:bg-[#3a7116] transition-colors"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
