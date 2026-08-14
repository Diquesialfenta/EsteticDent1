import React from 'react';
import { CLINIC_INFO, buildWhatsAppUrl, getClinicCurrentStatus } from '../data/clinicData';
import { MessageCircle, MapPin, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface HeroProps {
  onExploreServices: () => void;
  onOpenAppointmentHelper: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreServices, onOpenAppointmentHelper }) => {
  const status = getClinicCurrentStatus();
  const { ref, isVisible } = useScrollReveal({ threshold: 0.05 });

  return (
    <section
      ref={ref}
      className={`relative overflow-hidden pt-6 pb-14 md:pt-14 md:pb-20 border-b border-[#8B9B8D]/25 bg-[#F8F8F5] transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <img
        src="https://cdn.builder.io/api/v1/image/assets%2F2edb85a31d244d38b90dfab51518ad9a%2Fe9e6c6fdf5864f72b5c2226b41f7c10e"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 z-0 h-full w-full object-cover object-[30%_center] lg:object-center"
      />
      <div className="absolute inset-0 z-[1] bg-[#5C6B5E]/40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          {/* Main Hero Statement (Col 1-7) */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5 sm:space-y-6">
            
            {/* Super Header Tag */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <span className="text-[#F8F8F5] font-bold tracking-[0.2em] uppercase text-[11px] sm:text-xs">
                Odontología Integral Especializada
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-[#8B9B8D]/30 text-[10px] uppercase font-bold tracking-wider text-[#1E2320] shadow-2xs rounded-xs">
                <span className={`w-1.5 h-1.5 rounded-full ${status.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-stone-400'}`} />
                <span>{status.isOpen ? 'Atendiendo en Arequipa' : status.message}</span>
              </span>
            </div>

            {/* Geometric Title with Serif Accent */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-light text-[#F8F8F5] leading-[1.15] sm:leading-[1.1] tracking-tight">
              Transformamos <br className="hidden sm:block" />
              <span className="italic font-serif-accent text-[#D9E5D8] font-normal inline-block transform hover:scale-[1.02] transition-transform duration-300">
                sonrisas
              </span>{' '}
              con <br className="hidden sm:block" />
              precisión y calidez.
            </h1>

            {/* Editorial Description */}
            <p className="text-[#F8F8F5] text-sm sm:text-lg max-w-lg leading-relaxed font-normal">
              Clínica odontológica de alta especialización en Arequipa. Diagnóstico digital avanzado, protocolos indoloros y planes de tratamiento a medida.
            </p>

            {/* Action Buttons - Geometric Balance Pill Style */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-1 sm:pt-2">
              <a
                href={buildWhatsAppUrl('Hola Estetic Dent, deseo agendar una consulta odontológica en su sede de Arequipa.')}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#5C6B5E] text-white px-7 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-widest hover:bg-[#1E2320] active:scale-95 transition-all duration-200 shadow-xs hover:shadow-md inline-flex items-center justify-center gap-2 group"
              >
                <MessageCircle className="w-4 h-4 text-emerald-300 group-hover:rotate-12 transition-transform duration-300" />
                <span>Agendar Cita WhatsApp</span>
              </a>

              <a
                href="#servicios"
                onClick={(e) => {
                  e.preventDefault();
                  onExploreServices();
                }}
                className="border border-[#D9E5D8] bg-white sm:bg-transparent text-[#5C6B5E] sm:text-[#F8F8F5] px-7 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-widest hover:bg-[#8B9B8D] hover:text-white active:scale-95 transition-all duration-200 inline-flex items-center justify-center gap-2 shadow-2xs"
              >
                <Sparkles className="w-4 h-4" />
                <span>Explorar 7 Especialidades</span>
              </a>
            </div>

            {/* Bottom Value Metas */}
            <div className="pt-5 sm:pt-6 border-t border-[#8B9B8D]/25 grid grid-cols-3 gap-2 sm:gap-4">
              <div className="transition-transform duration-200 hover:-translate-y-0.5">
                <p className="text-[9px] sm:text-[10px] uppercase tracking-widest text-[#D9E5D8] font-bold">Ubicación</p>
                <p className="text-xs sm:text-sm font-semibold text-[#F8F8F5] mt-0.5 truncate">Av. Hartley E-36</p>
                <p className="text-[10px] sm:text-[11px] text-[#F8F8F5]/85 truncate">JL Bustamante</p>
              </div>
              <div className="border-l border-[#8B9B8D]/25 pl-2.5 sm:pl-4 transition-transform duration-200 hover:-translate-y-0.5">
                <p className="text-[9px] sm:text-[10px] uppercase tracking-widest text-[#D9E5D8] font-bold">Atención</p>
                <p className="text-xs sm:text-sm font-semibold text-[#F8F8F5] mt-0.5 truncate">Lunes a Sábado</p>
                <p className="text-[10px] sm:text-[11px] text-[#F8F8F5]/85 truncate">Turno Mañana & Tarde</p>
              </div>
              <div className="border-l border-[#8B9B8D]/25 pl-2.5 sm:pl-4 transition-transform duration-200 hover:-translate-y-0.5">
                <p className="text-[9px] sm:text-[10px] uppercase tracking-widest text-[#D9E5D8] font-bold">Protocolos</p>
                <p className="text-xs sm:text-sm font-semibold text-[#F8F8F5] mt-0.5 truncate">100% Indoloros</p>
                <p className="text-[10px] sm:text-[11px] text-[#F8F8F5]/85 truncate">Bioseguridad digital</p>
              </div>
            </div>

          </div>

          {/* Geometric Service Grid Mosaic (Col 8-12) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="grid grid-cols-2 gap-3 sm:gap-3.5 h-full">
              
              {/* Box 1: White with Primary Left Border */}
              <a
                href="#servicios"
                onClick={(e) => {
                  e.preventDefault();
                  onExploreServices();
                }}
                className="bg-white p-4 sm:p-6 border-l-4 border-[#5C6B5E] border-y border-r border-[#8B9B8D]/25 flex flex-col justify-between card-hover-effect group touch-active"
              >
                <span className="text-[10px] font-mono font-bold text-[#8B9B8D]">01</span>
                <div className="my-2">
                  <h3 className="font-bold text-xs sm:text-sm uppercase tracking-tight text-[#1E2320] group-hover:text-[#5C6B5E] transition-colors duration-200">
                    Rehabilitación
                  </h3>
                  <p className="text-[11px] text-[#686E6A] mt-1 leading-snug hidden sm:block">
                    Recuperación de función y estética dental.
                  </p>
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#5C6B5E] flex items-center gap-1">
                  <span>Ver detalle</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </a>

              {/* Box 2: Sage Green Solid */}
              <a
                href="#servicios"
                onClick={(e) => {
                  e.preventDefault();
                  onExploreServices();
                }}
                className="bg-[#8B9B8D] text-white p-4 sm:p-6 flex flex-col justify-between card-hover-effect group touch-active shadow-xs"
              >
                <span className="text-[10px] font-mono font-bold text-white/70">02</span>
                <div className="my-2">
                  <h3 className="font-bold text-xs sm:text-sm uppercase tracking-tight text-white group-hover:translate-x-0.5 transition-transform">
                    Armonización
                  </h3>
                  <p className="text-[11px] text-white/90 mt-1 leading-snug hidden sm:block">
                    Equilibrio estético y rejuvenecimiento facial.
                  </p>
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-white flex items-center gap-1">
                  <span>Ver detalle</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </a>

              {/* Box 3: White with Secondary Left Border */}
              <a
                href="#servicios"
                onClick={(e) => {
                  e.preventDefault();
                  onExploreServices();
                }}
                className="bg-white p-4 sm:p-6 border-l-4 border-[#8B9B8D] border-y border-r border-[#8B9B8D]/25 flex flex-col justify-between card-hover-effect group touch-active"
              >
                <span className="text-[10px] font-mono font-bold text-[#8B9B8D]">03</span>
                <div className="my-2">
                  <h3 className="font-bold text-xs sm:text-sm uppercase tracking-tight text-[#1E2320] group-hover:text-[#5C6B5E] transition-colors duration-200">
                    Periodoncia
                  </h3>
                  <p className="text-[11px] text-[#686E6A] mt-1 leading-snug hidden sm:block">
                    Salud de encías e implantes definitivos.
                  </p>
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#5C6B5E] flex items-center gap-1">
                  <span>Ver detalle</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </a>

              {/* Box 4: Dark Sage Primary Solid */}
              <a
                href="#servicios"
                onClick={(e) => {
                  e.preventDefault();
                  onExploreServices();
                }}
                className="bg-[#5C6B5E] text-white p-4 sm:p-6 flex flex-col justify-between card-hover-effect group touch-active shadow-xs"
              >
                <span className="text-[10px] font-mono font-bold text-white/70">05</span>
                <div className="my-2">
                  <h3 className="font-bold text-xs sm:text-sm uppercase tracking-tight text-white group-hover:translate-x-0.5 transition-transform">
                    Ortodoncia
                  </h3>
                  <p className="text-[11px] text-white/90 mt-1 leading-snug hidden sm:block">
                    Alineación invisible y tradicional.
                  </p>
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-white flex items-center gap-1">
                  <span>Ver detalle</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </a>

              {/* Box 5: White with Primary Left Border */}
              <a
                href="#servicios"
                onClick={(e) => {
                  e.preventDefault();
                  onExploreServices();
                }}
                className="bg-white p-4 sm:p-6 border-l-4 border-[#5C6B5E] border-y border-r border-[#8B9B8D]/25 flex flex-col justify-between card-hover-effect group touch-active"
              >
                <span className="text-[10px] font-mono font-bold text-[#8B9B8D]">06</span>
                <div className="my-2">
                  <h3 className="font-bold text-xs sm:text-sm uppercase tracking-tight text-[#1E2320] group-hover:text-[#5C6B5E] transition-colors duration-200">
                    Endodoncia
                  </h3>
                  <p className="text-[11px] text-[#686E6A] mt-1 leading-snug hidden sm:block">
                    Salvamento del diente y eliminación del dolor.
                  </p>
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#5C6B5E] flex items-center gap-1">
                  <span>Ver detalle</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </a>

              {/* Box 6: White with Secondary Left Border */}
              <a
                href="#servicios"
                onClick={(e) => {
                  e.preventDefault();
                  onExploreServices();
                }}
                className="bg-white p-4 sm:p-6 border-l-4 border-[#8B9B8D] border-y border-r border-[#8B9B8D]/25 flex flex-col justify-between card-hover-effect group touch-active"
              >
                <span className="text-[10px] font-mono font-bold text-[#8B9B8D]">07</span>
                <div className="my-2">
                  <h3 className="font-bold text-xs sm:text-sm uppercase tracking-tight text-[#1E2320] group-hover:text-[#5C6B5E] transition-colors duration-200">
                    Odontopediatría
                  </h3>
                  <p className="text-[11px] text-[#686E6A] mt-1 leading-snug hidden sm:block">
                    Cuidado dental especializado para niños.
                  </p>
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#5C6B5E] flex items-center gap-1">
                  <span>Ver detalle</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </a>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
