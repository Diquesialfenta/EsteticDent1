import React, { useEffect } from 'react';
import { DentalService, buildWhatsAppUrl, CLINIC_INFO } from '../data/clinicData';
import { X, Check, MessageCircle, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

interface ServiceDetailModalProps {
  service: DentalService | null;
  onClose: () => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({ service, onClose }) => {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (service) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [service]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#1E2320]/70 backdrop-blur-xs animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="bg-white w-full sm:max-w-2xl border-t-4 sm:border-t-0 sm:border-l-4 border-[#5C6B5E] sm:border-y sm:border-r border-[#8B9B8D]/30 shadow-2xl rounded-t-2xl sm:rounded-none overflow-hidden max-h-[85vh] sm:max-h-[90vh] flex flex-col animate-slideUpMobile sm:animate-scaleUp transition-all"
        role="dialog"
        aria-modal="true"
      >
        {/* Mobile Drag Indicator Bar */}
        <div className="sm:hidden w-full flex justify-center pt-2.5 pb-1 bg-[#F8F8F5]">
          <div className="w-12 h-1 bg-[#8B9B8D]/50 rounded-full" />
        </div>

        {/* Modal Header */}
        <div className="bg-[#F8F8F5] border-b border-[#8B9B8D]/25 px-5 sm:px-6 py-4 sm:py-5 flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-[#8B9B8D]">{service.number}</span>
              <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 bg-[#8B9B8D]/20 text-[#5C6B5E] rounded-xs">
                {service.categoryLabel}
              </span>
            </div>
            <h3 className="text-lg sm:text-2xl font-bold uppercase tracking-tight text-[#1E2320]">
              {service.title}
            </h3>
            <p className="text-xs text-[#686E6A] font-medium">{service.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#686E6A] hover:text-[#1E2320] hover:bg-[#8B9B8D]/20 active:scale-90 transition-all rounded-xs"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 sm:space-y-6 text-sm text-[#1E2320] overscroll-contain">
          
          {/* General Description */}
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#8B9B8D] mb-1.5 sm:mb-2">
              Descripción Clínica
            </h4>
            <p className="text-[#1E2320] text-xs sm:text-sm leading-relaxed">
              {service.description}
            </p>
          </div>

          {/* Procedures Included */}
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#8B9B8D] mb-2 sm:mb-3">
              Procedimientos Incluidos
            </h4>
            <ul className="space-y-2">
              {service.procedures.map((proc, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 bg-[#F8F8F5] p-2.5 sm:p-3 border-l-2 border-[#5C6B5E] border-y border-r border-[#8B9B8D]/15 rounded-xs"
                >
                  <Check className="w-4 h-4 text-[#5C6B5E] shrink-0 mt-0.5" />
                  <span className="text-xs text-[#1E2320]">{proc}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinical Benefits */}
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#8B9B8D] mb-2 sm:mb-3">
              Beneficios Clínicos
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
              {service.benefits.map((benefit, i) => (
                <div key={i} className="bg-[#F8F8F5] p-3 border border-[#8B9B8D]/20 space-y-1 rounded-xs">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#5C6B5E]">
                    Beneficio 0{i + 1}
                  </div>
                  <p className="text-xs text-[#1E2320] leading-snug">{benefit}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certified Biosecurity note */}
          <div className="bg-[#5C6B5E]/5 p-3.5 border-l-4 border-[#8B9B8D] border-y border-r border-[#5C6B5E]/20 flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#5C6B5E] shrink-0" />
            <p className="text-xs text-[#686E6A]">
              Atención personalizada en Arequipa con instrumental esterilizado en autoclave de última generación.
            </p>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="bg-[#F8F8F5] border-t border-[#8B9B8D]/20 px-5 sm:px-6 py-3.5 sm:py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-[#686E6A] hidden sm:block">
            Teléfono directo: <strong className="text-[#1E2320] font-mono">{CLINIC_INFO.phone}</strong>
          </div>
          <div className="flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-1/3 sm:w-auto px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#686E6A] hover:text-[#1E2320] hover:bg-[#8B9B8D]/15 active:scale-95 transition-all"
            >
              Cerrar
            </button>
            <a
              href={buildWhatsAppUrl(service.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-[#5C6B5E] hover:bg-[#1E2320] text-white px-5 sm:px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest shadow-xs hover:shadow-md active:scale-95 transition-all whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-emerald-300" />
              <span className="truncate">{service.ctaText}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
