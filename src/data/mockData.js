export const BRANCHES = [
  { id: 'santiago', name: 'Sucursal Santiago Centro', address: 'Av. Libertador Bernardo O’Higgins 1420', phone: '+56 2 2345 6701' },
  { id: 'maipu', name: 'Sucursal Maipú', address: 'Av. Pajaritos 3195, Piso 2', phone: '+56 2 2345 6702' },
  { id: 'nunoa', name: 'Sucursal Ñuñoa', address: 'Av. Irarrázaval 2850', phone: '+56 2 2345 6703' },
];

export const SPECIALTIES = [
  { id: 'med-general', name: 'Medicina General', requiresDeposit: false, price: 25000, desc: 'Consultas preventivas, diagnóstico integral y control de patologías crónicas.' },
  { id: 'kinesiologia', name: 'Kinesiología', requiresDeposit: true, depositAmount: 10000, price: 32000, desc: 'Rehabilitación musculoesquelética, respiratoria y deportiva personalizada.' },
  { id: 'nutricion', name: 'Nutrición', requiresDeposit: false, price: 28000, desc: 'Planes alimentarios clínicos, control metabólico y educación nutricional.' },
  { id: 'psicologia', name: 'Psicología', requiresDeposit: true, depositAmount: 12000, price: 35000, desc: 'Atención psicoterapéutica individual para adultos, adolescentes y familias.' },
  { id: 'odontologia', name: 'Odontología', requiresDeposit: true, depositAmount: 15000, price: 40000, desc: 'Salud bucal preventiva, operatoria, limpieza y evaluaciones integrales.' },
  { id: 'examenes', name: 'Toma de Exámenes', requiresDeposit: false, price: 18000, desc: 'Laboratorio clínico y toma de muestras con entrega digital de resultados.' },
];

export const PROFESSIONALS = [
  { id: 1, name: 'Dra. Camila Valenzuela', specialty: 'med-general', branch: 'santiago', modality: 'Presencial', slots: ['09:00', '10:30', '15:00', '16:30'] },
  { id: 2, name: 'Dr. Rodrigo Muñoz', specialty: 'med-general', branch: 'maipu', modality: 'Presencial / Telemedicina', slots: ['08:30', '11:00', '14:30'] },
  { id: 3, name: 'Klgo. Sebastián Rojas', specialty: 'kinesiologia', branch: 'nunoa', modality: 'Presencial', slots: ['09:30', '11:30', '16:00', '17:30'] },
  { id: 4, name: 'Nut. Fernanda Soto', specialty: 'nutricion', branch: 'santiago', modality: 'Presencial / Telemedicina', slots: ['10:00', '12:00', '15:30'] },
  { id: 5, name: 'Ps. Valentina Contreras', specialty: 'psicologia', branch: 'nunoa', modality: 'Telemedicina', slots: ['09:00', '11:00', '17:00', '18:30'] },
  { id: 6, name: 'Dr. Matías Herrera', specialty: 'odontologia', branch: 'maipu', modality: 'Presencial', slots: ['09:00', '10:30', '12:00', '15:00'] },
  { id: 7, name: 'EU. Paula Silva', specialty: 'examenes', branch: 'santiago', modality: 'Presencial', slots: ['07:30', '08:00', '08:30', '09:00'] },
];

export const CAMPAIGNS = [
  {
    id: 1,
    category: 'Campaña Preventiva',
    title: 'Campaña de Vacunación Influenza 2026',
    summary: 'Protege tu salud y la de tu familia en nuestras tres sucursales. Atención preferente para grupos de riesgo.',
    date: 'Noviembre 2026',
    hasSubtitledVideo: true,
    downloadableGuide: 'Guia_Vacunacion_2026.pdf',
  },
  {
    id: 2,
    category: 'Chequeo Preventivo',
    title: 'Pack Chequeo Médico Preventivo Anual',
    summary: 'Incluye consulta de Medicina General + perfil bioquímico completo con cobertura Fonasa e Isapres.',
    date: 'Noviembre 2026',
    hasSubtitledVideo: false,
    downloadableGuide: 'Preparacion_Examenes.pdf',
  },
  {
    id: 3,
    category: 'Salud Mental',
    title: 'Taller Abierto: Manejo del Estrés Laboral',
    summary: 'Recursos prácticos elaborados por nuestro equipo de Psicología en sucursal Ñuñoa y modalidad online.',
    date: 'Octubre 2026',
    hasSubtitledVideo: true,
    downloadableGuide: 'Manual_Bienestar_Mental.pdf',
  },
];

export const INITIAL_BOOKINGS = [
  {
    code: 'CVI-8492',
    patientName: 'María José Pérez',
    patientRut: '18.456.789-2',
    patientEmail: 'mj.perez@correo.cl',
    insurance: 'Fonasa',
    specialtyId: 'kinesiologia',
    professionalId: 3,
    branchId: 'nunoa',
    date: '2026-11-28',
    time: '11:30',
    status: 'Confirmada',
    paidAmount: 10000,
  },
  {
    code: 'CVI-8495',
    patientName: 'Carlos Araya',
    patientRut: '15.234.111-K',
    patientEmail: 'caraya@correo.cl',
    insurance: 'Isapre',
    specialtyId: 'med-general',
    professionalId: 1,
    branchId: 'santiago',
    date: '2026-11-27',
    time: '09:00',
    status: 'Reservada',
    paidAmount: 0,
  },
];
