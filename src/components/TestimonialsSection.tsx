import React from 'react';
import { TESTIMONIALS, buildWhatsAppUrl } from '../data/clinicData';
import { Star, MessageCircle, Quote } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export const TestimonialsSection: React.FC = () => {
  const featuredTestimonial = TESTIMONIALS.find((t) => t.isFeatured) || TESTIMONIALS[0];
  const regularTestimonials = TESTIMONIALS.filter((t) => !t.isFeatured);
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <section
      id="testimonios"
      ref={ref}
      className={`py-14 sm:py-24 border-b border-[#8B9B8D]/25 bg-[#F8F8F5] transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <span className="text-[#8B9B8D] font-bold tracking-[0.2em] uppercase text-[11px] sm:text-xs block mb-2">
            Opiniones & Experiencias
          </span>
          <h2 className="text-2xl sm:text-4xl font-light text-[#1E2320] leading-tight">
            La confianza de nuestros pacientes <br className="hidden sm:block" />
            es nuestro <span className="italic font-serif-accent text-[#5C6B5E]">mayor respaldo</span>.
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-[#686E6A]">
            Atención cercana, sin prisas y con alta precisión clínica en José Luis Bustamante y Rivero, Arequipa.
          </p>
        </div>

        {/* Featured Testimonial Card - Geometric Balance Style */}
        <div className="mb-6 sm:mb-8">
          <div className="bg-white p-5 sm:p-8 border-l-4 border-[#5C6B5E] border-y border-r border-[#8B9B8D]/30 shadow-xs card-hover-effect">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              
              <div className="lg:col-span-8 space-y-3.5 sm:space-y-4">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400 transition-transform hover:scale-110" />
                  ))}
                  <span className="text-xs font-bold font-mono text-[#1E2320] ml-2">5.0 / 5.0 Excelente</span>
                </div>

                <blockquote className="text-base sm:text-xl font-serif-accent italic text-[#1E2320] leading-relaxed">
                  "{featuredTestimonial.content}"
                </blockquote>

                <div className="pt-2 flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#5C6B5E] text-white flex items-center justify-center font-bold text-xs rounded-xs shadow-2xs">
                    JT
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#1E2320]">
                      — {featuredTestimonial.author}
                    </div>
                    <div className="text-[11px] text-[#686E6A]">
                      {featuredTestimonial.role} • {featuredTestimonial.location}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 bg-[#F8F8F5] p-4 sm:p-5 border border-[#8B9B8D]/25 space-y-2.5">
                <div className="text-[10px] font-bold tracking-widest text-[#5C6B5E] uppercase flex items-center gap-1.5">
                  <Quote className="w-3.5 h-3.5 text-[#5C6B5E]" />
                  <span>Paciencia & Profesionalismo</span>
                </div>
                <p className="text-xs text-[#686E6A] leading-relaxed">
                  Enfocamos cada procedimiento en brindar total serenidad y confort, explicando cada paso del tratamiento con honestidad.
                </p>
                <a
                  href={buildWhatsAppUrl('Hola Estetic Dent, leí las opiniones de la clínica y deseo agendar una consulta de evaluación.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5C6B5E] hover:text-[#1E2320] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Agendar por WhatsApp</span>
                </a>
              </div>

            </div>
          </div>
        </div>

        {/* Natural Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {regularTestimonials.map((testimonial, idx) => {
            const isDarkGreen = idx % 2 === 0;

            return (
              <div
                key={testimonial.id}
                className={`bg-white p-5 sm:p-6 border-y border-r border-[#8B9B8D]/25 ${
                  isDarkGreen ? 'border-l-4 border-[#5C6B5E]' : 'border-l-4 border-[#8B9B8D]'
                } shadow-xs flex flex-col justify-between space-y-4 card-hover-effect`}
                style={{ transitionDelay: `${idx * 70}ms` }}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    {testimonial.treatment && (
                      <span className="text-[9px] font-bold uppercase tracking-wider text-[#5C6B5E] bg-[#8B9B8D]/15 px-2 py-0.5 rounded-none">
                        {testimonial.treatment}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-[#1E2320] leading-relaxed italic">
                    "{testimonial.content}"
                  </p>
                </div>

                <div className="pt-3 border-t border-[#8B9B8D]/15 flex items-center gap-2.5">
                  <div className="w-7 h-7 bg-[#8B9B8D]/20 text-[#1E2320] flex items-center justify-center font-bold text-[10px] rounded-xs shrink-0">
                    {testimonial.author.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="overflow-hidden">
                    <div className="text-xs font-bold uppercase tracking-tight text-[#1E2320] truncate">
                      {testimonial.author}
                    </div>
                    <div className="text-[10px] text-[#686E6A] truncate">
                      {testimonial.location}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
