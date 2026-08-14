import React from 'react';
import { CLINICAL_PILLARS } from '../data/clinicData';
import { Scan, HeartPulse, Shield, UserCheck, Award } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export const PillarsSection: React.FC = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Scan':
        return <Scan className="w-5 h-5" />;
      case 'HeartPulse':
        return <HeartPulse className="w-5 h-5" />;
      case 'Shield':
        return <Shield className="w-5 h-5" />;
      case 'UserCheck':
        return <UserCheck className="w-5 h-5" />;
      default:
        return <Shield className="w-5 h-5" />;
    }
  };

  return (
    <section
      id="nosotros"
      ref={ref}
      className={`py-14 sm:py-20 border-b border-[#8B9B8D]/25 bg-[#F8F8F5] transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <span className="text-[#8B9B8D] font-bold tracking-[0.2em] uppercase text-[11px] sm:text-xs block mb-2.5">
            Filosofía & Estándares Clínicos
          </span>
          <h2 className="text-2xl sm:text-4xl font-light text-[#1E2320] leading-tight">
            Odontología con rigor científico, <br className="hidden sm:block" />
            <span className="italic font-serif-accent text-[#5C6B5E]">ética</span> y enfoque humano.
          </h2>
          <p className="mt-3 text-xs sm:text-base text-[#686E6A] leading-relaxed max-w-2xl">
            Entendemos que cada paciente es único. Diseñamos planes de tratamiento fundamentados en diagnósticos de alta definición, sin sobretratamientos y priorizando siempre la salud bucal a largo plazo.
          </p>
        </div>

        {/* 4 Pillars Grid with Geometric Left Accent Borders & Smooth Card Hover */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {CLINICAL_PILLARS.map((pillar, idx) => {
            const isPrimary = idx % 2 === 0;

            return (
              <div
                key={pillar.title}
                className={`bg-white p-5 sm:p-6 border-y border-r border-[#8B9B8D]/25 ${
                  isPrimary ? 'border-l-4 border-[#5C6B5E]' : 'border-l-4 border-[#8B9B8D]'
                } flex flex-col justify-between card-hover-effect group`}
                style={{
                  transitionDelay: `${idx * 80}ms`,
                }}
              >
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 bg-[#F8F8F5] text-[#5C6B5E] border border-[#8B9B8D]/20 flex items-center justify-center rounded-xs group-hover:bg-[#5C6B5E] group-hover:text-white transition-colors duration-300">
                      {getIcon(pillar.icon)}
                    </div>
                    <span className="text-xs font-mono font-bold text-[#8B9B8D]">
                      0{idx + 1}
                    </span>
                  </div>
                  
                  <h3 className="text-sm font-bold uppercase tracking-tight text-[#1E2320] group-hover:text-[#5C6B5E] transition-colors duration-200">
                    {pillar.title}
                  </h3>
                  
                  <p className="text-xs text-[#686E6A] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#8B9B8D]/15 text-[10px] uppercase font-bold tracking-widest text-[#8B9B8D] flex items-center gap-1.5">
                  <Award className="w-3 h-3 text-[#5C6B5E]" />
                  <span>Estándar Certificado</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
