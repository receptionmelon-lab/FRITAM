import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/fritamData';

interface FooterProps {
  setActiveTab: (tab: string) => void;
  openQuoteModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, openQuoteModal }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
      setTimeout(() => setNewsletterSubscribed(false), 4000);
      setNewsletterEmail('');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300 font-['Poppins',sans-serif] relative overflow-hidden border-t border-slate-800">
      
      {/* Top Banner Accent */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#4B8F1D] via-[#F58220] to-[#4B8F1D]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-12 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Column 1: Company Logo & Presentation (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-5">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4B8F1D] to-[#3a7116] p-2 flex items-center justify-center shadow-lg shadow-[#4B8F1D]/30">
                <i className="fa-solid fa-leaf text-white text-2xl"></i>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-2xl font-black text-white tracking-tight">FRITAM</span>
                  <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-[#F58220] text-white">SARL</span>
                </div>
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                  EMBALLAGE • CONDITIONNEMENT • EXPORT
                </p>
              </div>
            </div>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              <strong>FRITAM SARL</strong> est le partenaire marocain de référence pour la sélection, l'emballage, le conditionnement frigorifique de pointe et l'exportation internationale de fruits frais, légumes, agrumes et herbes aromatiques.
            </p>

            {/* Certifications badges */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] font-bold text-[#4B8F1D]">
                GLOBALG.A.P.
              </span>
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] font-bold text-[#F58220]">
                BRCGS FOOD
              </span>
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] font-bold text-slate-300">
                EACCE / FOODEX
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white font-extrabold text-sm uppercase tracking-wider border-b border-slate-800 pb-2">
              Liens Rapides
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button onClick={() => handleNavClick('accueil')} className="hover:text-[#4B8F1D] transition-colors flex items-center gap-2">
                  <i className="fa-solid fa-chevron-right text-[10px] text-[#4B8F1D]"></i>
                  <span>Accueil</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('about')} className="hover:text-[#4B8F1D] transition-colors flex items-center gap-2">
                  <i className="fa-solid fa-chevron-right text-[10px] text-[#4B8F1D]"></i>
                  <span>À Propos</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('services')} className="hover:text-[#4B8F1D] transition-colors flex items-center gap-2">
                  <i className="fa-solid fa-chevron-right text-[10px] text-[#4B8F1D]"></i>
                  <span>Nos Services</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('qualite')} className="hover:text-[#4B8F1D] transition-colors flex items-center gap-2">
                  <i className="fa-solid fa-chevron-right text-[10px] text-[#4B8F1D]"></i>
                  <span>Qualité & Normes</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('galerie')} className="hover:text-[#4B8F1D] transition-colors flex items-center gap-2">
                  <i className="fa-solid fa-chevron-right text-[10px] text-[#4B8F1D]"></i>
                  <span>Galerie Photos</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('actualites')} className="hover:text-[#4B8F1D] transition-colors flex items-center gap-2">
                  <i className="fa-solid fa-chevron-right text-[10px] text-[#4B8F1D]"></i>
                  <span>Actualités</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Products Categories (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-extrabold text-sm uppercase tracking-wider border-b border-slate-800 pb-2">
              Nos Produits
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex items-center gap-2">
                <i className="fa-solid fa-lemon text-[#F58220]"></i>
                <span>Agrumes (Clémentines, Oranges, Citrons)</span>
              </li>
              <li className="flex items-center gap-2">
                <i className="fa-solid fa-apple-whole text-[#4B8F1D]"></i>
                <span>Fruits & Berries (Myrtilles, Fraises, Avocats)</span>
              </li>
              <li className="flex items-center gap-2">
                <i className="fa-solid fa-carrot text-[#F58220]"></i>
                <span>Légumes (Tomate Cerise, Poivrons, Haricots)</span>
              </li>
              <li className="flex items-center gap-2">
                <i className="fa-solid fa-seedling text-[#4B8F1D]"></i>
                <span>Herbes Aromatiques (Menthe, Persil, Basilic)</span>
              </li>
            </ul>

            <div className="pt-2">
              <button
                onClick={openQuoteModal}
                className="w-full py-2.5 px-3 bg-[#F58220] hover:bg-[#d96d13] text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-calculator"></i>
                <span>Demande de Cotation Export</span>
              </button>
            </div>
          </div>

          {/* Column 4: Newsletter & Contact (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-extrabold text-sm uppercase tracking-wider border-b border-slate-800 pb-2">
              Coordonnées & Newsletter
            </h4>

            <div className="space-y-2 text-xs text-slate-400">
              <p className="flex items-start gap-2">
                <i className="fa-solid fa-location-dot text-[#4B8F1D] mt-0.5"></i>
                <span>Nouvelle Ville Tamansourt Tranche 7, Commune Harbil, Marrakech, Maroc</span>
              </p>
              <p className="flex items-center gap-2">
                <i className="fa-solid fa-phone text-[#4B8F1D]"></i>
                <a href={`tel:${COMPANY_INFO.phoneIntl}`} className="text-white font-bold hover:text-[#F58220]">
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <i className="fa-solid fa-envelope text-[#F58220]"></i>
                <a href={`mailto:${COMPANY_INFO.email}`} className="text-slate-300 hover:text-white">
                  {COMPANY_INFO.email}
                </a>
              </p>
            </div>

            {/* Newsletter form */}
            <div className="pt-2 space-y-2">
              <p className="text-[11px] text-slate-400 font-semibold">Abonnez-vous à nos bulletins d'exportation :</p>
              
              {newsletterSubscribed ? (
                <div className="p-2 bg-emerald-950/80 border border-[#4B8F1D] text-[#4B8F1D] text-xs font-bold rounded-xl text-center">
                  Merci ! Votre inscription est confirmée.
                </div>
              ) : (
                <form onSubmit={handleNewsletter} className="flex gap-2">
                  <input
                    type="email"
                    required
                    placeholder="Votre email..."
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-[#4B8F1D]"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 bg-[#4B8F1D] hover:bg-[#3a7116] text-white rounded-xl text-xs font-bold transition-colors shrink-0"
                  >
                    <i className="fa-solid fa-paper-plane"></i>
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} <strong className="text-slate-300">FRITAM SARL</strong>. Tous droits réservés. Emballage, Conditionnement & Exportation - Marrakech, Maroc.
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <a href={COMPANY_INFO.socials.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-[#4B8F1D] transition-colors">
                <i className="fa-brands fa-facebook-f"></i>
              </a>
              <a href={COMPANY_INFO.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#4B8F1D] transition-colors">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
              <a href={COMPANY_INFO.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-[#F58220] transition-colors">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href={COMPANY_INFO.socials.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-500 transition-colors">
                <i className="fa-brands fa-whatsapp"></i>
              </a>
            </div>

            <button
              onClick={scrollToTop}
              className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-[#4B8F1D] text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-slate-800"
              aria-label="Back to Top"
            >
              <i className="fa-solid fa-arrow-up text-xs"></i>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
