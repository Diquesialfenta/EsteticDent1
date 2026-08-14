import React from 'react';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';
import { Phone, MessageCircle, MapPin, Sparkles, Calendar } from 'lucide-react';

interface MobileBottomBarProps {
  onOpenConfigurator: () => void;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({ onOpenConfigurator }) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-[#8B9B8D]/30 px-3 py-2 shadow-2xl transition-all duration-300">
      <div className="flex items-center justify-between gap-2 max-w-md mx-auto">
        
        {/* Quick Call */}
        <a
          href={`tel:${CLINIC_INFO.phoneClean}`}
          className="flex flex-col items-center justify-center p-1.5 text-[#1E2320] hover:text-[#5C6B5E] active:scale-90 transition-all rounded-xs flex-1 min-w-[56px]"
          aria-label="Llamar a la clínica"
        >
          <Phone className="w-4 h-4 text-[#5C6B5E]" />
          <span className="text-[9px] font-bold uppercase tracking-tight mt-0.5">Llamar</span>
        </a>

        {/* Services Link */}
        <a
          href="#servicios"
          className="flex flex-col items-center justify-center p-1.5 text-[#1E2320] hover:text-[#5C6B5E] active:scale-90 transition-all rounded-xs flex-1 min-w-[56px]"
          aria-label="Ver servicios odontológicos"
        >
          <Sparkles className="w-4 h-4 text-[#5C6B5E]" />
          <span className="text-[9px] font-bold uppercase tracking-tight mt-0.5">Servicios</span>
        </a>

        {/* Location Link */}
        <a
          href="#ubicacion"
          className="flex flex-col items-center justify-center p-1.5 text-[#1E2320] hover:text-[#5C6B5E] active:scale-90 transition-all rounded-xs flex-1 min-w-[56px]"
          aria-label="Ubicación y mapa en Arequipa"
        >
          <MapPin className="w-4 h-4 text-[#5C6B5E]" />
          <span className="text-[9px] font-bold uppercase tracking-tight mt-0.5">Ubicación</span>
        </a>

        {/* Primary WhatsApp Action Button */}
        <a
          href={buildWhatsAppUrl('Hola Estetic Dent, deseo solicitar información o agendar una cita.')}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 bg-[#5C6B5E] text-white px-4 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider shadow-sm active:scale-95 transition-all flex-[2] text-center"
        >
          <MessageCircle className="w-4 h-4 text-emerald-300 shrink-0" />
          <span className="truncate">Cita WhatsApp</span>
        </a>

      </div>
    </div>
  );
};
