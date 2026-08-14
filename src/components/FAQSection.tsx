import React, { useState } from 'react';
import { FAQS, buildWhatsAppUrl } from '../data/clinicData';
import { ChevronDown, MessageCircle, HelpCircle } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      ref={ref}
      className={`py-14 sm:py-20 border-b border-[#8B9B8D]/25 bg-[#F8F8F5] transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-2">
          <span className="text-[#8B9B8D] font-bold tracking-[0.2em] uppercase text-[11px] sm:text-xs block">
            Preguntas Frecuentes
          </span>
          <h2 className="text-2xl sm:text-4xl font-light text-[#1E2320] leading-tight">
            Claridad y certeza para <br className="hidden sm:block" />
            <span className="italic font-serif-accent text-[#5C6B5E]">tu primera visita</span>.
          </h2>
          <p className="text-xs sm:text-sm text-[#686E6A]">
            Resolvemos tus dudas antes de iniciar cualquier tratamiento en nuestra sede de Arequipa.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            const isDarkGreen = index % 2 === 0;

            return (
              <div
                key={index}
                className={`bg-white border-y border-r border-[#8B9B8D]/25 ${
                  isOpen 
                    ? isDarkGreen ? 'border-l-4 border-[#5C6B5E] shadow-sm' : 'border-l-4 border-[#8B9B8D] shadow-sm'
                    : 'border-l-4 border-transparent hover:border-l-[#8B9B8D]/40'
                } transition-all duration-200`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#5C6B5E] active:bg-[#F8F8F5]/60 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-tight text-[#1E2320]">
                    {faq.question}
                  </span>
                  <div
                    className={`w-6 h-6 flex items-center justify-center text-[#5C6B5E] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#1E2320]' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-out ${
                    isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-4 sm:px-5 pb-5 pt-1 text-xs sm:text-sm text-[#686E6A] leading-relaxed border-t border-[#8B9B8D]/15">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Ask directly via WhatsApp */}
        <div className="mt-8 text-center bg-white p-5 sm:p-6 border-l-4 border-[#5C6B5E] border-y border-r border-[#8B9B8D]/25 space-y-3 card-hover-effect">
          <p className="text-xs sm:text-sm text-[#1E2320] font-bold uppercase tracking-wider flex items-center justify-center gap-2">
            <HelpCircle className="w-4 h-4 text-[#5C6B5E]" />
            <span>¿Tienes alguna consulta clínica particular?</span>
          </p>
          <p className="text-xs text-[#686E6A] max-w-md mx-auto">
            Te asesoramos sin compromiso sobre tratamientos, costos estimados y disponibilidad en Arequipa.
          </p>
          <a
            href={buildWhatsAppUrl('Hola Estetic Dent, tengo una consulta sobre sus tratamientos.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#5C6B5E] hover:bg-[#1E2320] text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-200 shadow-xs hover:shadow-md active:scale-95 group"
          >
            <MessageCircle className="w-4 h-4 text-emerald-300 group-hover:rotate-12 transition-transform duration-200" />
            <span>Consultar por WhatsApp Directo</span>
          </a>
        </div>

      </div>
    </section>
  );
};
