// Datos institucionales de la clínica. Única fuente para todo el sitio: componentes y páginas
// sólo leen de aquí. Cada dato lleva su fuente; lo que no está confirmado se marca y NO se
// publica (ver `verificado`). No se inventa información: si falta, la sección lo omite.
//
// Fuentes consultadas (diciembre de 2026):
//  [S] Sitio de la clínica: https://dermathelia.myshopify.com (inicio, /pages/nosotros, /pages/contacto)
//  [L] Linktree oficial: https://linktr.ee/dermathelia
//  [D] Perfil Doctoralia (información confirmada por la doctora): https://www.doctoralia.com.mx/perfil/fanny-kramsky-soto-2
//  [B] Banner oficial publicado en [S] (BANNER_DERMATHELIA_2)
//  [U] Información proporcionada por el cliente para este proyecto

export const clinica = {
  marca: 'Dermathelia',
  // [U] Eslogan indicado por el cliente.
  eslogan: 'Verte bien es sentirte bien',
  // [B] «Clínica y Farmacia Dermatológica» · [D] «clínica y farmacia DERMATHELIA SA DE CV»
  nombre: 'Clínica y Farmacia Dermatológica',
  nombreCompleto: 'Dermathelia · Clínica y Farmacia Dermatológica Dra. Fanny Kramsky Soto',
  razonSocial: 'Dermathelia S.A. de C.V.', // [D]
  // [S] [B] «Dermatología médica, cosmética y láser»
  especialidades: 'Dermatología médica, cosmética y láser',
  // [B] «Enfermedades de piel, cabello y uñas»
  enfoque: 'Enfermedades de piel, cabello y uñas',
  // [S] «¡Más de 30 años brindando servicio en Chiapas!»
  trayectoria: 'Más de 30 años de atención dermatológica en Chiapas',
  // [D] Pacientes: adultos y niños de cualquier edad.
  pacientes: 'Adultos y niños de cualquier edad',

  direccion: {
    // [S] /pages/contacto
    calle: 'Boulevard San Cristóbal 139',
    colonia: 'Col. Moctezuma',
    cp: '29030',
    ciudad: 'Tuxtla Gutiérrez',
    estado: 'Chiapas',
    // [D] coordenadas del mapa del consultorio
    lat: 16.7557983,
    lng: -93.1285934,
    // [L] enlace oficial «Dirección en Google Maps»
    mapa: 'https://goo.gl/maps/w9ucqv5eUpcKWAWh6',
  },

  contacto: {
    // [S] /pages/contacto «Teléfono directo» · [B]
    telefonos: ['961 600 0540', '961 688 2417'],
    // [S] /pages/contacto «WhatsApp» · [B]
    whatsapp: '961 279 8292',
    // [S] /pages/contacto
    correo: 'dermatheliachiapas@gmail.com',
  },

  redes: {
    facebook: 'https://www.facebook.com/Dermathelia', // [L]
    instagram: 'https://www.instagram.com/dermatheliaclinica/', // [L]
    resenaGoogle: 'https://g.page/r/CaLKBuQR9KN6EB0/review',
    // Publicado por la clínica en sus redes como «Agenda tu cita aquí» (página de enlaces).
    agenda: 'https://biolinky.co/dermathelia', // [L]
  },

  // Los horarios publicados no coinciden entre páginas del sitio [S]:
  //   inicio:   L–V 10:00–21:00 · Sáb 11:00–21:00 · Dom 11:00–17:00
  //   contacto: L–V 10:00–20:00 · Sáb 10:00–14:00
  // Hasta que la clínica los confirme no se publican; el sitio invita a consultar por WhatsApp.
  horario: {
    verificado: false,
    dias: [
      { dias: 'Lunes a viernes', horas: '10:00 – 20:00' },
      { dias: 'Sábado', horas: '10:00 – 14:00' },
    ],
  },
} as const

export const doctora = {
  nombre: 'Dra. Fanny Kramsky Soto',
  nombreCorto: 'Dra. Fanny Kramsky',
  cargo: 'Directora médica · Dermatóloga', // [D] «directora de la clínica y farmacia DERMATHELIA»
  especialidad: 'Especialista en dermatología médica, cosmética y láser', // [S]

  // Credenciales: [U] y [L] coinciden en COFEPRIS y cédulas.
  credenciales: [
    { etiqueta: 'Cédula profesional', valor: '1385005', detalle: 'Universidad Autónoma de Nuevo León' },
    { etiqueta: 'Cédula de especialidad', valor: '3271675', detalle: 'Dermatología' },
    { etiqueta: 'COFEPRIS', valor: '213301202A0101', detalle: 'Número publicado por la clínica' },
  ],

  // [U] indica «Consejo Nacional de Dermatología»; el sitio [S], el banner [B] y Doctoralia [D]
  // dicen «Consejo Mexicano de Dermatología», No. 451. Se usa el nombre que publica la clínica.
  certificacion: {
    consejo: 'Consejo Mexicano de Dermatología',
    numero: '451',
  },

  // [D] «Sobre mí» (texto confirmado por la doctora en su perfil) y [B].
  formacion: [
    { titulo: 'Formación médica', institucion: 'Universidad Autónoma de Nuevo León' },
    { titulo: 'Posgrado en Dermatología, Micología y Leprología', institucion: 'Centro Dermatológico «Dr. Ladislao de la Pascua»' },
    { titulo: 'Maestría en Docencia e Investigación', institucion: 'Universidad Autónoma de Chiapas' },
    { titulo: 'Diplomados y cursos en dermatología cosmética y láser', institucion: 'Formación continua' },
  ],

  // [SM] Sitio de la clínica, /pages/lo-que-hacemos: «fue médico adscrito en el servicio de
  // Dermatología de la Secretaría de Salud, en el Hospital General Regional Doctor Pascasio
  // Gamboa y en el Centro Médico Gómez Maza. Fue docente de la materia de Dermatología en la
  // facultad de la UNACH y IECH; está recertificándose constantemente ante el Consejo Mexicano».
  trayectoria: [
    { titulo: 'Médica adscrita al servicio de Dermatología', lugar: 'Hospital General Regional «Dr. Pascasio Gamboa», Secretaría de Salud' },
    { titulo: 'Médica adscrita al servicio de Dermatología', lugar: 'Centro Médico «Gómez Maza»' },
    { titulo: 'Docente de Dermatología', lugar: 'Universidad Autónoma de Chiapas (UNACH) e IECH' },
    { titulo: 'Fundadora y directora médica', lugar: 'Dermathelia, Clínica y Farmacia Dermatológica' },
  ],
  // [S] [SM] 30 años de experiencia; recertificación constante ante el Consejo Mexicano [SM] [D].
  experiencia: '30 años de experiencia en dermatología',

  // Foto real: retrato publicado por la clínica [S]; la identidad se cotejó con el banner
  // oficial [B] (nombre y retrato) y con el bordado de la bata.
  foto: 'doctora',
  fotoCompleta: 'doctora-completa',
} as const

const soloDigitos = (t: string) => t.replace(/\D/g, '')

/** Enlace de WhatsApp con mensaje inicial (sin sistema de citas: la clínica responde). */
export function enlaceWhatsapp(mensaje = 'Hola, me gustaría solicitar información para agendar una consulta en Dermathelia.') {
  return `https://wa.me/52${soloDigitos(clinica.contacto.whatsapp)}?text=${encodeURIComponent(mensaje)}`
}

export const enlaceTelefono = (t: string) => `tel:+52${soloDigitos(t)}`

export const direccionEnLinea = `${clinica.direccion.calle}, ${clinica.direccion.colonia}, C.P. ${clinica.direccion.cp}, ${clinica.direccion.ciudad}, ${clinica.direccion.estado}`
