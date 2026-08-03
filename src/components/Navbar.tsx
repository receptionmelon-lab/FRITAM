import React, { useState, useEffect } from 'react';
import { COMPANY_INFO } from '../data/fritamData';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  openQuoteModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, openQuoteModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'accueil', label: 'Accueil' },
    { id: 'about', label: 'À propos' },
    { id: 'produits', label: 'Produits' },
    { id: 'services', label: 'Services' },
    { id: 'qualite', label: 'Qualité' },
    { id: 'galerie', label: 'Galerie' },
    { id: 'actualites', label: 'Actualités' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="w-full font-['Poppins',sans-serif] z-50">
      {/* Top Bar - Professional Polish Theme Green Header */}
      <div className="bg-[#4B8F1D] text-white text-xs sm:text-sm py-2 px-4 shadow-sm border-b border-[#3a7116]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          {/* Contact Details */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-6">
            <a href={`tel:${COMPANY_INFO.phoneIntl}`} className="flex items-center gap-2 hover:text-[#F58220] transition-colors">
              <i className="fa-solid fa-phone text-white/90"></i>
              <span className="font-semibold">{COMPANY_INFO.phoneDisplay}</span>
            </a>
            <a href={`mailto:${COMPANY_INFO.email}`} className="flex items-center gap-2 hover:text-[#F58220] transition-colors">
              <i className="fa-solid fa-envelope text-white/90"></i>
              <span>{COMPANY_INFO.email}</span>
            </a>
            <div className="hidden lg:flex items-center gap-2 text-white/90">
              <i className="fa-solid fa-location-dot text-white/90"></i>
              <span className="truncate max-w-xs">{COMPANY_INFO.address}</span>
            </div>
          </div>

          {/* Socials & Quick Action */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <a href={COMPANY_INFO.socials.facebook} target="_blank" rel="noopener noreferrer" className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center text-white hover:bg-[#F58220] transition-all">
                <i className="fa-brands fa-facebook-f text-xs"></i>
              </a>
              <a href={COMPANY_INFO.socials.linkedin} target="_blank" rel="noopener noreferrer" className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center text-white hover:bg-[#F58220] transition-all">
                <i className="fa-brands fa-linkedin-in text-xs"></i>
              </a>
              <a href={COMPANY_INFO.socials.instagram} target="_blank" rel="noopener noreferrer" className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center text-white hover:bg-[#F58220] transition-all">
                <i className="fa-brands fa-instagram text-xs"></i>
              </a>
              <a href={COMPANY_INFO.socials.whatsapp} target="_blank" rel="noopener noreferrer" className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center text-white hover:bg-emerald-600 transition-all">
                <i className="fa-brands fa-whatsapp text-xs"></i>
              </a>
            </div>
            <div className="h-4 w-px bg-white/30 hidden sm:block"></div>
            <span className="text-xs text-white/90 font-medium hidden sm:inline-block">Marrakech, Maroc</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <nav className={`w-full transition-all duration-300 sticky top-0 z-40 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' : 'bg-white py-4 border-b border-slate-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          
          {/* Logo FRITAM SARL */}
          <button 
            onClick={() => handleNavClick('accueil')}
            className="flex items-center gap-3 text-left focus:outline-none group"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#4B8F1D] to-[#3a7116] p-2 flex items-center justify-center shadow-md shadow-[#4B8F1D]/20 group-hover:scale-105 transition-transform">
              <div className="relative w-full h-full flex items-center justify-center">
                {/* Custom Leaf + Box Emblem */}
                <i className="fa-solid fa-leaf text-white text-xl"></i>
                <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-[#F58220] rounded-full border-2 border-white flex items-center justify-center">
                  <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 group-hover:text-[#4B8F1D] transition-colors">
                  FRITAM
                </span>
                <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-[#F58220] text-white uppercase tracking-wider">
                  SARL
                </span>
              </div>
              <p className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                EMBALLAGE • CONDITIONNEMENT • EXPORT
              </p>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <div className="hidden xl:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2 text-sm font-semibold rounded-lg transition-all ${
                    isActive
                      ? 'text-[#4B8F1D] bg-[#4B8F1D]/10'
                      : 'text-slate-700 hover:text-[#4B8F1D] hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Right Action: Demande de Devis Button */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={openQuoteModal}
              className="relative inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold text-white transition-all bg-[#F58220] rounded-xl hover:bg-[#d96d13] shadow-md shadow-[#F58220]/25 hover:shadow-lg hover:shadow-[#F58220]/35 active:scale-95 group overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <i className="fa-solid fa-calculator text-white/90"></i>
                <span>Demande de devis</span>
              </span>
              <span className="absolute top-0 right-0 w-12 h-full bg-white/20 skew-x-12 transform -translate-x-32 group-hover:translate-x-32 transition-transform duration-1000"></span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2.5 rounded-xl bg-slate-100 text-slate-700 hover:text-[#4B8F1D] hover:bg-slate-200 transition-colors focus:outline-none"
            aria-label="Toggle Menu"
          >
            <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-xl`}></i>
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-white border-t border-slate-100 px-4 pt-3 pb-6 space-y-2 shadow-2xl animate-in slide-in-from-top-2 duration-200">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-base flex items-center justify-between transition-colors ${
                  activeTab === item.id
                    ? 'bg-[#4B8F1D] text-white'
                    : 'text-slate-800 hover:bg-slate-100'
                }`}
              >
                <span>{item.label}</span>
                <i className="fa-solid fa-chevron-right text-xs opacity-70"></i>
              </button>
            ))}
            
            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openQuoteModal();
                }}
                className="w-full py-3.5 bg-[#F58220] hover:bg-[#d96d13] text-white font-bold rounded-xl text-center shadow-lg shadow-[#F58220]/20 flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-calculator"></i>
                <span>Demander un Devis Gratuit</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
