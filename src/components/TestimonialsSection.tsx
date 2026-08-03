import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/fritamData';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const t = TESTIMONIALS[currentIndex];

  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Subtle Pattern */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#4B8F1D_1px,transparent_1px)] [background-size:32px_32px] opacity-10 pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F58220]/20 text-[#F58220] border border-[#F58220]/30 text-xs font-bold uppercase tracking-wider">
            <i className="fa-solid fa-comments"></i>
            <span>Témoignages Clients</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Ce que disent nos <span className="text-[#4B8F1D]">Partenaires</span> Internationaux
          </h2>
        </div>

        {/* Testimonial Card Slider */}
        <div className="bg-slate-800/90 border border-slate-700 rounded-3xl p-8 sm:p-12 shadow-2xl relative">
          
          <div className="flex flex-col md:flex-row items-center gap-8">
            
            {/* Avatar & Info */}
            <div className="flex flex-col items-center text-center shrink-0 space-y-3">
              <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-[#4B8F1D] shadow-lg">
                <img
                  src={t.avatar}
                  alt={t.author}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h3 className="text-xl font-bold text-white">{t.author}</h3>
                <p className="text-xs text-[#F58220] font-semibold">{t.role}</p>
                <p className="text-xs text-slate-400">{t.company} ({t.country})</p>
              </div>

              {/* 5 Stars */}
              <div className="flex items-center gap-1 text-amber-400 text-sm pt-1">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="fa-solid fa-star"></i>
                ))}
              </div>
            </div>

            {/* Quote Body */}
            <div className="space-y-4 relative">
              <i className="fa-solid fa-quote-left text-4xl text-[#4B8F1D]/30 absolute -top-4 -left-2 pointer-events-none"></i>
              <p className="text-slate-200 text-base sm:text-lg italic leading-relaxed pt-4">
                "{t.comment}"
              </p>
              <div className="flex items-center gap-2 text-xs text-slate-400 font-medium pt-2">
                <i className="fa-solid fa-circle-check text-[#4B8F1D]"></i>
                <span>Partenariat vérifié par FRITAM SARL</span>
              </div>
            </div>

          </div>

          {/* Controls */}
          <div className="flex items-center justify-between pt-8 mt-8 border-t border-slate-700/60">
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    i === currentIndex ? 'w-8 bg-[#F58220]' : 'w-2.5 bg-slate-600'
                  }`}
                  aria-label={`Aller au témoignage ${i + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full bg-slate-700 hover:bg-[#4B8F1D] text-white flex items-center justify-center transition-colors"
              >
                <i className="fa-solid fa-chevron-left text-sm"></i>
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full bg-slate-700 hover:bg-[#4B8F1D] text-white flex items-center justify-center transition-colors"
              >
                <i className="fa-solid fa-chevron-right text-sm"></i>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
