import React from 'react';
import { WHY_US_BLOCKS } from '../data/fritamData';

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4B8F1D]/10 text-[#4B8F1D] text-xs font-bold uppercase tracking-wider">
            <i className="fa-solid fa-[#4B8F1D] fa-thumbs-up"></i>
            <span>Nos Atouts Compétitifs</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Pourquoi Choisir <span className="text-[#4B8F1D]">FRITAM</span> <span className="text-[#F58220]">SARL</span> ?
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Un savoir-faire reconnu, une rigueur exemplaire et une présence internationale garantissant la fraîcheur et la sécurité de chaque lot expédié.
          </p>
        </div>

        {/* 6 Feature Blocks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_US_BLOCKS.map((block, index) => (
            <div
              key={index}
              className="card-hover p-8 rounded-3xl bg-slate-50 hover:bg-white border border-slate-100 hover:border-[#4B8F1D] shadow-sm hover:shadow-xl transition-all duration-300 group relative"
            >
              {/* Number Badge */}
              <div className="absolute top-6 right-6 text-3xl font-extrabold text-slate-200 group-hover:text-[#F58220]/20 transition-colors">
                0{index + 1}
              </div>

              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#4B8F1D]/10 text-[#4B8F1D] group-hover:bg-[#4B8F1D] group-hover:text-white transition-colors duration-300 flex items-center justify-center text-2xl shadow-sm">
                  <i className={`fa-solid ${block.icon}`}></i>
                </div>

                <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#4B8F1D] transition-colors">
                  {block.title}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed">
                  {block.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
