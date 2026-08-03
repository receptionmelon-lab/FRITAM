import React, { useState } from 'react';
import { ACTIVITIES } from '../data/fritamData';
import { ActivityItem } from '../types';

interface ActivitiesSectionProps {
  openQuoteModal: () => void;
}

export const ActivitiesSection: React.FC<ActivitiesSectionProps> = ({ openQuoteModal }) => {
  const [selectedActivity, setSelectedActivity] = useState<ActivityItem | null>(null);

  return (
    <section id="services" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Subtle Gradient & Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#4B8F1D]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F58220]/20 text-[#F58220] border border-[#F58220]/30 text-xs font-bold uppercase tracking-wider">
            <i className="fa-solid fa-gears"></i>
            <span>Nos Domaines d'Expertise</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Nos Activités <span className="text-[#4B8F1D]">Principales</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg">
            Une chaîne de valeur intégrée de A à Z assurant la préservation optimale de la fraîcheur, du champ jusqu'à l'assiette du consommateur international.
          </p>
        </div>

        {/* 6 Animated Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ACTIVITIES.map((act) => (
            <div
              key={act.id}
              onClick={() => setSelectedActivity(act)}
              className="group relative bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-[#4B8F1D] rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#4B8F1D]/20 cursor-pointer overflow-hidden flex flex-col justify-between"
            >
              {/* Card Background Subtle Image */}
              <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                <img
                  src={act.bgImage}
                  alt={act.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              <div className="relative z-10 space-y-6">
                
                {/* Icon Container */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#4B8F1D] to-[#3a7116] flex items-center justify-center text-white text-2xl shadow-lg shadow-[#4B8F1D]/30 group-hover:scale-110 group-hover:bg-[#F58220] transition-all duration-300">
                  <i className={`fa-solid ${act.icon}`}></i>
                </div>

                {/* Title & Short Desc */}
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold text-white group-hover:text-[#F58220] transition-colors">
                    {act.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {act.shortDesc}
                  </p>
                </div>

                {/* Features Pill List */}
                <ul className="space-y-2 text-xs text-slate-300 pt-2">
                  {act.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <i className="fa-solid fa-check text-[#4B8F1D]"></i>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

              </div>

              {/* Bottom Action Arrow */}
              <div className="relative z-10 pt-6 mt-6 border-t border-slate-700/50 flex items-center justify-between text-xs font-bold text-[#4B8F1D] group-hover:text-[#F58220] transition-colors">
                <span>En savoir plus</span>
                <i className="fa-solid fa-arrow-right transform group-hover:translate-x-2 transition-transform"></i>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-16 bg-gradient-to-r from-[#4B8F1D] via-[#3a7116] to-slate-900 rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl border border-white/10">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Besoin d'une prestation de conditionnement ou d'exportation ?
            </h3>
            <p className="text-slate-200 text-sm sm:text-base">
              Nos ingénieurs et spécialistes logistiques étudient votre cahier des charges en moins de 24h.
            </p>
          </div>
          <button
            onClick={openQuoteModal}
            className="px-8 py-4 bg-[#F58220] hover:bg-[#d96d13] text-white font-extrabold rounded-2xl shadow-xl shadow-[#F58220]/40 transition-all hover:scale-105 shrink-0 flex items-center gap-3"
          >
            <i className="fa-solid fa-paper-plane"></i>
            <span>Obtenir un devis sur-mesure</span>
          </button>
        </div>

      </div>

      {/* Activity Detail Modal */}
      {selectedActivity && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-2xl w-full p-6 sm:p-8 text-white relative shadow-2xl">
            <button
              onClick={() => setSelectedActivity(null)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-slate-800 text-slate-400 hover:bg-rose-500 hover:text-white flex items-center justify-center transition-colors"
            >
              <i className="fa-solid fa-xmark text-lg"></i>
            </button>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#4B8F1D] flex items-center justify-center text-white text-2xl shadow-lg">
                  <i className={`fa-solid ${selectedActivity.icon}`}></i>
                </div>
                <div>
                  <span className="text-xs font-bold text-[#F58220] uppercase tracking-wider">Expertise FRITAM SARL</span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white">{selectedActivity.title}</h3>
                </div>
              </div>

              <p className="text-slate-300 text-base leading-relaxed">
                {selectedActivity.fullDesc}
              </p>

              <div className="space-y-3 bg-slate-800/80 p-4 rounded-2xl border border-slate-700">
                <h4 className="font-bold text-sm text-[#4B8F1D]">Points Forts & Équipements :</h4>
                <ul className="space-y-2 text-sm text-slate-300">
                  {selectedActivity.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <i className="fa-solid fa-circle-check text-[#F58220]"></i>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-slate-800">
                <button
                  onClick={() => setSelectedActivity(null)}
                  className="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl transition-colors"
                >
                  Fermer
                </button>
                <button
                  onClick={() => {
                    setSelectedActivity(null);
                    openQuoteModal();
                  }}
                  className="px-6 py-2.5 bg-[#F58220] hover:bg-[#d96d13] text-white font-bold rounded-xl transition-colors flex items-center gap-2"
                >
                  <i className="fa-solid fa-calculator"></i>
                  <span>Demander une Cotation</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
