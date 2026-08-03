import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/fritamData';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    nom: '',
    telephone: '',
    email: '',
    sujet: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4B8F1D]/10 text-[#4B8F1D] text-xs font-bold uppercase tracking-wider">
            <i className="fa-solid fa-[#4B8F1D] fa-headset"></i>
            <span>Contact & Support International</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Contactez <span className="text-[#4B8F1D]">FRITAM</span> <span className="text-[#F58220]">SARL</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Une question sur nos disponibilités d'export, nos tarifs ou notre station de conditionnement ? Nos équipes vous répondent en moins de 24 heures.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-md space-y-6">
              
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4B8F1D] to-[#3a7116] text-white flex items-center justify-center text-xl shadow-md">
                  <i className="fa-solid fa-building"></i>
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">{COMPANY_INFO.name}</h3>
                  <p className="text-xs font-bold text-[#F58220] uppercase">Station de Conditionnement & Export</p>
                </div>
              </div>

              <div className="space-y-4 text-sm text-slate-700">
                {/* Address */}
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <i className="fa-solid fa-location-dot text-[#4B8F1D] text-lg mt-0.5"></i>
                  <div>
                    <span className="font-bold text-slate-900 block text-xs uppercase tracking-wider text-slate-500">
                      Adresse de la Station
                    </span>
                    <span className="font-semibold">{COMPANY_INFO.address}</span>
                  </div>
                </div>

                {/* Phone */}
                <a 
                  href={`tel:${COMPANY_INFO.phoneIntl}`}
                  className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-[#4B8F1D] hover:bg-emerald-50/50 transition-colors group"
                >
                  <i className="fa-solid fa-phone text-[#4B8F1D] text-lg group-hover:scale-110 transition-transform"></i>
                  <div>
                    <span className="font-bold text-slate-900 block text-xs uppercase tracking-wider text-slate-500">
                      Téléphone / WhatsApp
                    </span>
                    <span className="font-extrabold text-[#4B8F1D] text-base">{COMPANY_INFO.phoneDisplay}</span>
                  </div>
                </a>

                {/* Email */}
                <a 
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-[#F58220] hover:bg-amber-50/50 transition-colors group"
                >
                  <i className="fa-solid fa-envelope text-[#F58220] text-lg group-hover:scale-110 transition-transform"></i>
                  <div>
                    <span className="font-bold text-slate-900 block text-xs uppercase tracking-wider text-slate-500">
                      Email Professionnel
                    </span>
                    <span className="font-bold text-slate-900">{COMPANY_INFO.email}</span>
                  </div>
                </a>

                {/* Working Hours */}
                <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <i className="fa-regular fa-clock text-[#4B8F1D] text-lg"></i>
                  <div>
                    <span className="font-bold text-slate-900 block text-xs uppercase tracking-wider text-slate-500">
                      Horaires d'Ouverture
                    </span>
                    <span className="font-semibold text-slate-700">Lundi - Samedi : 08:00 - 19:00 (GMT+1)</span>
                  </div>
                </div>
              </div>

              {/* Social links */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase">Suivez-nous :</span>
                <div className="flex items-center gap-2">
                  <a href={COMPANY_INFO.socials.facebook} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 hover:bg-[#4B8F1D] hover:text-white flex items-center justify-center transition-colors">
                    <i className="fa-brands fa-facebook-f text-sm"></i>
                  </a>
                  <a href={COMPANY_INFO.socials.linkedin} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 hover:bg-[#4B8F1D] hover:text-white flex items-center justify-center transition-colors">
                    <i className="fa-brands fa-linkedin-in text-sm"></i>
                  </a>
                  <a href={COMPANY_INFO.socials.instagram} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 hover:bg-[#F58220] hover:text-white flex items-center justify-center transition-colors">
                    <i className="fa-brands fa-instagram text-sm"></i>
                  </a>
                  <a href={COMPANY_INFO.socials.whatsapp} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-colors">
                    <i className="fa-brands fa-whatsapp text-sm"></i>
                  </a>
                </div>
              </div>

            </div>

            {/* Google Maps Embed */}
            <div className="rounded-3xl overflow-hidden shadow-md border border-slate-200/80 h-64 bg-slate-200 relative">
              <iframe
                title="Google Maps FRITAM SARL Tamansourt Marrakech"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d54336.81831885834!2d-8.083789!3d31.73238!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdafed943be8a29b%3A0xb366b5c397b98d1a!2sTamansourt%2C%20Harbil%2C%20Marrakesh!5e0!3m2!1sen!2sma!4v1700000000000!5m2!1sen!2sma"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/80 shadow-xl relative">
            
            <div className="space-y-2 mb-8">
              <h3 className="text-2xl font-extrabold text-slate-900">
                Envoyez-nous un Message
              </h3>
              <p className="text-slate-500 text-sm">
                Remplissez ce formulaire pour poser une question ou planifier un rendez-vous commercial.
              </p>
            </div>

            {isSubmitted ? (
              <div className="p-8 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-4 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-full bg-[#4B8F1D] text-white flex items-center justify-center text-3xl mx-auto shadow-lg shadow-[#4B8F1D]/30">
                  <i className="fa-solid fa-check"></i>
                </div>
                <h4 className="text-2xl font-bold text-slate-900">Message Envoyé avec Succès !</h4>
                <p className="text-slate-600 text-sm max-w-md mx-auto">
                  Merci <strong>{formData.nom}</strong>. Votre message a été transmis directement au pôle commercial de <strong>FRITAM SARL</strong>. Nous vous recontacterons à l'adresse <strong>{formData.email}</strong> ou par téléphone au <strong>{formData.telephone}</strong>.
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({ nom: '', telephone: '', email: '', sujet: '', message: '' });
                  }}
                  className="px-6 py-2.5 bg-[#4B8F1D] text-white font-bold rounded-xl hover:bg-[#3a7116] transition-colors text-sm"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Nom */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Nom Complet <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Mohamed Alami"
                      value={formData.nom}
                      onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4B8F1D] focus:bg-white"
                    />
                  </div>

                  {/* Téléphone */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Téléphone / WhatsApp <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="Ex: 06 66 83 15 84"
                      value={formData.telephone}
                      onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4B8F1D] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Adresse Email <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="Ex: contact@entreprise.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4B8F1D] focus:bg-white"
                    />
                  </div>

                  {/* Sujet */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Sujet <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Demande de partenariat / Export agrumes"
                      value={formData.sujet}
                      onChange={(e) => setFormData({ ...formData, sujet: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4B8F1D] focus:bg-white"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Votre Message <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Précisez votre demande, vos volumes souhaités et vos destinations d'export..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#4B8F1D] focus:bg-white"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-[#F58220] hover:bg-[#d96d13] text-white font-extrabold rounded-xl shadow-lg shadow-[#F58220]/30 transition-all flex items-center justify-center gap-3 text-base"
                >
                  {loading ? (
                    <>
                      <i className="fa-solid fa-spinner animate-spin text-lg"></i>
                      <span>Envoi en cours...</span>
                    </>
                  ) : (
                    <>
                      <i className="fa-solid fa-paper-plane text-lg"></i>
                      <span>Envoyer le Message</span>
                    </>
                  )}
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
