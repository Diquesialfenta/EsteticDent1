import React, { useState, useEffect } from 'react';
import { CLINIC_INFO, buildWhatsAppUrl, getClinicCurrentStatus } from '../data/clinicData';
import { MessageCircle, X } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(false);
  const status = getClinicCurrentStatus();

  // Show tooltip smoothly after 3.5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 3500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end gap-2 pointer-events-none transition-all duration-300">
      
      {/* Floating Prompt Bubble */}
      {showTooltip && (
        <div className="pointer-events-auto bg-white text-[#1E2320] p-3.5 sm:p-4 shadow-xl border-l-4 border-[#5C6B5E] border-y border-r border-[#8B9B8D]/30 max-w-[280px] sm:max-w-xs text-xs space-y-1 relative mr-1 animate-fadeInUp">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-2 right-2 p-1 text-stone-400 hover:text-stone-700 active:scale-90 transition-transform"
            aria-label="Cerrar tooltip"
          >
            <X className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px] text-[#5C6B5E]">
            <span className={`w-1.5 h-1.5 rounded-full ${status.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-stone-400'}`} />
            <span>¿Deseas agendar tu consulta?</span>
          </div>

          <p className="text-xs text-[#686E6A] pr-3 leading-snug">
            Escríbenos directamente por WhatsApp. Respondemos en minutos.
          </p>
        </div>
      )}

      {/* Floating Action Button with subtle float & ripple */}
      <a
        href={buildWhatsAppUrl('Hola Estetic Dent, me comunico para consultar por una cita odontológica en su sede de Arequipa.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp a Estetic Dent"
        className="pointer-events-auto group relative flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 bg-[#5C6B5E] hover:bg-[#1E2320] text-white shadow-lg hover:shadow-2xl transition-all duration-300 active:scale-90 rounded-full"
      >
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-white"></span>
        </span>
        <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-300 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300" />
      </a>

    </div>
  );
};
