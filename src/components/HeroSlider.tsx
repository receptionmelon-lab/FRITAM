import React, { useState, useEffect } from 'react';
import { HERO_SLIDES } from '../data/fritamData';

interface HeroSliderProps {
  openQuoteModal: () => void;
  setActiveTab: (tab: string) => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({ openQuoteModal, setActiveTab }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const slide = HERO_SLIDES[currentSlide];

  return (
    <div 
      className="relative w-full h-[88vh] min-h-[600px] max-h-[950px] bg-slate-950 overflow-hidden select-none"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Background Slides with Ken Burns Effect */}
      {HERO_SLIDES.map((s, index) => {
        const isActive = index === currentSlide;
        return (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {/* Image with Ken Burns animation */}
            <img
              src={s.bgImage}
              alt={s.title}
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover object-center ${
                isActive ? 'animate-kenburns scale-105' : 'scale-100'
              } transition-transform duration-[10000ms]`}
            />
            {/* Dark Gradient Overlay for Maximum Legibility */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/40"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30"></div>
          </div>
        );
      })}

      {/* Decorative Moroccan Pattern Overlay / Accent Lines */}
      <div className="absolute inset-0 z-10 pointer-events-none opacity-20 bg-[radial-gradient(#4B8F1D_1px,transparent_1px)] [background-size:24px_24px]"></div>

      {/* Slide Content */}
      <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col justify-center">
        <div className="max-w-3xl space-y-5 text-white">
          
          {/* Subtitle Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#4B8F1D]/30 border border-[#4B8F1D]/60 backdrop-blur-md text-[#4B8F1D] font-bold text-xs sm:text-sm uppercase tracking-wider animate-in fade-in slide-in-from-bottom-2 duration-500">
            <span className="w-2 h-2 rounded-full bg-[#F58220] animate-ping"></span>
            <span className="text-white font-bold">{slide.subtitle}</span>
          </div>

          {/* Main Animated Title */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.1] text-shadow-lg">
            {slide.title.includes('FRITAM') ? (
              <>
                <span className="text-[#4B8F1D]">FRITAM</span> <span className="text-[#F58220]">SARL</span>
              </>
            ) : (
              slide.title
            )}
          </h1>

          {/* Description */}
          <p className="text-base sm:text-xl text-slate-200 font-light leading-relaxed max-w-2xl text-shadow">
            {slide.description}
          </p>

          {/* Action Buttons */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <button
              onClick={openQuoteModal}
              className="px-7 py-3.5 bg-[#F58220] hover:bg-[#d96d13] text-white font-bold rounded-xl shadow-xl shadow-[#F58220]/30 hover:shadow-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-3 text-base"
            >
              <i className="fa-solid fa-file-signature text-lg"></i>
              <span>{slide.buttonText}</span>
              <i className="fa-solid fa-arrow-right text-sm"></i>
            </button>

            <button
              onClick={() => {
                const el = document.getElementById('produits');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
                else setActiveTab('produits');
              }}
              className="px-7 py-3.5 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold rounded-xl backdrop-blur-md hover:border-white transition-all flex items-center gap-2 text-base"
            >
              <i className="fa-solid fa-apple-whole text-[#4B8F1D]"></i>
              <span>Voir Nos Produits</span>
            </button>
          </div>

        </div>
      </div>

      {/* Navigation Controls: Arrows */}
      <button
        onClick={handlePrev}
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-slate-900/40 hover:bg-[#4B8F1D] text-white border border-white/20 flex items-center justify-center backdrop-blur-md transition-all hover:scale-110 active:scale-90"
        aria-label="Slide précédente"
      >
        <i className="fa-solid fa-chevron-left text-lg"></i>
      </button>

      <button
        onClick={handleNext}
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-slate-900/40 hover:bg-[#4B8F1D] text-white border border-white/20 flex items-center justify-center backdrop-blur-md transition-all hover:scale-110 active:scale-90"
        aria-label="Slide suivante"
      >
        <i className="fa-solid fa-chevron-right text-lg"></i>
      </button>

      {/* Pagination Indicators & Progress Bar */}
      <div className="absolute bottom-8 left-0 right-0 z-30 max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Slide Numbers */}
        <div className="flex items-center gap-3">
          {HERO_SLIDES.map((s, index) => (
            <button
              key={s.id}
              onClick={() => setCurrentSlide(index)}
              className={`transition-all duration-300 flex items-center gap-2 group`}
            >
              <div
                className={`h-2.5 rounded-full transition-all duration-500 ${
                  index === currentSlide
                    ? 'w-10 bg-[#F58220]'
                    : 'w-2.5 bg-white/40 group-hover:bg-white/70'
                }`}
              />
            </button>
          ))}
        </div>

        {/* Counter */}
        <div className="text-white/80 font-semibold text-sm bg-slate-900/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
          <span className="text-[#F58220] font-bold">0{currentSlide + 1}</span> / 0{HERO_SLIDES.length}
        </div>
      </div>
    </div>
  );
};
