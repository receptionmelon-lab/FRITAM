import React from 'react';

export const QualityCertifications: React.FC = () => {
  const certifications = [
    {
      name: 'GLOBALG.A.P.',
      badge: 'Agriculture Raisonnée',
      desc: 'Certification internationale garantissant les bonnes pratiques agricoles, le respect de la santé au travail et la sécurité alimentaire.',
      icon: 'fa-seedling'
    },
    {
      name: 'BRCGS Food Safety',
      badge: 'Grade A+ Certified',
      desc: 'Standard mondial pour la sécurité des denrées alimentaires dans nos installations de tri et de conditionnement.',
      icon: 'fa-shield-halved'
    },
    {
      name: 'IFS Food',
      badge: 'Standard International',
      desc: 'Reconnaissance officielle par la GFSI assurant l’hygiène, la maîtrise des risques contamination et la qualité des procédés.',
      icon: 'fa-ribbon'
    },
    {
      name: 'EACCE / Morocco FoodEx',
      badge: 'Agrément Gouvernemental',
      desc: 'Organisme officiel marocain de contrôle et de coordination des exportations alimentaires vers l’international.',
      icon: 'fa-stamp'
    }
  ];

  return (
    <section id="qualite" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4B8F1D]/10 text-[#4B8F1D] text-xs font-bold uppercase tracking-wider">
            <i className="fa-solid fa-[#4B8F1D] fa-award"></i>
            <span>Système de Management de la Qualité</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Engagements <span className="text-[#4B8F1D]">Qualité</span> & Certification
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            De la graine jusqu’à la livraison en conteneur, FRITAM SARL applique un protocole d’assurance qualité intransigeant répondant aux normes les plus exigeantes du marché mondial.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-[#4B8F1D] shadow-sm hover:shadow-xl transition-all duration-300 space-y-4 text-center group"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#4B8F1D]/10 text-[#4B8F1D] group-hover:bg-[#4B8F1D] group-hover:text-white transition-colors duration-300 mx-auto flex items-center justify-center text-2xl shadow-sm">
                <i className={`fa-solid ${cert.icon}`}></i>
              </div>

              <div>
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded bg-[#F58220] text-white">
                  {cert.badge}
                </span>
                <h3 className="text-xl font-bold text-slate-900 mt-2">{cert.name}</h3>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                {cert.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Quality Workflow Details */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#4B8F1D]/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-extrabold text-[#F58220] uppercase tracking-widest">
                Procédé Intégré Zéro Défaut
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                Traçabilité Totale & Laboratoire d'Analyse Interne
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Chaque palette expédiée porte un numéro de lot individuel permettant de remonter jusqu’à la parcelle d'origine, au jour de la cueillette et à l'équipe de conditionnement.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 space-y-2">
                <i className="fa-solid fa-vial text-[#4B8F1D] text-xl"></i>
                <h4 className="font-bold text-sm text-white">Analyses Phytosanitaires</h4>
                <p className="text-xs text-slate-300">Contrôle régulier des MRL (Limites Maximale de Résidus) selon les standards UE.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 space-y-2">
                <i className="fa-solid fa-temperature-arrow-down text-[#F58220] text-xl"></i>
                <h4 className="font-bold text-sm text-white">Pré-Refroidissement Rapide</h4>
                <p className="text-xs text-slate-300">Refroidissement sous vide et tunnel à air forcé dès réception à la station.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 space-y-2">
                <i className="fa-solid fa-[#F58220] fa-barcode text-[#F58220] text-xl"></i>
                <h4 className="font-bold text-sm text-white">Étiquetage GS1 & Code-Barres</h4>
                <p className="text-xs text-slate-300">Identification automatique conforme aux exigences des grandes surfaces.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 space-y-2">
                <i className="fa-solid fa-truck-container text-[#4B8F1D] text-xl"></i>
                <h4 className="font-bold text-sm text-white">Contrôle Empotage Reefer</h4>
                <p className="text-xs text-slate-300">Sondes enregistreuses de température (Data Loggers) dans chaque conteneur.</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
