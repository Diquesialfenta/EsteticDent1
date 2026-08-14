import React, { useState } from 'react';
import { SERVICES_CATALOG, buildWhatsAppUrl, CLINIC_INFO } from '../data/clinicData';
import { Calendar, Clock, MessageCircle, Send, Check, User, FileText, Sparkles } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export const AppointmentHelper: React.FC = () => {
  const [selectedService, setSelectedService] = useState<string>(SERVICES_CATALOG[0].title);
  const [patientName, setPatientName] = useState<string>('');
  const [preferredShift, setPreferredShift] = useState<string>('Mañana (9:00 - 13:00)');
  const [preferredDay, setPreferredDay] = useState<string>('Lo más pronto posible');
  const [notes, setNotes] = useState<string>('');
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 });

  const daysOptions = [
    'Lo más pronto posible',
    'Lunes',
    'Martes',
    'Miércoles',
    'Jueves',
    'Viernes',
    'Sábado',
  ];

  const shiftOptions = [
    'Mañana (9:00 - 13:00)',
    'Tarde (15:30 - 20:30)',
    'Sábado corrido (9:00 - 16:00)',
    'Cualquier horario disponible',
  ];

  const generatedMessage = `Hola Estetic Dent, me gustaría solicitar una cita odontológica:
• Paciente: ${patientName.trim() || '[Mi nombre]'}
• Especialidad de interés: ${selectedService}
• Día sugerido: ${preferredDay}
• Turno de preferencia: ${preferredShift}
${notes.trim() ? `• Consulta o síntoma: ${notes.trim()}` : ''}
Quedo atento(a) a su confirmación de disponibilidad en la sede de Arequipa. Muchas gracias.`;

  return (
    <section
      id="configurador"
      ref={ref}
      className={`py-14 sm:py-20 bg-white border-b border-[#8B9B8D]/25 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column Description */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <div className="space-y-2">
              <span className="text-[#8B9B8D] font-bold tracking-[0.2em] uppercase text-[11px] sm:text-xs block">
                Planifica tu Consulta
              </span>
              <h2 className="text-2xl sm:text-4xl font-light text-[#1E2320] leading-tight">
                Coordina tu cita personalizada <br className="hidden sm:block" />
                <span className="italic font-serif-accent text-[#5C6B5E]">sin esperas</span> ni trámites.
              </h2>
              <p className="text-xs sm:text-sm text-[#686E6A] leading-relaxed">
                Selecciona la especialidad de tu interés y tus horarios de preferencia. Nuestro equipo en Arequipa te responderá directamente vía WhatsApp para confirmar tu espacio.
              </p>
            </div>

            {/* Checklist */}
            <div className="space-y-3 pt-1">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-[#5C6B5E] text-white flex items-center justify-center rounded-xs shrink-0 mt-0.5 shadow-2xs">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <div className="text-xs sm:text-sm text-[#1E2320]">
                  <strong>Confirmación directa por WhatsApp:</strong> Atención ágil y personalizada.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-[#5C6B5E] text-white flex items-center justify-center rounded-xs shrink-0 mt-0.5 shadow-2xs">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <div className="text-xs sm:text-sm text-[#1E2320]">
                  <strong>Diagnóstico de alta definición:</strong> Presupuesto transparente y claro.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-[#5C6B5E] text-white flex items-center justify-center rounded-xs shrink-0 mt-0.5 shadow-2xs">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <div className="text-xs sm:text-sm text-[#1E2320]">
                  <strong>Ubicación céntrica:</strong> Av. Hartley E-36, Urb. La Melgariana, JL Bustamante y Rivero.
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#F8F8F5] border-l-4 border-[#8B9B8D] border-y border-r border-[#8B9B8D]/25 text-xs text-[#686E6A] transition-all hover:bg-[#F0F2EF]">
              <strong className="text-[#1E2320] block mb-1 uppercase tracking-wider text-[10px]">¿Urgencia Odontológica?</strong>
              Escríbenos de inmediato por WhatsApp indicando tu dolor o molestia para darte prioridad de turno hoy mismo.
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-[#F8F8F5] border-l-4 border-[#5C6B5E] border-y border-r border-[#8B9B8D]/30 p-5 sm:p-8 shadow-xs space-y-4 sm:space-y-5 transition-shadow hover:shadow-md">
              
              <div className="border-b border-[#8B9B8D]/20 pb-3 flex items-center justify-between">
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#1E2320] flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#5C6B5E]" />
                  <span>Configurador de Cita</span>
                </h3>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#5C6B5E] bg-white border border-[#8B9B8D]/30 px-3 py-1 rounded-full shadow-2xs">
                  WhatsApp Directo
                </span>
              </div>

              {/* Patient Name */}
              <div className="space-y-1.5">
                <label className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#1E2320] flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#5C6B5E]" />
                  <span>Nombre del Paciente</span>
                </label>
                <input
                  type="text"
                  placeholder="Ej. Jorge Truyenque"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full bg-white border border-[#8B9B8D]/35 px-3.5 py-2.5 text-xs sm:text-sm text-[#1E2320] focus:ring-2 focus:ring-[#5C6B5E]/30 focus:border-[#5C6B5E] outline-none rounded-sm transition-all duration-200"
                />
              </div>

              {/* Service Selection */}
              <div className="space-y-1.5">
                <label className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#1E2320]">
                  Especialidad de Interés
                </label>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full bg-white border border-[#8B9B8D]/35 px-3.5 py-2.5 text-xs sm:text-sm text-[#1E2320] focus:ring-2 focus:ring-[#5C6B5E]/30 focus:border-[#5C6B5E] outline-none rounded-sm transition-all duration-200"
                >
                  {SERVICES_CATALOG.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.number}. {s.title} ({s.categoryLabel})
                    </option>
                  ))}
                  <option value="Consulta de Diagnóstico General">Consulta de Diagnóstico General</option>
                  <option value="Urgencia Dental / Dolor Agudo">Urgencia Dental / Dolor Agudo</option>
                </select>
              </div>

              {/* Day & Shift Selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#1E2320] flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#5C6B5E]" />
                    <span>Día de Preferencia</span>
                  </label>
                  <select
                    value={preferredDay}
                    onChange={(e) => setPreferredDay(e.target.value)}
                    className="w-full bg-white border border-[#8B9B8D]/35 px-3 py-2.5 text-xs sm:text-sm text-[#1E2320] focus:ring-2 focus:ring-[#5C6B5E]/30 focus:border-[#5C6B5E] outline-none rounded-sm transition-all duration-200"
                  >
                    {daysOptions.map((day) => (
                      <option key={day} value={day}>
                        {day}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#1E2320] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#5C6B5E]" />
                    <span>Turno</span>
                  </label>
                  <select
                    value={preferredShift}
                    onChange={(e) => setPreferredShift(e.target.value)}
                    className="w-full bg-white border border-[#8B9B8D]/35 px-3 py-2.5 text-xs sm:text-sm text-[#1E2320] focus:ring-2 focus:ring-[#5C6B5E]/30 focus:border-[#5C6B5E] outline-none rounded-sm transition-all duration-200"
                  >
                    {shiftOptions.map((shift) => (
                      <option key={shift} value={shift}>
                        {shift}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Additional Detail */}
              <div className="space-y-1.5">
                <label className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#1E2320] flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#5C6B5E]" />
                  <span>Detalle Adicional o Síntoma (Opcional)</span>
                </label>
                <input
                  type="text"
                  placeholder="Ej. Revisión por molestia en muela o consulta de carillas"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-white border border-[#8B9B8D]/35 px-3.5 py-2.5 text-xs sm:text-sm text-[#1E2320] focus:ring-2 focus:ring-[#5C6B5E]/30 focus:border-[#5C6B5E] outline-none rounded-sm transition-all duration-200"
                />
              </div>

              {/* Live Preview Box */}
              <div className="bg-white p-3 sm:p-3.5 border border-[#8B9B8D]/25 space-y-1 text-xs text-[#686E6A]">
                <div className="font-bold text-[#5C6B5E] text-[10px] uppercase tracking-wider flex items-center gap-1">
                  <MessageCircle className="w-3 h-3" />
                  <span>Mensaje que se enviará:</span>
                </div>
                <div className="font-mono text-[11px] text-[#1E2320] bg-[#F8F8F5] p-2.5 border border-[#8B9B8D]/15 whitespace-pre-line leading-relaxed select-all">
                  {generatedMessage}
                </div>
              </div>

              {/* Submit CTA */}
              <a
                href={buildWhatsAppUrl(generatedMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#5C6B5E] hover:bg-[#1E2320] text-white py-3.5 sm:py-4 px-6 rounded-full font-bold text-xs sm:text-sm uppercase tracking-widest shadow-xs hover:shadow-md active:scale-95 transition-all duration-200 group"
              >
                <MessageCircle className="w-4 h-4 text-emerald-300 group-hover:rotate-12 transition-transform duration-200" />
                <span>Enviar Solicitud a WhatsApp ({CLINIC_INFO.phone})</span>
                <Send className="w-3.5 h-3.5" />
              </a>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
