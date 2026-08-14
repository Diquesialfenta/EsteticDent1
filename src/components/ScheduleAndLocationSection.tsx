import React, { useState } from 'react';
import { CLINIC_INFO, CLINIC_SCHEDULE, getClinicCurrentStatus, buildWhatsAppUrl } from '../data/clinicData';
import { MapPin, Clock, Phone, Mail, ExternalLink, Copy, Check, Navigation, MessageCircle } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export const ScheduleAndLocationSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const status = getClinicCurrentStatus();
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const peruTime = new Date(utc - 5 * 3600000);
  const currentPeruDayIndex = peruTime.getDay();

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(CLINIC_INFO.fullAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <section
      id="ubicacion"
      ref={ref}
      className={`py-14 sm:py-24 border-b border-[#8B9B8D]/25 bg-white transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-12" id="horarios">
          <span className="text-[#8B9B8D] font-bold tracking-[0.2em] uppercase text-[11px] sm:text-xs block mb-2">
            Horarios & Localización
          </span>
          <h2 className="text-2xl sm:text-4xl font-light text-[#1E2320] leading-tight">
            Nuestra clínica en <br className="hidden sm:block" />
            <span className="italic font-serif-accent text-[#5C6B5E]">José Luis Bustamante y Rivero</span>, Arequipa.
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-[#686E6A]">
            Instalaciones modernas, ambiente sereno y facilidad de acceso en la Av. Hartley.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* Left Column: Schedule & Real-time status (Col 1-5) */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            
            {/* Status & Schedule Card */}
            <div className="bg-[#F8F8F5] border-l-4 border-[#5C6B5E] border-y border-r border-[#8B9B8D]/30 p-5 sm:p-6 space-y-4 shadow-xs card-hover-effect">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#5C6B5E] flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  <span>Estado de Atención</span>
                </span>
                <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 ${
                  status.isOpen 
                    ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' 
                    : 'bg-stone-200 text-stone-700'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${status.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-stone-500'}`} />
                  <span>{status.isOpen ? 'Abierto Ahora' : 'Cerrado Ahora'}</span>
                </span>
              </div>

              <div className="text-sm font-semibold text-[#1E2320]">
                {status.message}
              </div>

              {status.nextOpeningText && (
                <div className="text-xs text-[#686E6A] bg-white p-2.5 border border-[#8B9B8D]/25 font-medium">
                  {status.nextOpeningText}
                </div>
              )}

              {/* Schedule Table */}
              <div className="pt-3 border-t border-[#8B9B8D]/20 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#1E2320] mb-2 flex items-center justify-between">
                  <span>Horarios de la Semana</span>
                  <span className="text-[10px] text-[#686E6A] font-normal font-mono">Arequipa (GMT-5)</span>
                </div>

                <div className="space-y-1 text-xs">
                  {CLINIC_SCHEDULE.map((item) => {
                    const isToday = item.dayIndex === currentPeruDayIndex;

                    return (
                      <div
                        key={item.day}
                        className={`flex items-center justify-between p-2 rounded-xs transition-colors duration-200 ${
                          isToday
                            ? 'bg-[#5C6B5E] text-white font-bold shadow-xs'
                            : 'text-[#1E2320] hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="uppercase text-[11px] tracking-wide">{item.day}</span>
                          {isToday && (
                            <span className="text-[8px] uppercase tracking-widest bg-white text-[#5C6B5E] px-1 py-0.2 font-bold rounded-2xs">
                              HOY
                            </span>
                          )}
                        </div>

                        <div className="text-right">
                          {item.isOpen ? (
                            <div className="space-y-0.5 font-mono text-[11px]">
                              {item.shifts.map((s, idx) => (
                                <div key={idx}>{s}</div>
                              ))}
                            </div>
                          ) : (
                            <span className={`font-bold uppercase text-[10px] ${isToday ? 'text-rose-200' : 'text-rose-600'}`}>
                              CERRADO
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Direct Contact Channels */}
            <div className="bg-[#F8F8F5] border-l-4 border-[#8B9B8D] border-y border-r border-[#8B9B8D]/30 p-5 sm:p-6 space-y-3 text-xs text-[#1E2320] shadow-xs">
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#1E2320] pb-2 border-b border-[#8B9B8D]/20">
                Canales de Atención Directa
              </h4>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#5C6B5E] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[10px] uppercase tracking-wider text-[#686E6A]">Teléfono & WhatsApp:</div>
                  <a
                    href={buildWhatsAppUrl('Hola Estetic Dent, me gustaría hacer una consulta.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#5C6B5E] hover:underline font-mono text-sm font-bold block mt-0.5"
                  >
                    {CLINIC_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-1">
                <Mail className="w-4 h-4 text-[#5C6B5E] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[10px] uppercase tracking-wider text-[#686E6A]">Correo Electrónico:</div>
                  <a
                    href={`mailto:${CLINIC_INFO.email}`}
                    className="text-[#1E2320] hover:text-[#5C6B5E] transition-colors block mt-0.5 font-medium"
                  >
                    {CLINIC_INFO.email}
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Location & Google Map (Col 6-12) */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            
            <div className="bg-[#F8F8F5] border-l-4 border-[#5C6B5E] border-y border-r border-[#8B9B8D]/30 p-5 sm:p-8 space-y-4 sm:space-y-5 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[#5C6B5E] text-white flex items-center justify-center rounded-xs shrink-0 shadow-2xs">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs sm:text-sm uppercase tracking-wider text-[#1E2320]">
                      Dirección en Arequipa
                    </h3>
                    <p className="text-xs sm:text-sm text-[#686E6A] mt-0.5">
                      {CLINIC_INFO.fullAddress}
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleCopyAddress}
                  className="inline-flex items-center justify-center gap-1.5 text-xs bg-white text-[#1E2320] border border-[#8B9B8D]/40 px-4 py-2 rounded-full font-bold uppercase tracking-wider hover:bg-[#F8F8F5] active:scale-95 transition-all duration-200 shrink-0 shadow-2xs"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600 animate-scaleUp" />
                      <span className="text-emerald-700">Dirección Copiada</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#5C6B5E]" />
                      <span>Copiar Dirección</span>
                    </>
                  )}
                </button>
              </div>

              {/* Embedded Google Map */}
              <div className="relative w-full h-72 sm:h-80 border border-[#8B9B8D]/35 bg-stone-100 overflow-hidden group">
                <iframe
                  title="Mapa de Ubicación Estetic Dent Arequipa"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3827.420658428574!2d-71.5273523!3d-16.4269894!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91424b172a39a04f%3A0x679c6ad36c535790!2sUrb.%20La%20Melgariana%20E-36%2C%20Av.%20Hartley%2C%20Jos%C3%A9%20Luis%20Bustamante%20y%20Rivero%2004009%2C%20Peru!5e0!3m2!1ses!2spe!4v1700000000000!5m2!1ses!2spe"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full grayscale-[50%] contrast-110 opacity-95 group-hover:grayscale-0 transition-all duration-500"
                />

                {/* Map Action Button */}
                <div className="absolute bottom-3 right-3 flex items-center gap-2">
                  <a
                    href={CLINIC_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#1E2320] hover:bg-[#5C6B5E] text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider px-4 sm:px-5 py-2.5 rounded-full shadow-md flex items-center gap-2 transition-all duration-200 active:scale-95"
                  >
                    <Navigation className="w-3.5 h-3.5 text-emerald-300" />
                    <span>Abrir en Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Guide Link */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 pt-1">
                <div className="text-xs text-[#686E6A]">
                  Referencia: Av. Hartley, Urb. La Melgariana E-36, JL Bustamante y Rivero.
                </div>

                <a
                  href={buildWhatsAppUrl('Hola Estetic Dent, deseo solicitar indicaciones para llegar a su consultorio.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold uppercase tracking-wider text-[#5C6B5E] hover:underline flex items-center gap-1.5 shrink-0 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Pedir Guía de Ruta por WhatsApp</span>
                </a>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
