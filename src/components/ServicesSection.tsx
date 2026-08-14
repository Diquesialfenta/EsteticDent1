import React, { useState } from 'react';
import { SERVICES_CATALOG, DentalService, buildWhatsAppUrl } from '../data/clinicData';
import { MessageCircle, Check, ArrowUpRight, Search, Sparkles } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ServicesSectionProps {
  onSelectService: (service: DentalService) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const { ref, isVisible } = useScrollReveal({ threshold: 0.05 });

  const categories = [
    { id: 'todos', label: 'Todos (7)' },
    { id: 'rehabilitacion', label: 'Rehabilitación' },
    { id: 'estetica', label: 'Armonización Facial' },
    { id: 'implantes', label: 'Implantes & Periodoncia' },
    { id: 'cirugia', label: 'Cirugía Maxilofacial' },
    { id: 'ortodoncia', label: 'Ortodoncia' },
    { id: 'endodoncia', label: 'Endodoncia' },
    { id: 'pediatria', label: 'Odontopediatría' },
  ];

  const filteredServices = SERVICES_CATALOG.filter((service) => {
    const matchesCategory = selectedCategory === 'todos' || service.category === selectedCategory;
    const matchesSearch =
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.procedures.some((p) => p.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id="servicios"
      ref={ref}
      className={`py-14 sm:py-24 border-b border-[#8B9B8D]/25 bg-[#F8F8F5] transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-[#8B9B8D] font-bold tracking-[0.2em] uppercase text-[11px] sm:text-xs block">
              Catálogo de Especialidades
            </span>
            <h2 className="text-2xl sm:text-4xl font-light text-[#1E2320] leading-tight">
              Tratamientos odontológicos y <br className="hidden sm:block" />
              <span className="italic font-serif-accent text-[#5C6B5E]">estética facial</span> integral.
            </h2>
            <p className="text-xs sm:text-sm text-[#686E6A] font-normal">
              Procedimientos ejecutados con tecnología de diagnóstico digital tridimensional en Arequipa.
            </p>
          </div>

          {/* Quick Search Input */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#8B9B8D] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar procedimiento o síntoma..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-[#8B9B8D]/40 rounded-full pl-10 pr-4 py-2.5 text-xs text-[#1E2320] placeholder-[#686E6A] focus:outline-none focus:ring-2 focus:ring-[#5C6B5E]/30 focus:border-[#5C6B5E] transition-all duration-200 shadow-xs"
            />
          </div>
        </div>

        {/* Category Filters Pills - Mobile Smooth Scroll */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 sm:mb-8 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 whitespace-nowrap shrink-0 border active:scale-95 ${
                selectedCategory === cat.id
                  ? 'bg-[#5C6B5E] text-white border-[#5C6B5E] shadow-xs'
                  : 'bg-white text-[#1E2320] border-[#8B9B8D]/30 hover:border-[#5C6B5E] hover:text-[#5C6B5E]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Cards Grid with Staggered Visual Feel */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredServices.map((service, index) => {
            const isDarkGreenAccent = index % 2 === 0;

            return (
              <article
                key={service.id}
                className={`bg-white p-5 sm:p-7 border-y border-r border-[#8B9B8D]/25 ${
                  isDarkGreenAccent ? 'border-l-4 border-[#5C6B5E]' : 'border-l-4 border-[#8B9B8D]'
                } shadow-xs card-hover-effect flex flex-col justify-between group animate-fadeIn`}
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <div className="space-y-3.5 sm:space-y-4">
                  
                  {/* Number & Category Badge */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#8B9B8D] tracking-wider">
                      {service.number}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#5C6B5E] bg-[#8B9B8D]/15 px-2.5 py-0.5 rounded-full">
                      {service.categoryLabel}
                    </span>
                  </div>

                  <div className="relative aspect-[4/3] overflow-hidden bg-[#E7EAE4]">
                    <img
                      src={service.imageUrl}
                      alt={`Imagen representativa de ${service.title}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-[#1E2320]/15 to-transparent" />
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <h3 className="text-base sm:text-lg font-bold uppercase tracking-tight text-[#1E2320] group-hover:text-[#5C6B5E] transition-colors duration-200">
                      {service.title}
                    </h3>
                    <p className="text-xs text-[#686E6A] mt-1 font-medium leading-snug">
                      {service.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-[#1E2320]/80 line-clamp-3 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Procedures List */}
                  <div className="pt-3 border-t border-[#8B9B8D]/15 space-y-2">
                    <span className="text-[10px] font-bold tracking-widest text-[#8B9B8D] uppercase block">
                      Procedimientos frecuentes:
                    </span>
                    <ul className="space-y-1.5">
                      {service.procedures.slice(0, 3).map((proc, i) => (
                        <li key={i} className="text-xs text-[#1E2320] flex items-start gap-2 line-clamp-1">
                          <Check className="w-3.5 h-3.5 text-[#5C6B5E] shrink-0 mt-0.5" />
                          <span className="truncate">{proc}</span>
                        </li>
                      ))}
                      {service.procedures.length > 3 && (
                        <li className="text-[11px] text-[#5C6B5E] font-medium pl-5">
                          + {service.procedures.length - 3} procedimiento adicional
                        </li>
                      )}
                    </ul>
                  </div>

                </div>

                {/* Card Footer Actions */}
                <div className="pt-5 mt-5 border-t border-[#8B9B8D]/20 space-y-2">
                  <a
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#5C6B5E] hover:bg-[#1E2320] text-white py-3 px-4 rounded-full text-xs font-bold uppercase tracking-widest shadow-xs hover:shadow-md active:scale-95 transition-all duration-200 group/btn"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-300 shrink-0 group-hover/btn:rotate-12 transition-transform duration-200" />
                    <span className="truncate">{service.ctaText}</span>
                  </a>

                  <button
                    onClick={() => onSelectService(service)}
                    className="w-full inline-flex items-center justify-center gap-1.5 text-xs text-[#686E6A] hover:text-[#1E2320] hover:bg-[#8B9B8D]/10 py-2 px-3 rounded-md transition-colors duration-150 font-semibold uppercase tracking-wider text-[10px] active:scale-98"
                  >
                    <span>Ver Ficha Clínica Completa</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Empty state */}
        {filteredServices.length === 0 && (
          <div className="text-center py-12 bg-white border border-[#8B9B8D]/25 p-8 animate-fadeIn">
            <p className="text-sm text-[#1E2320] font-bold uppercase tracking-wider">No se encontraron procedimientos</p>
            <p className="text-xs text-[#686E6A] mt-1">Prueba seleccionando otra categoría o escríbenos directamente por WhatsApp.</p>
            <button
              onClick={() => {
                setSelectedCategory('todos');
                setSearchQuery('');
              }}
              className="mt-4 px-6 py-2.5 bg-[#5C6B5E] text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#1E2320] active:scale-95 transition-all"
            >
              Restablecer filtros
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
