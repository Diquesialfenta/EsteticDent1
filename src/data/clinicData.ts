export interface ServiceProcedure {
  title: string;
  description?: string;
}

export interface DentalService {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: 'rehabilitacion' | 'estetica' | 'implantes' | 'cirugia' | 'ortodoncia' | 'endodoncia' | 'pediatria';
  categoryLabel: string;
  description: string;
  procedures: string[];
  benefits: string[];
  ctaText: string;
  whatsappMessage: string;
  iconName: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role?: string;
  location?: string;
  verified: boolean;
  content: string;
  treatment?: string;
  isFeatured?: boolean;
}

export interface ClinicHoursDay {
  day: string;
  shifts: string[];
  isOpen: boolean;
  dayIndex: number; // 0 = Sunday, 1 = Monday, etc.
}

export const CLINIC_INFO = {
  name: 'Estetic Dent',
  tagline: 'Odontología Integral Especializada',
  logoUrl: 'https://cdn.builder.io/api/v1/image/assets%2F2edb85a31d244d38b90dfab51518ad9a%2F1856c5f7a0d6425181672bda817059f8?format=webp&width=800&height=1200',
  phone: '+51 952424180',
  phoneRaw: '51952424180',
  phoneClean: '51952424180',
  email: 'esteticdent.mk@gmail.com',
  address: 'Urb. La Melgariana E-36 Av. Hartley',
  district: 'José Luis Bustamante y Rivero',
  city: 'Arequipa',
  country: 'Perú',
  postalCode: '04009',
  fullAddress: 'Urb. La Melgariana E-36 Av. Hartley, José Luis Bustamante y Rivero, Arequipa, Perú, 04009',
  mapsUrl: 'https://maps.app.goo.gl/XfWMR1aFuubuWCBN6',
  facebookUrl: 'https://www.facebook.com/esteticdentaqp/',
  instagramUrl: 'https://www.instagram.com/esteticdentaqp/',
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${CLINIC_INFO.phoneRaw}?text=${encoded}`;
}

export const CLINIC_SCHEDULE: ClinicHoursDay[] = [
  { day: 'Lunes', shifts: ['9:00 - 13:00', '15:30 - 20:30'], isOpen: true, dayIndex: 1 },
  { day: 'Martes', shifts: ['9:00 - 13:00', '15:30 - 20:30'], isOpen: true, dayIndex: 2 },
  { day: 'Miércoles', shifts: ['9:00 - 13:00', '15:30 - 20:30'], isOpen: true, dayIndex: 3 },
  { day: 'Jueves', shifts: ['9:00 - 13:00', '15:30 - 20:30'], isOpen: true, dayIndex: 4 },
  { day: 'Viernes', shifts: ['9:00 - 13:00', '15:30 - 20:30'], isOpen: true, dayIndex: 5 },
  { day: 'Sábado', shifts: ['9:00 - 16:00 (Corrido)'], isOpen: true, dayIndex: 6 },
  { day: 'Domingo', shifts: ['Cerrado'], isOpen: false, dayIndex: 0 },
];

export function getClinicCurrentStatus(): { isOpen: boolean; message: string; nextOpeningText?: string } {
  // Arequipa is UTC-5
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const peruTime = new Date(utc - 5 * 3600000);
  
  const day = peruTime.getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
  const hours = peruTime.getHours();
  const minutes = peruTime.getMinutes();
  const currentMinutes = hours * 60 + minutes;

  if (day === 0) {
    return {
      isOpen: false,
      message: 'Cerrado los domingos',
      nextOpeningText: 'Abrimos el lunes a las 9:00 AM'
    };
  }

  if (day >= 1 && day <= 5) {
    // Mon-Fri: 9:00 (540m) - 13:00 (780m) and 15:30 (930m) - 20:30 (1230m)
    const morningStart = 9 * 60;
    const morningEnd = 13 * 60;
    const afternoonStart = 15 * 60 + 30;
    const afternoonEnd = 20 * 60 + 30;

    if (currentMinutes >= morningStart && currentMinutes < morningEnd) {
      return { isOpen: true, message: 'Atendiendo en turno mañana (hasta la 1:00 PM)' };
    }
    if (currentMinutes >= morningEnd && currentMinutes < afternoonStart) {
      return { isOpen: false, message: 'Receso de almuerzo', nextOpeningText: 'Reanudamos a las 3:30 PM' };
    }
    if (currentMinutes >= afternoonStart && currentMinutes < afternoonEnd) {
      return { isOpen: true, message: 'Atendiendo en turno tarde (hasta las 8:30 PM)' };
    }
    if (currentMinutes < morningStart) {
      return { isOpen: false, message: 'Cerrado por ahora', nextOpeningText: 'Abrimos hoy a las 9:00 AM' };
    }
    return { isOpen: false, message: 'Cerrado por hoy', nextOpeningText: day === 5 ? 'Abrimos mañana sábado a las 9:00 AM' : 'Abrimos mañana a las 9:00 AM' };
  }

  if (day === 6) {
    // Saturday: 9:00 (540m) - 16:00 (960m)
    const satStart = 9 * 60;
    const satEnd = 16 * 60;
    if (currentMinutes >= satStart && currentMinutes < satEnd) {
      return { isOpen: true, message: 'Atendiendo en horario corrido (hasta las 4:00 PM)' };
    }
    if (currentMinutes < satStart) {
      return { isOpen: false, message: 'Cerrado por ahora', nextOpeningText: 'Abrimos hoy a las 9:00 AM' };
    }
    return { isOpen: false, message: 'Cerrado por hoy', nextOpeningText: 'Abrimos el lunes a las 9:00 AM' };
  }

  return { isOpen: false, message: 'Consultar por WhatsApp' };
}

export const SERVICES_CATALOG: DentalService[] = [
  {
    id: 'rehabilitacion-oral',
    number: '01',
    title: 'Rehabilitación Oral',
    subtitle: 'Recuperación integral de la función masticatoria y armonía de la sonrisa',
    category: 'rehabilitacion',
    categoryLabel: 'Especialidad Restauradora',
    description: 'La Rehabilitación Oral es el área de la odontología responsable de restaurar de forma integral la funcionalidad, oclusión (mordida) y estética en pacientes con desgaste severo, fracturas o pérdida múltiple de piezas dentales. Mediante un diagnóstico digital avanzado, diseñamos planes de tratamiento personalizados que devuelven el equilibrio biomecánico y visual a tu boca.',
    procedures: [
      'Prótesis fijas y removibles (libres de metal y de alta resistencia).',
      'Coronas y carillas cerámicas de alta precisión estética.',
      'Incrustaciones (inlays/onlays) para reconstrucción conservadora.',
      'Tratamiento multidisciplinario del colapso de mordida.',
    ],
    benefits: [
      'Restablecimiento óptimo de la masticación y fonación.',
      'Distribución uniforme de las fuerzas de mordida para prevenir dolor articular (ATM).',
      'Sonrisa natural, simétrica y adaptada a la fisonomía facial.',
    ],
    ctaText: 'Agenda una consulta de evaluación',
    whatsappMessage: 'Hola Estetic Dent, me gustaría agendar una consulta de evaluación para el tratamiento de Rehabilitación Oral. Por favor, indíquenme la disponibilidad.',
    iconName: 'Sparkles',
    imageUrl: 'https://cdn.builder.io/api/v1/image/assets%2F2edb85a31d244d38b90dfab51518ad9a%2F6194412484e9493fb34cdb253f8f2aa6?format=webp&width=800&height=1200',
  },
  {
    id: 'armonizacion-facial',
    number: '02',
    title: 'Armonización Facial',
    subtitle: 'Equilibrio estético, proporciones y rejuvenecimiento natural del rostro',
    category: 'estetica',
    categoryLabel: 'Estética & Rejuvenecimiento',
    description: 'Procedimientos médico-estéticos no invasivos enfocados en realzar la belleza natural y restaurar la simetría de las facciones, integrando la armonía de la sonrisa con el contorno facial general. Cada técnica se aplica con precisión anatómica para lograr un aspecto fresco y rejuvenecido sin alterar las expresiones características del rostro.',
    procedures: [
      'Aplicación de ácido hialurónico (perfilado/volumen labial, mentón, pómulos y surcos).',
      'Toxina botulínica para el suavizado de líneas de expresión y control del bruxismo.',
      'Definición y marcaje del contorno mandibular.',
      'Bioestimulación de colágeno para mejorar la calidad y firmeza de la piel.',
    ],
    benefits: [
      'Procedimientos seguros, rápidos y con mínimo tiempo de recuperación.',
      'Resultados armónicos, medidos y visualmente naturales.',
      'Mejora estructural que complementa y enmarca los tratamientos dentales.',
    ],
    ctaText: 'Agenda una consulta de armonización',
    whatsappMessage: 'Hola Estetic Dent, deseo agendar una consulta de evaluación para Armonización Facial. Quisiera conocer más sobre las opciones disponibles.',
    iconName: 'Smile',
    imageUrl: 'https://cdn.builder.io/api/v1/image/assets%2F2edb85a31d244d38b90dfab51518ad9a%2F90fc2f706cfd4ff4aa70fac9c4f7acb1?format=webp&width=800&height=1200',
  },
  {
    id: 'periodoncia-implantologia',
    number: '03',
    title: 'Periodoncia e Implantología',
    subtitle: 'Preservación de encías, soporte óseo y sustitución definitiva de piezas dentales',
    category: 'implantes',
    categoryLabel: 'Salud Periodontal & Implantes',
    description: 'Especialidad enfocada en dos pilares fundamentales: mantener la salud de los tejidos que sostienen los dientes (encía y hueso) y reponer de forma definitiva las piezas ausentes mediante implantes dentales osteointegrados.',
    procedures: [
      'Tratamiento de gingivitis y periodontitis (raspado y alisado radicular).',
      'Cirugía plástica periodontal e injertos de tejido conectivo/encía.',
      'Implantes dentales unitarios, múltiples y prótesis completas sobre implantes.',
      'Regeneración ósea guiada para colocación de implantes en zonas complejas.',
    ],
    benefits: [
      'Detiene la pérdida ósea y previene la movilidad o caída de piezas naturales.',
      'Implantes de titanio/zirconio altamente biocompatibles con durabilidad de por vida bajo cuidado adecuado.',
      'Sensación, firmeza y estética idénticas a las de un diente natural.',
    ],
    ctaText: 'Agenda una consulta periodontal o de implantes',
    whatsappMessage: 'Hola Estetic Dent, solicito información y una cita de evaluación para Periodoncia o Implantes Dentales. Muchas gracias.',
    iconName: 'ShieldCheck',
    imageUrl: 'https://cdn.builder.io/api/v1/image/assets%2F2edb85a31d244d38b90dfab51518ad9a%2F5d0ba774eaa2443dac8bd6e9ca3a0da2?format=webp&width=800&height=1200',
  },
  {
    id: 'cirugia-oral-maxilofacial',
    number: '04',
    title: 'Cirugía Oral y Maxilofacial',
    subtitle: 'Resolución quirúrgica precisa, segura y protocolos indoloros',
    category: 'cirugia',
    categoryLabel: 'Cirugía Especializada',
    description: 'Área encargada del diagnóstico y resolución quirúrgica de afecciones complejas en huesos, dientes y tejidos blandos de la cavidad bucal. Los procedimientos se planifican con imágenes tridimensionales para maximizar la seguridad, reducir el tiempo operatorio y garantizar un postoperatorio confortable.',
    procedures: [
      'Extracción simple y compleja de terceros molares (muelas del juicio retenidas o incluidas).',
      'Extracciones terapéuticas y remoción de restos radiculares.',
      'Cirugía preprotésica y frenectomías (labiales y linguales).',
      'Drenaje de infecciones orales y manejo de quistes o lesiones bucales.',
    ],
    benefits: [
      'Prevención de apiñamiento dental, quistes mandibulares e infecciones recurrentes.',
      'Protocolos con anestesia local avanzada y sedación consciente para una experiencia sin dolor ni ansiedad.',
      'Recuperación rápida mediante técnicas de incisión mínimamente invasivas.',
    ],
    ctaText: 'Agenda una valoración quirúrgica',
    whatsappMessage: 'Hola Estetic Dent, requiero agendar una valoración quirúrgica para Cirugía Oral / Extracción de muelas del juicio. ¿Cuáles son los horarios disponibles?',
    iconName: 'Activity',
    imageUrl: 'https://cdn.builder.io/api/v1/image/assets%2F2edb85a31d244d38b90dfab51518ad9a%2F02a50f1dea4d47e4a0ad74a6a9430380?format=webp&width=800&height=1200',
  },
  {
    id: 'tratamiento-ortodoncia',
    number: '05',
    title: 'Tratamiento de Ortodoncia',
    subtitle: 'Alineación dentaria, corrección funcional de mordida y estabilidad articular',
    category: 'ortodoncia',
    categoryLabel: 'Alineación & Oclusión',
    description: 'Diagnóstico, prevención y corrección de irregularidades en la posición de los dientes y las discrepancias de los maxilares. La ortodoncia no es solo un procedimiento cosmético, sino una solución biomecánica fundamental para asegurar una mordida equilibrada y fácil higiene.',
    procedures: [
      'Ortodoncia con brackets metálicos tradicionales y autoligables de baja fricción.',
      'Brackets estéticos (cerámica o zafiro) de alta discreción visual.',
      'Alineadores transparentes (ortodoncia invisible) removibles y personalizados.',
      'Ortopedia maxilar interceptiva para guiar el crecimiento en adolescentes.',
    ],
    benefits: [
      'Alineación simétrica y estética de la sonrisa.',
      'Corrección de mordidas abiertas, cruzadas o sobremordidas que generan desgaste dental prematuro.',
      'Facilita el cepillado e hilo dental, reduciendo drásticamente caries y gingivitis.',
    ],
    ctaText: 'Agenda tu diagnóstico ortodóntico',
    whatsappMessage: 'Hola Estetic Dent, deseo agendar un diagnóstico de Ortodoncia (brackets / alineadores invisibles). Agradezco su pronta respuesta.',
    iconName: 'Layers',
    imageUrl: 'https://cdn.builder.io/api/v1/image/assets%2F2edb85a31d244d38b90dfab51518ad9a%2F412654feebd9484c9085d90cdc6f60f1?format=webp&width=800&height=1200',
  },
  {
    id: 'tratamiento-endodoncia',
    number: '06',
    title: 'Tratamiento de Endodoncia',
    subtitle: 'Eliminación del dolor, desinfección interna y salvamento del diente natural',
    category: 'endodoncia',
    categoryLabel: 'Terapia Pulpar & Urgencias',
    description: 'Procedimiento conservador conocido comúnmente como "tratamiento de conducto". Consiste en retirar el tejido pulpar (nervio y vasos sanguíneos) inflamado o infectado dentro del diente a causa de caries profundas o traumatismos, para luego limpiar, desinfectar y sellar herméticamente el espacio.',
    procedures: [
      'Endodoncia unirradicular, birradicular y multirradicular (molares).',
      'Retratamientos endodónticos para resolver conductos previamente comprometidos.',
      'Terapia de urgencia para alivio inmediato de dolor agudo (pulpitis irreversible).',
      'Reconstrucción post-endodóntica con postes de fibra de vidrio.',
    ],
    benefits: [
      'Eliminación total del dolor y erradicación de focos infecciosos que pueden extenderse al hueso.',
      'Permite conservar la pieza dental propia en boca, evitando extracciones y tratamientos protésicos más costosos.',
      'Procedimiento ágil, estandarizado y 100% indoloro gracias a la anestesia moderna y localizadores apicales digitales.',
    ],
    ctaText: 'Agenda una consulta de endodoncia',
    whatsappMessage: 'Hola Estetic Dent, necesito agendar una consulta de Endodoncia / tratamiento de conductos. Deseo confirmar una cita disponible.',
    iconName: 'Zap',
    imageUrl: 'https://cdn.builder.io/api/v1/image/assets%2F2edb85a31d244d38b90dfab51518ad9a%2F5c6dd8d403734d5893763e76954de6e5?format=webp&width=800&height=1200',
  },
  {
    id: 'tratamiento-odontopediatria',
    number: '07',
    title: 'Tratamiento de Odontopediatría',
    subtitle: 'Odontología preventiva, formativa y adaptada al universo infantil',
    category: 'pediatria',
    categoryLabel: 'Atención Dental Infantil',
    description: 'Especialidad enfocada exclusivamente en la salud bucal desde los primeros meses de vida hasta la adolescencia. Nuestro enfoque combina rigor clínico con técnicas de manejo conductual positivo para que los niños construyan una relación de confianza y sin temor hacia las visitas dentales.',
    procedures: [
      'Profilaxis infantil y aplicación tópica de flúor barniz.',
      'Colocación de sellantes de fosas y fisuras para blindar las muelas contra caries.',
      'Pulpotomías y restauraciones estéticas en dientes temporales ("de leche").',
      'Mantenedores de espacio para prevenir apiñamientos tras pérdidas dentales prematuras.',
      'Guía y corrección de hábitos orales (succión digital, deglución atípica).',
    ],
    benefits: [
      'Garantiza el desarrollo correcto del habla, masticación y erupción de los dientes permanentes.',
      'Detección precoz de problemas esqueléticos y de mordida.',
      'Experiencia amigable y lúdica que erradica el miedo dental desde la infancia.',
    ],
    ctaText: 'Agenda la cita de tu pequeño',
    whatsappMessage: 'Hola Estetic Dent, deseo programar una cita de Odontopediatría para mi hijo/hija. Por favor indíquenme los horarios de atención.',
    iconName: 'HeartHandshake',
    imageUrl: 'https://cdn.builder.io/api/v1/image/assets%2F2edb85a31d244d38b90dfab51518ad9a%2Fb7147569c4904ba8935b6f1100d858fe?format=webp&width=800&height=1200',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    author: 'Jorge Truyenque Espinoza',
    role: 'Paciente en Arequipa',
    location: 'Bustamante y Rivero',
    verified: true,
    treatment: 'Recomendación destacada',
    isFeatured: true,
    content: 'Desde el primer momento la doctora te hace sentir en confianza, su trabajo es muy bueno y tiene mucha paciencia, muy profesional todo el tiempo.',
  },
  {
    id: 't-2',
    author: 'Lucía Mendoza V.',
    role: 'Paciente de Ortodoncia',
    location: 'Yanahuara, Arequipa',
    verified: true,
    treatment: 'Ortodoncia Estética',
    content: 'Tenía mucho recelo de colocarme brackets de adulta, pero la explicación clínica fue impecable. El consultorio es sumamente pulcro y la atención es puntual y dedicada.',
  },
  {
    id: 't-3',
    author: 'Carlos Valdivia R.',
    role: 'Paciente de Rehabilitación',
    location: 'Cayma, Arequipa',
    verified: true,
    treatment: 'Coronas Cerámicas & Implante',
    content: 'Llegué con dolor masticatorio y desgaste severo. Me devolvieron la comodidad al comer y la estética sin sentir dolor en ninguna sesión. Un equipo de primer nivel.',
  },
  {
    id: 't-4',
    author: 'Mariela Paredes C.',
    role: 'Mamá de paciente',
    location: 'JL Bustamante y Rivero',
    verified: true,
    treatment: 'Odontopediatría',
    content: 'Mi hijo de 6 años le tenía pavor al dentista. En Estetic Dent supieron guiarlo con una paciencia admirable. Ahora entra feliz a sus chequeos preventivos.',
  },
  {
    id: 't-5',
    author: 'Claudia Cárdenas S.',
    role: 'Paciente de Armonización Facial',
    location: 'Arequipa Centro',
    verified: true,
    treatment: 'Armonización Facial & Sonrisa',
    content: 'Buscaba un resultado sumamente natural para perfilado y suavizado de líneas. El criterio estético y la delicadeza con la que trabajan superó por completo mis expectativas.',
  },
];

export const CLINICAL_PILLARS = [
  {
    title: 'Diagnóstico Digital y Precisión',
    description: 'Planificación minuciosa mediante imágenes tridimensionales y protocolos biomecánicos personalizados.',
    icon: 'Scan',
  },
  {
    title: 'Protocolos 100% Indoloros',
    description: 'Anestesia local avanzada y técnicas de mínima invasión diseñadas para erradicar cualquier temor o molestia.',
    icon: 'HeartPulse',
  },
  {
    title: 'Materiales Biocompatibles',
    description: 'Cerámicas puras libres de metal, titanio médico de alta pureza y polímeros estéticos de máxima durabilidad.',
    icon: 'Shield',
  },
  {
    title: 'Trato Humano y Cercano',
    description: 'Atención calmada, sin prisas, con tiempo dedicado a resolver cada una de tus dudas clínicas.',
    icon: 'UserCheck',
  },
];

export const FAQS = [
  {
    question: '¿Cómo puedo agendar una primera cita de evaluación?',
    answer: 'Puedes pulsar cualquiera de los botones de contacto de la página para comunicarte directamente a nuestro WhatsApp oficial (+51 952424180). Te responderemos a la brevedad para coordinar el día y horario que mejor se acomode a tu agenda.',
  },
  {
    question: '¿Los tratamientos dentales son dolorosos?',
    answer: 'En Estetic Dent aplicamos protocolos modernos de anestesia local indolora y técnicas mínimamente invasivas. Nos aseguramos de que te encuentres cómodo, relajado y libre de molestias en todo momento.',
  },
  {
    question: '¿Qué facilidades o métodos de pago aceptan?',
    answer: 'Aceptamos transferencias bancarias directas, Yape, Plin, tarjetas de débito/crédito y opciones de financiamiento por etapas según la duración y naturaleza de tu plan de tratamiento.',
  },
  {
    question: '¿Dónde está ubicada exactamente la clínica?',
    answer: 'Nos encontramos en Urb. La Melgariana E-36 Av. Hartley, distrito de José Luis Bustamante y Rivero, Arequipa. Contamos con fácil acceso y zona segura.',
  },
  {
    question: '¿Atienden urgencias o emergencias dentales?',
    answer: 'Sí. Si presentas dolor agudo, fractura dental o inflamación, comunícate inmediatamente a nuestro WhatsApp para coordinar tu atención prioritaria en los turnos de la clínica.',
  },
];
