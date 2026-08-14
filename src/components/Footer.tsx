import React from 'react';
import { CLINIC_INFO, SERVICES_CATALOG, buildWhatsAppUrl } from '../data/clinicData';
import { MessageCircle, Mail, MapPin, Phone, Instagram, Facebook, ArrowUp, Star } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1E2320] text-[#F8F8F5] pt-14 sm:pt-16 pb-20 md:pb-12 border-t border-[#8B9B8D]/30 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Header inside Footer with logo */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-8 sm:pb-10 border-b border-stone-800 gap-4">
          <div className="flex items-center gap-3">
            <img
              src={CLINIC_INFO.logoUrl}
              alt="Logo de Estetic Dent"
              className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-full object-contain bg-[#D9D8CF] ring-1 ring-[#8B9B8D]/50 shadow-xs"
            />
            <div>
              <span className="text-xl sm:text-2xl font-bold tracking-tight uppercase text-white">
                ESTETIC DENT
              </span>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#8B9B8D] font-bold">
                Odontología Integral Especializada • Arequipa
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <a
              href={buildWhatsAppUrl('Hola Estetic Dent, me comunico desde el pie de página del sitio web.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto text-center bg-[#5C6B5E] text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-[#1E2320] active:scale-95 transition-all duration-200 shadow-xs"
            >
              Contactar por WhatsApp
            </a>
          </div>
        </div>

        {/* 3-Column Geometric Balance Grid */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-start pb-8 sm:pb-10 border-b border-stone-800">
          
          {/* Column 1: Ubicación */}
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-widest text-[#8B9B8D] font-bold">
              Ubicación
            </p>
            <p className="text-xs font-medium text-stone-200 leading-relaxed">
              Urb. La Melgariana E-36 Av. Hartley<br />
              José Luis Bustamante y Rivero, Arequipa<br />
              Perú, 04009
            </p>
            <div className="pt-2 flex flex-col space-y-1 text-xs text-stone-400">
              <a href={`tel:${CLINIC_INFO.phoneClean}`} className="text-stone-300 font-mono hover:text-white transition-colors">
                {CLINIC_INFO.phone}
              </a>
              <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-stone-300 transition-colors">
                {CLINIC_INFO.email}
              </a>
            </div>
          </div>

          {/* Column 2: Minimalist Verified Review Card */}
          <div className="bg-white text-[#1E2320] p-4 sm:p-5 shadow-xs border-l-4 border-[#5C6B5E] card-hover-effect">
            <div className="flex items-center gap-1 text-amber-500 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-xs italic text-[#1E2320] leading-relaxed">
              "Desde el primer momento la doctora te hace sentir en confianza, su trabajo es muy bueno y tiene mucha paciencia."
            </p>
            <p className="text-[10px] font-bold mt-2.5 uppercase tracking-wider text-[#5C6B5E]">
              — Jorge Truyenque Espinoza
            </p>
          </div>

          {/* Column 3: Horario de Atención & Socials */}
          <div className="md:text-right space-y-1">
            <p className="text-[10px] uppercase tracking-widest text-[#8B9B8D] mb-2 font-bold">
              Horario de Atención
            </p>
            <p className="text-xs font-medium text-stone-200">
              Lunes a Viernes: 9:00–13:00 / 15:30–20:30
            </p>
            <p className="text-xs font-medium text-stone-200">
              Sábado: 9:00–16:00 (Corrido)
            </p>
            <p className="text-xs text-stone-500">
              Domingo: Cerrado
            </p>

            <div className="flex md:justify-end items-center gap-3 pt-4">
              <a
                href={CLINIC_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8B9B8D] hover:text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1 transition-colors group"
              >
                <Facebook className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                <span>Facebook</span>
              </a>
              <span className="text-stone-700">/</span>
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8B9B8D] hover:text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1 transition-colors group"
              >
                <Instagram className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div className="text-center sm:text-left">
            © {new Date().getFullYear()} Estetic Dent Arequipa. Todos los derechos reservados.
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <a href="#servicios" className="hover:text-stone-300 uppercase tracking-wider text-[10px] sm:text-[11px] transition-colors">Servicios</a>
            <a href="#horarios" className="hover:text-stone-300 uppercase tracking-wider text-[10px] sm:text-[11px] transition-colors">Horarios</a>
            <a href="#ubicacion" className="hover:text-stone-300 uppercase tracking-wider text-[10px] sm:text-[11px] transition-colors">Ubicación</a>
            <button
              onClick={scrollToTop}
              className="w-8 h-8 bg-stone-800 hover:bg-[#5C6B5E] text-stone-300 hover:text-white flex items-center justify-center transition-all rounded-xs active:scale-90"
              aria-label="Volver arriba"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
