import React, { useState } from 'react';
import { NEWS_ARTICLES } from '../data/fritamData';
import { NewsItem } from '../types';

export const NewsSection: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<NewsItem | null>(null);

  return (
    <section id="actualites" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4B8F1D]/10 text-[#4B8F1D] text-xs font-bold uppercase tracking-wider">
            <i className="fa-solid fa-[#4B8F1D] fa-newspaper"></i>
            <span>Presse & Événements</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Dernières <span className="text-[#4B8F1D]">Actualités</span> & Campagnes
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Suivez l'évolution de nos récoltes, nos innovations en matière de conditionnement et les actualités de l'exportation agricole marocaine.
          </p>
        </div>

        {/* 3 News Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {NEWS_ARTICLES.map((article) => (
            <div
              key={article.id}
              className="bg-slate-50 rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
            >
              <div>
                {/* Article Image & Date Badge */}
                <div className="relative h-52 overflow-hidden bg-slate-200">
                  <img
                    src={article.image}
                    alt={article.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-[#4B8F1D] text-white text-xs font-bold px-3 py-1 rounded-lg shadow-md flex items-center gap-1.5">
                    <i className="fa-regular fa-calendar-days"></i>
                    <span>{article.date}</span>
                  </div>
                </div>

                {/* Article Info */}
                <div className="p-6 space-y-3">
                  <span className="text-xs font-extrabold text-[#F58220] uppercase tracking-wider">
                    {article.category}
                  </span>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#4B8F1D] transition-colors line-clamp-2 leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              {/* Bottom Action */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => setSelectedArticle(article)}
                  className="w-full py-2.5 px-4 bg-white hover:bg-[#4B8F1D] text-slate-800 hover:text-white font-bold text-xs rounded-xl border border-slate-200 hover:border-[#4B8F1D] transition-all flex items-center justify-between group/btn"
                >
                  <span>Lire Plus</span>
                  <i className="fa-solid fa-arrow-right text-xs group-hover/btn:translate-x-1 transition-transform"></i>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Full Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative">
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-slate-100 text-slate-600 hover:bg-rose-500 hover:text-white flex items-center justify-center transition-colors"
            >
              <i className="fa-solid fa-xmark text-lg"></i>
            </button>

            <div className="space-y-6">
              <div className="h-64 sm:h-80 rounded-2xl overflow-hidden bg-slate-100">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
                <span className="text-[#F58220] uppercase">{selectedArticle.category}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <i className="fa-regular fa-calendar-days text-[#4B8F1D]"></i>
                  {selectedArticle.date}
                </span>
                <span>•</span>
                <span>Par {selectedArticle.author}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                {selectedArticle.title}
              </h3>

              <div className="prose prose-slate max-w-none text-slate-600 space-y-4 text-sm sm:text-base leading-relaxed">
                <p className="font-semibold text-slate-800 text-lg">
                  {selectedArticle.excerpt}
                </p>
                <p>
                  {selectedArticle.content}
                </p>
                <p>
                  Chez <strong>FRITAM SARL</strong>, la maîtrise des chaînes d'approvisionnement et l'innovation constante en emballage nous permettent de devancer les attentes de nos clients internationaux. Pour toute information complémentaire ou réservation de lots pour la saison à venir, notre équipe commerciale reste à votre entière disposition.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="px-6 py-2.5 bg-[#4B8F1D] text-white font-bold rounded-xl hover:bg-[#3a7116] transition-colors"
                >
                  Fermer l'article
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
