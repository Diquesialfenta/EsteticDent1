import React, { useState, useEffect } from 'react';
import { CLINIC_INFO, buildWhatsAppUrl, getClinicCurrentStatus } from '../data/clinicData';
import { MessageCircle, Menu, X, Clock, MapPin, Phone, ArrowRight, ChevronRight, Calendar } from 'lucide-react';

interface NavbarProps {
  onOpenAppointmentModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAppointmentModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [status, setStatus] = useState(getClinicCurrentStatus());

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    const interval = setInterval(() => {
      setStatus(getClinicCurrentStatus());
    }, 60000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Servicios', href: '#servicios', desc: '7 especialidades' },
    { label: 'Nosotros', href: '#nosotros', desc: 'Filosofía y ética' },
    { label: 'Testimonios', href: '#testimonios', desc: 'Casos reales' },
    { label: 'Horarios', href: '#horarios', desc: 'Turnos y atención' },
    { label: 'Ubicación', href: '#ubicacion', desc: 'Av. Hartley E-36' },
  ];

  return (
    <>
      {/* Top Geometric Info Bar (Desktop) */}
      <div className="bg-[#1E2320] text-[#F8F8F5] text-[11px] py-2 px-4 border-b border-[#8B9B8D]/30 hidden md:block transition-all duration-300">
        <div className="max-w-7xl mx-auto flex justify-between items-center tracking-wider">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-[#8B9B8D]">
              <MapPin className="w-3.5 h-3.5 text-[#8B9B8D] shrink-0" />
              <span className="uppercase text-[10px] tracking-widest text-[#8B9B8D]">Arequipa:</span>
              <span className="text-stone-300">Urb. La Melgariana E-36 Av. Hartley</span>
            </span>
            <span className="flex items-center gap-1.5 text-[#8B9B8D]">
              <Clock className="w-3.5 h-3.5 text-[#8B9B8D] shrink-0" />
              <span className="text-stone-300">Lun–Vie: 9:00–13:00 / 15:30–20:30 | Sáb: 9:00–16:00</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full transition-colors duration-300 ${status.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
              <span className="text-stone-300 uppercase text-[10px] tracking-wider">
                {status.isOpen ? 'Atención en Clínica' : 'Citas por WhatsApp'}
              </span>
            </div>
            <span className="text-stone-600">|</span>
            <a
              href={`tel:${CLINIC_INFO.phoneClean}`}
              className="flex items-center gap-1.5 text-stone-200 hover:text-white font-medium transition-colors group"
            >
              <Phone className="w-3 h-3 text-[#8B9B8D] group-hover:scale-110 transition-transform" />
              <span className="font-mono text-xs">+51 952424180</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ease-out ${
          isScrolled
            ? 'bg-[#F8F8F5]/95 backdrop-blur-md shadow-sm border-b border-[#8B9B8D]/30 py-3'
            : 'bg-[#F8F8F5] border-b border-[#8B9B8D]/25 py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand logo */}
          <a
            href="#"
            className="flex items-center gap-3 group touch-active focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5C6B5E]"
          >
            <img
              src={CLINIC_INFO.logoUrl}
              alt="Logo de Estetic Dent"
              className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-full object-contain bg-[#D9D8CF] ring-1 ring-[#8B9B8D]/50 shadow-xs group-hover:shadow-md transition-shadow duration-300"
            />
            <div className="flex flex-col">
              <span className="text-lg sm:text-2xl font-bold tracking-tight uppercase text-[#1E2320] group-hover:text-[#5C6B5E] transition-colors duration-300">
                ESTETIC DENT
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.2em] text-[#8B9B8D] uppercase font-bold -mt-0.5">
                Odontología Integral Especializada
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold uppercase tracking-[0.15em] text-[#686E6A]">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#5C6B5E] transition-all duration-200 py-1.5 px-1 relative group focus:outline-none focus-visible:ring-1 focus-visible:ring-[#5C6B5E]"
              >
                <span>{link.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#5C6B5E] transition-all duration-300 ease-out group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Primary Action Buttons (Desktop & Tablet) */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenAppointmentModal}
              className="text-[#5C6B5E] hover:text-[#1E2320] px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors duration-200 flex items-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Configurar Cita</span>
            </button>

            <a
              href={buildWhatsAppUrl('Hola Estetic Dent, deseo agendar una consulta odontológica.')}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#5C6B5E] text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#1E2320] transition-all duration-200 flex items-center gap-2 shadow-xs hover:shadow-md active:scale-95"
            >
              <MessageCircle className="w-4 h-4 text-emerald-300 shrink-0" />
              <span>Agendar Cita</span>
            </a>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={buildWhatsAppUrl('Hola Estetic Dent, deseo agendar una consulta.')}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-[#5C6B5E] text-white rounded-full sm:hidden touch-active shadow-xs"
              aria-label="WhatsApp directo"
            >
              <MessageCircle className="w-4 h-4 text-emerald-300" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-sm text-[#1E2320] border border-[#8B9B8D]/40 bg-white hover:bg-[#8B9B8D]/15 active:scale-95 transition-all duration-200"
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#1E2320]" /> : <Menu className="w-5 h-5 text-[#1E2320]" />}
            </button>
          </div>
        </div>

        {/* Mobile Full Screen / Drawer Overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 top-[65px] z-50 lg:hidden bg-[#1E2320]/60 backdrop-blur-sm animate-fadeIn">
            <div className="bg-[#F8F8F5] border-b border-[#8B9B8D]/30 max-h-[calc(100vh-65px)] overflow-y-auto p-5 space-y-5 animate-slideUpMobile shadow-2xl">
              
              {/* Status Header on Mobile Menu */}
              <div className="p-3.5 bg-white border-l-4 border-[#5C6B5E] border-y border-r border-[#8B9B8D]/20 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#8B9B8D]">Sede Arequipa</div>
                  <div className="text-xs font-bold text-[#1E2320] mt-0.5">{status.message}</div>
                </div>
                <span className={`w-2.5 h-2.5 rounded-full ${status.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-stone-400'}`} />
              </div>

              {/* Navigation Links with description & icon */}
              <div className="flex flex-col space-y-1">
                {navLinks.map((link, idx) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between p-3.5 bg-white border border-[#8B9B8D]/20 hover:border-[#5C6B5E] text-[#1E2320] hover:text-[#5C6B5E] transition-all duration-150 touch-active group"
                    style={{ animationDelay: `${idx * 50}ms` }}
                  >
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider">{link.label}</div>
                      <div className="text-[11px] text-[#686E6A]">{link.desc}</div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#8B9B8D] group-hover:text-[#5C6B5E] group-hover:translate-x-1 transition-transform" />
                  </a>
                ))}
              </div>

              {/* Mobile Actions */}
              <div className="pt-2 space-y-2.5 border-t border-[#8B9B8D]/25">
                <a
                  href={buildWhatsAppUrl('Hola Estetic Dent, deseo agendar una consulta odontológica en Arequipa.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 bg-[#5C6B5E] text-white py-3.5 px-4 rounded-full text-xs font-bold uppercase tracking-widest active:scale-95 transition-all shadow-md"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-300" />
                  <span>Agendar Cita por WhatsApp</span>
                </a>

                <a
                  href={`tel:${CLINIC_INFO.phoneClean}`}
                  className="w-full flex items-center justify-center gap-2 bg-white text-[#1E2320] border border-[#8B9B8D]/40 py-3 px-4 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#8B9B8D]/10 active:scale-95 transition-all"
                >
                  <Phone className="w-4 h-4 text-[#5C6B5E]" />
                  <span>Llamar al +51 952424180</span>
                </a>
              </div>

              {/* Micro address summary */}
              <div className="text-center pt-2 text-[11px] text-[#686E6A]">
                Urb. La Melgariana E-36 Av. Hartley • JL Bustamante y Rivero
              </div>

            </div>
          </div>
        )}
      </header>
    </>
  );
};
