// Servicios dermatológicos. Sólo se listan procedimientos que la clínica publica:
//  [C]  «Conoce nuestros servicios» (2026), material entregado por la clínica
//       (promos_diciembre/Captura de pantalla 2026-12-09 *.png). FUENTE PRINCIPAL.
//  [P]  Promociones de diciembre 2026 entregadas por la clínica (promos_diciembre/*.jpg)
//  [D]  Doctoralia, «Enfermedades tratadas» y «Servicios» (perfil confirmado por la doctora)
//  [SM] Sitio de la clínica, /pages/lo-que-hacemos (padecimientos)
//  [SF] [SC] [SK] /pages/tratamientos-faciales, -corporales, -capilares (2020)
// Lo que aparecía en las páginas de 2020 pero ya no en [C] (Alma Q, hilos de sustentación,
// carboxiterapia capilar) se retiró. Las descripciones son informativas: no prometen
// resultados ni tiempos. Cada servicio enlaza con su explicación en data/procedimientos.ts.

export interface Servicio {
  nombre: string
  descripcion: string
  /** Equipo o tecnología con que la clínica dice realizarlo. */
  tecnologia?: string
  /** Slug de la explicación en /procedimientos. */
  proc?: string
}

export interface Destacado {
  titulo: string
  texto: string
  foto: string
  alt: string
  proc?: string
}

export interface CategoriaServicio {
  slug: string
  numero: string
  titulo: string
  corto: string
  lema: string
  intro: string
  foto: string
  fotoAlt: string
  destacados: Destacado[]
  grupos: { titulo: string, servicios: Servicio[] }[]
  /** Portada panorámica (fotografía de stock ilustrativa, ver creditos.ts). */
  panorama: { foto: string, alt: string, posicion: string }
  /** Titular de venta: texto normal + remate manuscrito. */
  promesa: { texto: string, firma: string }
  /** Motivos para elegir el área; sólo afirmaciones verificables. */
  beneficios: { icono: string, titulo: string, texto: string }[]
  /** Fotografía secundaria para la banda de llamada a la acción. */
  fotoCierre: { foto: string, alt: string }
}

export const categorias: CategoriaServicio[] = [
  {
    slug: 'dermatologia-medica',
    numero: '01',
    titulo: 'Dermatología médica',
    corto: 'Médica',
    lema: 'Diagnóstico y tratamiento de enfermedades de la piel, el cabello y las uñas.',
    intro: 'Dermatología médica integral para niños y adultos: una valoración completa para identificar con precisión cada padecimiento y definir el tratamiento adecuado.',
    foto: 'rostro-cerca',
    fotoAlt: 'Retrato cercano de una mujer con piel natural',
    panorama: { foto: 'dermatoscopio-rostro', alt: 'Dermatóloga revisando la piel del rostro de una paciente con una lupa', posicion: '50% 35%' },
    promesa: { texto: 'Tu piel, en manos', firma: 'de una especialista' },
    beneficios: [
      { icono: 'i-lucide-stethoscope', titulo: 'Valoración completa', texto: 'Piel, cabello y uñas, con un diagnóstico claro antes de cualquier tratamiento.' },
      { icono: 'i-lucide-scan-face', titulo: 'Diagnóstico digital', texto: 'Mapeo de lunares con FotoFinder y análisis facial con Skin Vision.' },
      { icono: 'i-lucide-heart-handshake', titulo: 'Para toda la familia', texto: 'Atención dermatológica para niños y adultos.' },
    ],
    fotoCierre: { foto: 'consulta-cosmetica', alt: 'Especialista revisando el rostro de una paciente durante una consulta' },
    destacados: [
      { titulo: 'Mapeo de lunares con FotoFinder', texto: 'Registro digital de la piel y de cada lunar para comparar su evolución en revisiones periódicas.', foto: 'analisis-lunar', alt: 'Dermatóloga revisando la imagen digital de un lunar en una tableta', proc: 'fotofinder' },
      { titulo: 'Análisis facial digital', texto: 'Skin Vision documenta el estado de la piel del rostro para orientar el tratamiento.', foto: 'analisis-digital', alt: 'Especialista analizando la piel de una paciente con una tableta', proc: 'skin-vision' },
      { titulo: 'Oncología cutánea', texto: 'Diagnóstico y extirpación de tumores de la piel, con estudio de la muestra cuando procede.', foto: 'cirugia', alt: 'Médico con lupa frontal realizando un procedimiento dermatológico', proc: 'cirugia-dermatologica' },
    ],
    grupos: [
      {
        titulo: 'Consulta y diagnóstico',
        servicios: [
          { nombre: 'Consulta dermatológica', descripcion: 'Valoración de piel, cabello y uñas para niños y adultos, con visitas de seguimiento.' }, // [C] [D]
          { nombre: 'Dermatología pediátrica', descripcion: 'Atención de los padecimientos de la piel en bebés, niños y adolescentes.' }, // [C]
          { nombre: 'Mapeo de lunares', descripcion: 'Registro digital de la piel y de cada lunar para la detección temprana de cáncer de piel.', tecnologia: 'FotoFinder', proc: 'fotofinder' }, // [C] [SC]
          { nombre: 'Análisis facial digital', descripcion: 'Imagen del rostro para conocer el tipo y el estado de la piel y orientar la rutina.', tecnologia: 'Skin Vision', proc: 'skin-vision' }, // [C] [SF]
          { nombre: 'Micología', descripcion: 'Estudios micológicos para confirmar infecciones por hongos en piel, pelo y uñas.', proc: 'micologia' }, // [C]
        ],
      },
      {
        titulo: 'Padecimientos que atendemos',
        servicios: [
          { nombre: 'Acné y cicatrices de acné', descripcion: 'Prevención y tratamiento del acné y de las marcas que puede dejar.' }, // [C] [SM]
          { nombre: 'Rosácea', descripcion: 'Control del enrojecimiento y la inflamación del rostro.' }, // [C]
          { nombre: 'Manchas y melasma', descripcion: 'Diagnóstico y manejo de las alteraciones de la pigmentación.' }, // [C] [SM]
          { nombre: 'Vitíligo', descripcion: 'Valoración y tratamiento de la pérdida de pigmento en la piel.' }, // [C] [SM]
          { nombre: 'Psoriasis y dermatitis', descripcion: 'Manejo de la psoriasis y de las dermatitis atópica y seborreica.' }, // [SM] [D]
          { nombre: 'Enfermedades de las uñas', descripcion: 'Onicomicosis y otros padecimientos de las uñas, incluida la uña encarnada.' }, // [C] [D]
          { nombre: 'Enfermedades del pelo', descripcion: 'Caída del cabello, calvicie y caspa: estudio de la causa y tratamiento.' }, // [C]
          { nombre: 'Cicatrices queloides', descripcion: 'Tratamiento de cicatrices engrosadas.' }, // [C]
          { nombre: 'Verrugas, lunares y lesiones benignas', descripcion: 'Valoración y retiro mediante crioterapia, electrocirugía o cirugía, según cada caso.' }, // [SM] [D]
        ],
      },
      {
        titulo: 'Procedimientos médicos',
        servicios: [
          { nombre: 'Oncología cutánea', descripcion: 'Diagnóstico y extirpación de tumores de la piel; biopsia y estudio de la muestra cuando procede.', proc: 'cirugia-dermatologica' }, // [C] [D]
          { nombre: 'Crioterapia', descripcion: 'Nitrógeno líquido para verrugas, algunas manchas y lesiones precancerosas.', proc: 'crioterapia' }, // [C]
          { nombre: 'Electrocirugía', descripcion: 'Corriente eléctrica de alta frecuencia para retirar acrocordones, puntos rubí y otras lesiones superficiales.', proc: 'electrocirugia' }, // [C]
        ],
      },
    ],
  },
  {
    slug: 'dermatologia-cosmetica',
    numero: '02',
    titulo: 'Dermatología cosmética',
    corto: 'Cosmética',
    lema: 'Cuidado estético de la piel con criterio médico.',
    intro: 'Faciales, peelings, inyectables y bioestimulación indicados y realizados en un entorno médico, con un plan adaptado a cada paciente.',
    foto: 'rostro-perfil',
    fotoAlt: 'Perfil de una mujer con piel luminosa y luz suave',
    panorama: { foto: 'mascarilla-blanca', alt: 'Mujer relajada con una mascarilla facial blanca durante un tratamiento', posicion: '50% 45%' },
    promesa: { texto: 'Belleza que se nota,', firma: 'cuidado que se siente' },
    beneficios: [
      { icono: 'i-lucide-sparkles', titulo: 'Plan a tu medida', texto: 'Cada tratamiento se elige después de valorar tu piel y lo que buscas.' },
      { icono: 'i-lucide-syringe', titulo: 'Inyectables con criterio médico', texto: 'Toxina, rellenos y bioestimuladores aplicados en una clínica dermatológica.' },
      { icono: 'i-lucide-flower-2', titulo: 'Faciales profesionales', texto: 'HidraSkin, OxyGeneo, Hollywood Peel y faciales SkinCeuticals.' },
    ],
    fotoCierre: { foto: 'facial-cabina', alt: 'Tratamiento facial en una cabina con la paciente relajada' },
    destacados: [
      { titulo: 'Toxina botulínica', texto: 'Aplicación médica en los músculos que marcan las líneas de expresión.', foto: 'toxina', alt: 'Aplicación de una inyección facial con guantes en una clínica', proc: 'toxina-botulinica' },
      { titulo: 'Peelings químicos', texto: 'Renovación controlada de las capas superficiales de la piel; el tipo de peeling se elige en consulta.', foto: 'peeling', alt: 'Especialista aplicando un producto con brocha sobre el rostro de una paciente', proc: 'peeling-quimico' },
      { titulo: 'Barra de faciales', texto: 'Hidrodermoabrasión, OxyGeneo, Hollywood Peel y faciales SkinCeuticals.', foto: 'facial-equipo', alt: 'Tratamiento facial con equipo especializado', proc: 'hidraskin' },
    ],
    grupos: [
      {
        titulo: 'Faciales',
        servicios: [
          { nombre: 'Limpieza facial', descripcion: 'Limpieza profunda, extracción de impurezas e hidratación según el tipo de piel.', proc: 'limpieza-facial' }, // [C]
          { nombre: 'Microdermoabrasión', descripcion: 'Pulido de la superficie de la piel que retira células muertas y obstrucciones.', proc: 'microdermoabrasion' }, // [C]
          { nombre: 'HidraSkin', descripcion: 'Hidrodermoabrasión: exfoliación, extracción e hidratación con un sistema de agua.', proc: 'hidraskin' }, // [C] [P]
          { nombre: 'Facial OxyGeneo', descripcion: 'Exfoliación, infusión de activos y oxigenación de la piel en una sola sesión.', tecnologia: 'OxyGeneo', proc: 'oxygeneo' }, // [C] [P]
          { nombre: 'Faciales SkinCeuticals', descripcion: 'Protocolos de cabina con productos SkinCeuticals.' }, // [C]
          { nombre: 'Hollywood Peel', descripcion: 'Loción de carbón activada con láser para textura, poros y luminosidad.', proc: 'hollywood-peel' }, // [C] [P]
          { nombre: 'Peelings químicos', descripcion: 'Ácidos seleccionados según el tipo de piel, la edad y la historia clínica.', proc: 'peeling-quimico' }, // [C]
        ],
      },
      {
        titulo: 'Inyectables',
        servicios: [
          { nombre: 'Toxina botulínica', descripcion: 'Aplicación en los músculos que causan las líneas de expresión.', proc: 'toxina-botulinica' }, // [C] [P]
          { nombre: 'Rellenos faciales', descripcion: 'Ácido hialurónico, Radiesse, Ellansé o Sculptra, según la zona y el objetivo.', proc: 'rellenos' }, // [C]
          { nombre: 'Bioestimuladores', descripcion: 'Sustancias que estimulan la producción de colágeno propio de forma gradual.', proc: 'bioestimuladores' }, // [C]
          { nombre: 'Revitalizadores', descripcion: 'Microinyecciones de hidratación y nutrientes para la calidad de la piel.', proc: 'revitalizadores' }, // [C]
          { nombre: 'Enzimas recombinantes', descripcion: 'Enzimas aplicadas por indicación médica, por ejemplo en grasa localizada o fibrosis.', proc: 'enzimas' }, // [C] [SC]
        ],
      },
      {
        titulo: 'Regeneración',
        servicios: [
          { nombre: 'Micropunción', descripcion: 'Microagujas que estimulan colágeno y la absorción de activos; también para cicatrices de acné y estrías.', tecnologia: 'Nanopore · Dermapen', proc: 'micropuncion' }, // [C] [P]
          { nombre: 'MesojetGun', descripcion: 'Aplicación de activos en la piel sin agujas, mediante presión.', tecnologia: 'Toskani', proc: 'mesojet' }, // [C] [P]
          { nombre: 'Electroporación', descripcion: 'Pulsos eléctricos que facilitan la penetración de activos sin agujas.', tecnologia: 'Toskani', proc: 'electroporacion' }, // [P]
          { nombre: 'Factores de crecimiento', descripcion: 'Aplicación de factores que favorecen la regeneración de la piel y el cuero cabelludo.', proc: 'factores-crecimiento' }, // [C] [P] [SK]
          { nombre: 'FCells', descripcion: 'Aplicación de fibroblastos para la calidad y la firmeza de la piel.', proc: 'fcells' }, // [C]
        ],
      },
    ],
  },
  {
    slug: 'dermatologia-laser',
    numero: '03',
    titulo: 'Láser y aparatología',
    corto: 'Láser',
    lema: 'Tecnología de luz, calor y ultrasonido aplicada por especialistas.',
    intro: 'Láser, luz pulsada, radiofrecuencia y ultrasonido focalizado para rostro y cuerpo. Cada sesión se indica tras una valoración dermatológica y se adapta al tipo de piel.',
    foto: 'arco-luz',
    fotoAlt: 'Luz natural que entra por un arco y se proyecta sobre un muro de piedra',
    panorama: { foto: 'luz-roja', alt: 'Tratamiento facial con un equipo de luz sobre el rostro de una mujer', posicion: '50% 40%' },
    promesa: { texto: 'Tecnología que', firma: 'enciende tu piel' },
    beneficios: [
      { icono: 'i-lucide-zap', titulo: 'Equipos especializados', texto: 'Láser CO2, Soprano Ice Platinum, Ultraformer III y Accent Prime.' },
      { icono: 'i-lucide-shield-check', titulo: 'Aplicados por especialistas', texto: 'Cada equipo lo opera personal capacitado, con la protección adecuada.' },
      { icono: 'i-lucide-sun', titulo: 'Rostro y cuerpo', texto: 'Depilación, rejuvenecimiento, firmeza y contorno con un solo equipo de trabajo.' },
    ],
    fotoCierre: { foto: 'laser-cabina', alt: 'Sesión con equipo láser en una cabina clara, con gafas de protección' },
    destacados: [
      { titulo: 'Depilación láser', texto: 'Láser de diodo con enfriamiento por contacto o luz pulsada, para rostro y cuerpo.', foto: 'depilacion-laser', alt: 'Sesión de depilación láser en clínica con gafas de protección', proc: 'depilacion-laser' },
      { titulo: 'Radiofrecuencia y ultrasonido', texto: 'Calor controlado en las capas profundas para firmeza, contorno y celulitis.', foto: 'aparatologia', alt: 'Equipo de aparatología estética en una cabina clara', proc: 'radiofrecuencia' },
    ],
    grupos: [
      {
        titulo: 'Láser y luz',
        servicios: [
          { nombre: 'Láser CO2 fraccionado', descripcion: 'Láser ablativo para la textura de la piel y las cicatrices de acné.', proc: 'laser-co2' }, // [P] [SF]
          { nombre: 'Luz pulsada intensa', descripcion: 'Luz de amplio espectro para manchas, enrojecimiento y depilación.', tecnologia: 'M22', proc: 'ipl' }, // [C] [SF]
          { nombre: 'Depilación láser', descripcion: 'Láser de diodo con enfriamiento continuo por contacto, para rostro y cuerpo.', tecnologia: 'Soprano Ice Platinum', proc: 'depilacion-laser' }, // [C] [SF]
        ],
      },
      {
        titulo: 'Radiofrecuencia y ultrasonido',
        servicios: [
          { nombre: 'Radiofrecuencia', descripcion: 'Calor gradual en dermis y tejido subcutáneo: firmeza, contorno facial y corporal, celulitis.', tecnologia: 'Accent Prime · Accentuate', proc: 'radiofrecuencia' }, // [C] [P] [SC]
          { nombre: 'HIFU · ultrasonido micro y macro focalizado', descripcion: 'Energía de ultrasonido concentrada en puntos precisos bajo la piel, para la flacidez de rostro y cuerpo.', tecnologia: 'Ultraformer III', proc: 'hifu' }, // [C]
        ],
      },
    ],
  },
  {
    slug: 'farmacia-dermatologica',
    numero: '04',
    titulo: 'Farmacia dermatológica',
    corto: 'Farmacia',
    lema: 'El tratamiento continúa en casa.',
    intro: 'Dermathelia es clínica y farmacia: el paciente puede surtir en el mismo lugar medicamentos y dermocosméticos de marcas especializadas, con la orientación del equipo que lo atiende.',
    foto: 'gotero-manos',
    fotoAlt: 'Manos sosteniendo un frasco gotero sobre fondo arena',
    panorama: { foto: 'gotero-ambar', alt: 'Mujer sosteniendo un frasco ámbar con gotero de un producto para la piel', posicion: '50% 45%' },
    promesa: { texto: 'Tu rutina,', firma: 'elegida para tu piel' },
    beneficios: [
      { icono: 'i-lucide-badge-check', titulo: 'Marcas dermatológicas', texto: 'SkinCeuticals, La Roche-Posay, Mesoestetic, Sensilis y más.' },
      { icono: 'i-lucide-message-circle-heart', titulo: 'Te orientamos', texto: 'El equipo te ayuda a elegir y a usar cada producto.' },
      { icono: 'i-lucide-shopping-bag', titulo: 'Todo en un lugar', texto: 'Surte tu tratamiento al salir de consulta.' },
    ],
    fotoCierre: { foto: 'frascos-gua-sha', alt: 'Frascos de vidrio ámbar junto a una piedra gua sha y una barra de jabón' },
    destacados: [],
    grupos: [
      {
        titulo: 'En la farmacia',
        servicios: [
          { nombre: 'Productos para tu tratamiento', descripcion: 'Surte en la clínica lo indicado en tu consulta. Pregunta por disponibilidad antes de tu visita.' },
          { nombre: 'Orientación en el cuidado diario', descripcion: 'Indicaciones de uso y rutina de cuidado acordes con lo prescrito por la dermatóloga.' },
        ],
      },
    ],
  },
]

export const categoriaPorSlug = (slug: string) => categorias.find(c => c.slug === slug)
