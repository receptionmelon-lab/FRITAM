/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSlider } from './components/HeroSlider';
import { AboutSection } from './components/AboutSection';
import { ActivitiesSection } from './components/ActivitiesSection';
import { ProductsSection } from './components/ProductsSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { CountersSection } from './components/CountersSection';
import { QualityCertifications } from './components/QualityCertifications';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { NewsSection } from './components/NewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';
import { StaticFilesExportModal } from './components/StaticFilesExportModal';
import { COMPANY_INFO } from './data/fritamData';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('accueil');
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState<boolean>(false);
  const [selectedQuoteProduct, setSelectedQuoteProduct] = useState<string>('');
  const [selectedQuoteCategory, setSelectedQuoteCategory] = useState<string>('');
  const [isLwsModalOpen, setIsLwsModalOpen] = useState<boolean>(false);

  // Sync scroll position with active tab navigation
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['accueil', 'about', 'produits', 'services', 'qualite', 'galerie', 'actualites', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveTab(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openQuoteModalWithProduct = (productName: string, category: string) => {
    setSelectedQuoteProduct(productName);
    setSelectedQuoteCategory(category);
    setIsQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-['Poppins',sans-serif] selection:bg-[#F58220] selection:text-white flex flex-col relative">
      
      {/* Sticky Top Header Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        openQuoteModal={() => {
          setSelectedQuoteProduct('');
          setSelectedQuoteCategory('');
          setIsQuoteModalOpen(true);
        }}
      />

      {/* Main Page Layout */}
      <main className="flex-grow">
        
        {/* Page 1 / Section 1: Hero Slider (100vh) */}
        <section id="accueil">
          <HeroSlider
            openQuoteModal={() => setIsQuoteModalOpen(true)}
            setActiveTab={setActiveTab}
          />
        </section>

        {/* Section 2: À Propos */}
        <AboutSection
          setActiveTab={setActiveTab}
          openQuoteModal={() => setIsQuoteModalOpen(true)}
        />

        {/* Section 3: Nos Activités (Emballage, Conditionnement, Export, Quality, Transport, Logistics) */}
        <ActivitiesSection
          openQuoteModal={() => setIsQuoteModalOpen(true)}
        />

        {/* Section 4: Produits (Fruits, Légumes, Agrumes, Herbes) */}
        <ProductsSection
          openQuoteModalWithProduct={openQuoteModalWithProduct}
        />

        {/* Section 5: Pourquoi Choisir FRITAM (6 blocks) */}
        <WhyChooseUs />

        {/* Section 6: Compteurs Animés (40+ Produits, 100% Qualité, 24/7 Support, Export) */}
        <CountersSection />

        {/* Section 7: Qualité & Certifications (GLOBALG.A.P, BRC, EACCE, IFS) */}
        <QualityCertifications />

        {/* Section 8: Galerie Photos (Masonry + Lightbox) */}
        <GallerySection />

        {/* Section 9: Témoignages Clients (5 Etoiles Slider) */}
        <TestimonialsSection />

        {/* Section 10: Actualités (3 cartes + Modal) */}
        <NewsSection />

        {/* Section 11: Contact Form & Google Maps */}
        <ContactSection />

      </main>

      {/* Footer */}
      <Footer
        setActiveTab={setActiveTab}
        openQuoteModal={() => setIsQuoteModalOpen(true)}
      />

      {/* Floating Action Buttons: WhatsApp & LWS Export Code */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {/* LWS Hosting Button */}
        <button
          onClick={() => setIsLwsModalOpen(true)}
          className="w-12 h-12 rounded-full bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-all border border-slate-700 group relative"
          title="Exportation LWS Ready"
        >
          <i className="fa-solid fa-code text-[#F58220]"></i>
          <span className="absolute right-14 bg-slate-900 text-white text-[11px] font-bold px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity shadow-md pointer-events-none">
            Code LWS Ready
          </span>
        </button>

        {/* WhatsApp Direct Chat */}
        <a
          href={COMPANY_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-xl shadow-emerald-500/30 hover:scale-110 transition-all group relative"
          aria-label="Contacter sur WhatsApp"
        >
          <i className="fa-brands fa-whatsapp text-2xl"></i>
          <span className="absolute right-16 bg-emerald-950 text-white text-[11px] font-bold px-3 py-1.5 rounded-xl opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity shadow-lg pointer-events-none flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>WhatsApp Direct (0666831584)</span>
          </span>
        </a>
      </div>

      {/* Quote Request Modal */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        initialProduct={selectedQuoteProduct}
        initialCategory={selectedQuoteCategory}
      />

      {/* LWS Export Modal */}
      <StaticFilesExportModal
        isOpen={isLwsModalOpen}
        onClose={() => setIsLwsModalOpen(false)}
      />

    </div>
  );
}
