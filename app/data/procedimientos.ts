// Explicación de cada procedimiento: en qué se basa, cómo funciona, a qué capa de la piel
// llega y cómo suele ser una sesión. Sólo se incluyen procedimientos que la clínica ofrece
// (ver fuentes en data/servicios.ts). Los textos describen el principio general de cada
// técnica según la literatura dermatológica de divulgación (p. ej. American Academy of
// Dermatology, aad.org; DermNet, dermnetnz.org); no prometen resultados, número de sesiones
// ni tiempos de recuperación, que dependen de la valoración individual.
// Revisión médica pendiente: la doctora debe validar estos textos antes de publicar.

export type Capa = 'epidermis' | 'dermis' | 'hipodermis' | 'musculo'
export type Principio = 'luz' | 'calor' | 'frio' | 'mecanico' | 'quimico' | 'inyectable' | 'electrico' | 'ultrasonido' | 'digital' | 'biologico'
export type Preocupacion = 'acne' | 'manchas' | 'arrugas' | 'flacidez' | 'textura' | 'contorno' | 'vello' | 'lunares' | 'cabello' | 'luminosidad'

export interface Procedimiento {
  slug: string
  nombre: string
  /** Slug de la categoría en data/servicios.ts. */
  area: string
  tecnologia?: string
  principio: Principio
  capas: Capa[]
  /** En qué se basa, en una frase. */
  base: string
  /** Cómo funciona, en uno o dos párrafos. */
  como: string[]
  /** Cómo suele ser una sesión. */
  sesion: string[]
  indicaciones: string[]
  preocupaciones: Preocupacion[]
  foto?: string
}

export const principios: Record<Principio, { label: string, icono: string }> = {
  luz: { label: 'Luz y láser', icono: 'i-lucide-sun' },
  calor: { label: 'Radiofrecuencia', icono: 'i-lucide-flame' },
  ultrasonido: { label: 'Ultrasonido', icono: 'i-lucide-audio-waveform' },
  frio: { label: 'Frío', icono: 'i-lucide-snowflake' },
  electrico: { label: 'Energía eléctrica', icono: 'i-lucide-activity' },
  mecanico: { label: 'Mecánico', icono: 'i-lucide-hand' },
  quimico: { label: 'Químico', icono: 'i-lucide-flask-conical' },
  inyectable: { label: 'Inyectable', icono: 'i-lucide-syringe' },
  biologico: { label: 'Regenerativo', icono: 'i-lucide-dna' },
  digital: { label: 'Diagnóstico', icono: 'i-lucide-scan-search' },
}

export const capas: Record<Capa, { label: string, texto: string }> = {
  epidermis: { label: 'Epidermis', texto: 'La capa más externa: se renueva constantemente y contiene la melanina que da color a la piel.' },
  dermis: { label: 'Dermis', texto: 'Sostén de la piel: colágeno, elastina, vasos sanguíneos y folículos del pelo.' },
  hipodermis: { label: 'Tejido subcutáneo', texto: 'Capa de grasa que da volumen y contorno.' },
  musculo: { label: 'Músculo y SMAS', texto: 'Músculos de la expresión y la capa fibrosa que los envuelve.' },
}

export const preocupaciones: Record<Preocupacion, string> = {
  acne: 'Acné y cicatrices',
  manchas: 'Manchas y enrojecimiento',
  arrugas: 'Líneas de expresión',
  flacidez: 'Flacidez',
  textura: 'Textura y poros',
  luminosidad: 'Hidratación y luminosidad',
  contorno: 'Contorno y celulitis',
  vello: 'Vello',
  cabello: 'Caída del cabello',
  lunares: 'Lunares y lesiones',
}

export const procedimientos: Procedimiento[] = [
  // ——— Dermatología médica ———
  {
    slug: 'fotofinder', nombre: 'Mapeo de lunares', area: 'dermatologia-medica', tecnologia: 'FotoFinder', principio: 'digital', capas: ['epidermis', 'dermis'],
    base: 'Dermatoscopia digital: imágenes ampliadas de cada lunar que se guardan y se comparan con el tiempo.',
    como: [
      'Una cámara con aumento y luz polarizada permite ver estructuras del lunar que no se aprecian a simple vista: patrones de pigmento, vasos y bordes.',
      'El sistema fotografía la superficie del cuerpo y cada lesión, y guarda las imágenes en el expediente. En las revisiones siguientes se comparan para detectar cambios de tamaño, forma o color, que son la señal de alerta más importante.',
    ],
    sesion: ['Revisión clínica de toda la piel.', 'Fotografías corporales y dermatoscópicas de los lunares.', 'Análisis y comparación con estudios previos.', 'Plan de seguimiento o, si hace falta, retiro y estudio de una lesión.'],
    indicaciones: ['Muchos lunares o lunares atípicos', 'Antecedente personal o familiar de melanoma', 'Lunares que cambian', 'Exposición solar intensa'],
    preocupaciones: ['lunares'], foto: 'analisis-lunar',
  },
  {
    slug: 'skin-vision', nombre: 'Análisis facial digital', area: 'dermatologia-medica', tecnologia: 'Skin Vision', principio: 'digital', capas: ['epidermis'],
    base: 'Imágenes del rostro con distintos tipos de iluminación para evaluar la piel de forma objetiva.',
    como: [
      'El equipo fotografía el rostro con iluminaciones diferentes, que hacen visibles aspectos como manchas, poros, textura, enrojecimiento o grasa que no siempre se aprecian a simple vista.',
      'El resultado sirve como punto de partida para elegir la rutina y los tratamientos, y como referencia para comparar la evolución.',
    ],
    sesion: ['Rostro limpio, sin maquillaje.', 'Captura de imágenes en el equipo.', 'Revisión de los resultados con el paciente.', 'Recomendación de rutina y tratamientos.'],
    indicaciones: ['Antes de iniciar un plan de cuidado facial', 'Seguimiento de manchas o acné'],
    preocupaciones: ['manchas', 'textura', 'acne', 'luminosidad'], foto: 'analisis-digital',
  },
  {
    slug: 'micologia', nombre: 'Estudio micológico', area: 'dermatologia-medica', principio: 'digital', capas: ['epidermis'],
    base: 'Examen al microscopio y cultivo de una muestra para confirmar una infección por hongos.',
    como: [
      'Se toma una pequeña muestra raspando suavemente la piel, recortando la uña o tomando algunos pelos de la zona afectada.',
      'En el examen directo se buscan estructuras de hongos al microscopio; el cultivo permite identificar la especie. Confirmar el diagnóstico evita tratamientos innecesarios y orienta el medicamento adecuado.',
    ],
    sesion: ['Toma de muestra, sin dolor en la mayoría de los casos.', 'Examen directo y cultivo.', 'Entrega de resultados y tratamiento.'],
    indicaciones: ['Uñas engrosadas o con cambio de color', 'Manchas con descamación', 'Caída de pelo en placas con descamación'],
    preocupaciones: [],
  },
  {
    slug: 'cirugia-dermatologica', nombre: 'Cirugía dermatológica', area: 'dermatologia-medica', principio: 'mecanico', capas: ['epidermis', 'dermis', 'hipodermis'],
    base: 'Extirpación de una lesión con bisturí, bajo anestesia local, y estudio de la muestra.',
    como: [
      'Tras anestesiar la zona, se retira la lesión completa con un margen de piel sana y se cierra con puntos. Cuando procede, la muestra se envía a estudio histopatológico para confirmar el diagnóstico.',
      'Se usa para tumores benignos y malignos de la piel, lunares sospechosos y quistes.',
    ],
    sesion: ['Valoración y marcaje de la lesión.', 'Anestesia local.', 'Extirpación y cierre.', 'Cuidados de la herida y retiro de puntos.'],
    indicaciones: ['Tumores de la piel', 'Lunares sospechosos', 'Quistes y lesiones que molestan'],
    preocupaciones: ['lunares'], foto: 'cirugia',
  },
  {
    slug: 'crioterapia', nombre: 'Crioterapia', area: 'dermatologia-medica', tecnologia: 'Nitrógeno líquido', principio: 'frio', capas: ['epidermis', 'dermis'],
    base: 'Nitrógeno líquido, a unos −196 °C, congela y destruye las células de la lesión.',
    como: [
      'El frío extremo forma cristales de hielo dentro de las células afectadas y las destruye. La zona tratada puede enrojecer, formar una ampolla o una costra que se desprende sola mientras la piel se renueva.',
      'Es rápida y no requiere cortes; algunas lesiones necesitan más de una aplicación.',
    ],
    sesion: ['Valoración de la lesión.', 'Aplicación del nitrógeno con aerosol o hisopo, unos segundos.', 'Indicaciones de cuidado en casa.'],
    indicaciones: ['Verrugas', 'Queratosis seborreicas y actínicas', 'Algunas manchas'],
    preocupaciones: ['lunares', 'manchas'],
  },
  {
    slug: 'electrocirugia', nombre: 'Electrocirugía', area: 'dermatologia-medica', principio: 'electrico', capas: ['epidermis', 'dermis'],
    base: 'Corriente eléctrica de alta frecuencia que corta, coagula o seca el tejido con precisión.',
    como: [
      'La energía se concentra en la punta de un electrodo fino y produce calor justo en la lesión, lo que permite retirarla y coagular a la vez los vasos pequeños.',
      'Se usa para lesiones superficiales; según el tamaño se aplica anestesia local.',
    ],
    sesion: ['Limpieza y, si hace falta, anestesia local.', 'Aplicación del electrodo sobre cada lesión.', 'Cuidados de la zona durante la cicatrización.'],
    indicaciones: ['Acrocordones (verrugas de cuello)', 'Puntos rubí', 'Lesiones benignas superficiales'],
    preocupaciones: ['lunares'],
  },

  // ——— Faciales ———
  {
    slug: 'limpieza-facial', nombre: 'Limpieza facial', area: 'dermatologia-cosmetica', principio: 'mecanico', capas: ['epidermis'],
    base: 'Limpieza profunda, exfoliación y extracción de impurezas adaptadas al tipo de piel.',
    como: [
      'Retira el exceso de grasa, las células muertas y el contenido de los poros obstruidos (comedones). Se termina con productos calmantes, hidratantes y protección solar.',
    ],
    sesion: ['Desmaquillado y limpieza.', 'Exfoliación y vapor o emolientes.', 'Extracción de comedones.', 'Mascarilla, hidratación y protector solar.'],
    indicaciones: ['Puntos negros y poros obstruidos', 'Piel grasa', 'Mantenimiento entre tratamientos'],
    preocupaciones: ['acne', 'textura', 'luminosidad'], foto: 'mascarilla',
  },
  {
    slug: 'microdermoabrasion', nombre: 'Microdermoabrasión', area: 'dermatologia-cosmetica', principio: 'mecanico', capas: ['epidermis'],
    base: 'Exfoliación mecánica con una punta abrasiva y succión que pule la capa más superficial.',
    como: [
      'Una punta de diamante o un chorro de microcristales retira las células muertas de la capa córnea mientras una succión suave las aspira. La piel queda más lisa y recibe mejor los productos que se aplican después.',
    ],
    sesion: ['Limpieza.', 'Pasadas con la punta sobre el rostro.', 'Hidratación y protector solar.'],
    indicaciones: ['Piel opaca o áspera', 'Poros dilatados', 'Marcas superficiales'],
    preocupaciones: ['textura', 'luminosidad'],
  },
  {
    slug: 'hidraskin', nombre: 'HidraSkin', area: 'dermatologia-cosmetica', tecnologia: 'Hidrodermoabrasión', principio: 'mecanico', capas: ['epidermis'],
    base: 'Hidrodermoabrasión: exfoliación y extracción por succión con soluciones líquidas, seguidas de hidratación.',
    como: [
      'Una pieza de mano en espiral aplica soluciones limpiadoras y exfoliantes mientras aspira las células muertas y las impurezas de los poros. En la última fase infunde sueros hidratantes y antioxidantes.',
      'Es suave y no suele requerir tiempo de recuperación.',
    ],
    sesion: ['Limpieza y exfoliación con solución.', 'Extracción por succión.', 'Infusión de sueros.', 'Protector solar.'],
    indicaciones: ['Piel deshidratada u opaca', 'Poros obstruidos', 'Antes de un evento'],
    preocupaciones: ['luminosidad', 'textura', 'acne'], foto: 'facial-equipo',
  },
  {
    slug: 'oxygeneo', nombre: 'Facial OxyGeneo', area: 'dermatologia-cosmetica', tecnologia: 'OxyGeneo', principio: 'mecanico', capas: ['epidermis', 'dermis'],
    base: 'Exfoliación que genera microburbujas de CO2 en la piel y activa la oxigenación natural, combinada con ultrasonido.',
    como: [
      'Una cápsula exfoliante reacciona con un gel y produce dióxido de carbono sobre la piel. El organismo responde aumentando el flujo sanguíneo y el oxígeno en la zona.',
      'Después, el ultrasonido facilita la penetración de activos (hidratantes, iluminadores o calmantes) y, según el protocolo, se aplica un masaje con radiofrecuencia suave.',
    ],
    sesion: ['Limpieza.', 'Exfoliación con cápsula y gel.', 'Infusión de activos con ultrasonido.', 'Hidratación y protector solar.'],
    indicaciones: ['Piel apagada', 'Textura irregular', 'Mantenimiento de la luminosidad'],
    preocupaciones: ['luminosidad', 'textura', 'manchas'],
  },
  {
    slug: 'hollywood-peel', nombre: 'Hollywood Peel', area: 'dermatologia-cosmetica', tecnologia: 'Láser con carbón', principio: 'luz', capas: ['epidermis'],
    base: 'Una capa de carbón sobre la piel absorbe la energía del láser y, al vaporizarse, arrastra células muertas y grasa.',
    como: [
      'Se aplica una loción fina de carbón que penetra en los poros. El láser calienta y pulveriza las partículas de carbón, lo que produce una exfoliación muy superficial y limpia el poro.',
      'El calor leve también estimula la piel. No suele requerir tiempo de recuperación.',
    ],
    sesion: ['Limpieza.', 'Aplicación de la loción de carbón.', 'Pasadas de láser con gafas de protección.', 'Retiro de residuos e hidratación.'],
    indicaciones: ['Poros dilatados', 'Piel grasa', 'Falta de luminosidad'],
    preocupaciones: ['textura', 'luminosidad', 'acne'],
  },
  {
    slug: 'peeling-quimico', nombre: 'Peelings químicos', area: 'dermatologia-cosmetica', principio: 'quimico', capas: ['epidermis', 'dermis'],
    base: 'Ácidos aplicados de forma controlada que provocan una exfoliación y una renovación de la piel.',
    como: [
      'El ácido elegido (como el glicólico, el salicílico, el mandélico o el tricloroacético) separa las células superficiales; según su tipo y concentración actúa sólo en la epidermis o llega a la dermis superficial.',
      'La piel se descama en los días siguientes y se renueva. El tipo de peeling se elige según la piel, la edad y la historia clínica.',
    ],
    sesion: ['Limpieza y desengrasado.', 'Aplicación del ácido durante el tiempo indicado.', 'Neutralización o retiro.', 'Cuidados y protección solar estricta.'],
    indicaciones: ['Manchas y melasma', 'Acné', 'Textura y líneas finas'],
    preocupaciones: ['manchas', 'acne', 'textura'], foto: 'peeling',
  },

  // ——— Inyectables ———
  {
    slug: 'toxina-botulinica', nombre: 'Toxina botulínica', area: 'dermatologia-cosmetica', principio: 'inyectable', capas: ['musculo'],
    base: 'Relaja de forma temporal el músculo al bloquear la señal del nervio que lo contrae.',
    como: [
      'Las líneas de expresión de la frente, el entrecejo y alrededor de los ojos se forman por la contracción repetida de los músculos. Aplicada en dosis muy pequeñas, la toxina impide que el nervio libere la sustancia que ordena la contracción.',
      'El músculo se relaja de forma gradual en los días siguientes y la piel que lo cubre se ve más lisa. El efecto es temporal: el músculo recupera su movimiento con los meses.',
    ],
    sesion: ['Valoración de la expresión facial.', 'Marcaje de los puntos.', 'Microinyecciones con aguja muy fina.', 'Indicaciones para las horas siguientes.'],
    indicaciones: ['Líneas de la frente', 'Entrecejo', 'Patas de gallo', 'Sudoración excesiva'],
    preocupaciones: ['arrugas'], foto: 'toxina',
  },
  {
    slug: 'rellenos', nombre: 'Rellenos faciales', area: 'dermatologia-cosmetica', tecnologia: 'Ácido hialurónico · Radiesse · Ellansé · Sculptra', principio: 'inyectable', capas: ['dermis', 'hipodermis'],
    base: 'Materiales biocompatibles que restituyen volumen; algunos, además, estimulan colágeno.',
    como: [
      'El ácido hialurónico es un gel que atrae agua y da volumen e hidratación de forma inmediata; puede disolverse con una enzima si fuera necesario.',
      'La hidroxiapatita de calcio (Radiesse), la policaprolactona (Ellansé) y el ácido poli-L-láctico (Sculptra) aportan soporte y estimulan la producción de colágeno propio, con un efecto que se desarrolla de forma progresiva. El material se elige según la zona y el objetivo.',
    ],
    sesion: ['Valoración y plan.', 'Anestesia tópica o incluida en el producto.', 'Aplicación con aguja o cánula.', 'Masaje y revisión.'],
    indicaciones: ['Pérdida de volumen', 'Surcos', 'Labios', 'Contorno de mandíbula y pómulos'],
    preocupaciones: ['arrugas', 'flacidez'], foto: 'inyeccion',
  },
  {
    slug: 'bioestimuladores', nombre: 'Bioestimuladores', area: 'dermatologia-cosmetica', principio: 'inyectable', capas: ['dermis', 'hipodermis'],
    base: 'Generan una respuesta controlada que activa a los fibroblastos para producir colágeno nuevo.',
    como: [
      'Los fibroblastos son las células de la dermis que fabrican colágeno y elastina. Los bioestimuladores, como el ácido poli-L-láctico o la hidroxiapatita de calcio, actúan como un andamio que los estimula.',
      'La mejoría en firmeza y calidad de la piel es gradual, a lo largo de semanas, y suele plantearse en varias sesiones.',
    ],
    sesion: ['Valoración.', 'Aplicación en las zonas planeadas.', 'Masaje según el producto.', 'Seguimiento.'],
    indicaciones: ['Flacidez leve a moderada', 'Piel delgada', 'Prevención del envejecimiento'],
    preocupaciones: ['flacidez', 'arrugas'],
  },
  {
    slug: 'revitalizadores', nombre: 'Revitalizadores', area: 'dermatologia-cosmetica', principio: 'inyectable', capas: ['dermis'],
    base: 'Microinyecciones superficiales de activos hidratantes y nutritivos para mejorar la calidad de la piel.',
    como: [
      'Se aplican pequeñas cantidades de ácido hialurónico no reticulado, aminoácidos, vitaminas u otros activos en la dermis superficial. No buscan dar volumen, sino hidratar desde dentro y mejorar la textura y la luminosidad.',
    ],
    sesion: ['Limpieza y anestesia tópica.', 'Microinyecciones en el rostro, cuello o escote.', 'Cuidados de las pequeñas pápulas, que desaparecen en horas o días.'],
    indicaciones: ['Piel deshidratada', 'Líneas finas', 'Falta de luminosidad'],
    preocupaciones: ['luminosidad', 'arrugas', 'textura'],
  },
  {
    slug: 'enzimas', nombre: 'Enzimas recombinantes', area: 'dermatologia-cosmetica', principio: 'inyectable', capas: ['dermis', 'hipodermis'],
    base: 'Enzimas obtenidas por biotecnología que actúan sobre componentes específicos del tejido.',
    como: [
      'Cada enzima tiene un blanco concreto: la lipasa actúa sobre la grasa, la colagenasa sobre el exceso de colágeno de la fibrosis y la hialuronidasa sobre el ácido hialurónico.',
      'Se aplican en la zona indicada por la dermatóloga, por ejemplo en grasa localizada, celulitis fibrosa o para corregir un relleno.',
    ],
    sesion: ['Valoración de la zona.', 'Aplicación con aguja fina.', 'Indicaciones de cuidado.'],
    indicaciones: ['Grasa localizada', 'Celulitis', 'Fibrosis', 'Corrección de ácido hialurónico'],
    preocupaciones: ['contorno'],
  },

  // ——— Regeneración ———
  {
    slug: 'micropuncion', nombre: 'Micropunción', area: 'dermatologia-cosmetica', tecnologia: 'Nanopore · Dermapen', principio: 'mecanico', capas: ['epidermis', 'dermis'],
    base: 'Microagujas que crean canales controlados en la piel y activan su reparación natural.',
    como: [
      'Una pluma con microagujas realiza miles de perforaciones diminutas a la profundidad elegida. La piel interpreta estas microlesiones como una señal de reparación y produce colágeno y elastina nuevos.',
      'Los microcanales permiten además que los activos aplicados durante la sesión, como factores de crecimiento, penetren mejor.',
    ],
    sesion: ['Limpieza y anestesia tópica.', 'Pasadas de la pluma con un suero.', 'Mascarilla calmante.', 'Enrojecimiento leve durante uno o dos días.'],
    indicaciones: ['Cicatrices de acné', 'Estrías', 'Poros y textura', 'Líneas finas'],
    preocupaciones: ['acne', 'textura', 'arrugas'],
  },
  {
    slug: 'mesojet', nombre: 'MesojetGun', area: 'dermatologia-cosmetica', tecnologia: 'Toskani', principio: 'mecanico', capas: ['epidermis', 'dermis'],
    base: 'Aplicación de activos en la piel sin agujas, mediante un chorro a presión.',
    como: [
      'El dispositivo impulsa el producto a gran velocidad a través de la superficie de la piel, de modo que llega a la dermis sin necesidad de inyecciones.',
      'Es una alternativa a la mesoterapia con aguja para aplicar activos hidratantes, revitalizantes o despigmentantes.',
    ],
    sesion: ['Limpieza.', 'Aplicación por zonas.', 'Hidratación y protector solar.'],
    indicaciones: ['Hidratación profunda', 'Manchas', 'Calidad de la piel'],
    preocupaciones: ['luminosidad', 'manchas'],
  },
  {
    slug: 'electroporacion', nombre: 'Electroporación', area: 'dermatologia-cosmetica', tecnologia: 'Toskani', principio: 'electrico', capas: ['epidermis', 'dermis'],
    base: 'Pulsos eléctricos que abren de forma temporal la barrera de la piel para que penetren los activos.',
    como: [
      'Los pulsos modifican por un momento la permeabilidad de las membranas y de la capa superficial, y crean vías transitorias por las que pasan moléculas que normalmente no atravesarían la piel.',
      'Al terminar el estímulo, la barrera se cierra de nuevo. Es una técnica sin agujas que suele combinarse con sueros o factores de crecimiento.',
    ],
    sesion: ['Limpieza.', 'Aplicación del activo.', 'Pasadas del cabezal de electroporación.', 'Hidratación.'],
    indicaciones: ['Hidratación', 'Revitalización', 'Complemento de otros tratamientos'],
    preocupaciones: ['luminosidad', 'textura'],
  },
  {
    slug: 'factores-crecimiento', nombre: 'Factores de crecimiento', area: 'dermatologia-cosmetica', principio: 'biologico', capas: ['dermis'],
    base: 'Proteínas que actúan como mensajeras y estimulan la renovación celular y la producción de colágeno.',
    como: [
      'Los factores de crecimiento indican a las células de la piel que se dividan, reparen el tejido y fabriquen colágeno. Aplicados de forma concentrada, buscan potenciar esos procesos.',
      'Se aplican junto con micropunción, electroporación o infiltración, en el rostro o en el cuero cabelludo.',
    ],
    sesion: ['Valoración.', 'Aplicación con la técnica elegida.', 'Cuidados posteriores.'],
    indicaciones: ['Calidad de la piel', 'Cicatrices', 'Debilidad y caída del cabello'],
    preocupaciones: ['luminosidad', 'cabello', 'acne'],
  },
  {
    slug: 'fcells', nombre: 'FCells', area: 'dermatologia-cosmetica', tecnologia: 'Fibroblastos', principio: 'biologico', capas: ['dermis'],
    base: 'Aplicación de fibroblastos, las células de la dermis que producen colágeno y elastina.',
    como: [
      'Con la edad, los fibroblastos disminuyen en número y en actividad, y la piel pierde firmeza y grosor. Este tratamiento se basa en aportar fibroblastos para favorecer la calidad de la piel.',
      'El protocolo, el origen del producto y el número de aplicaciones se explican en consulta.',
    ],
    sesion: ['Valoración médica.', 'Aplicación en las zonas planeadas.', 'Seguimiento.'],
    indicaciones: ['Piel delgada o con pérdida de firmeza', 'Cicatrices', 'Envejecimiento cutáneo'],
    preocupaciones: ['flacidez', 'arrugas'],
  },

  // ——— Láser y aparatología ———
  {
    slug: 'laser-co2', nombre: 'Láser CO2 fraccionado', area: 'dermatologia-laser', principio: 'luz', capas: ['epidermis', 'dermis'],
    base: 'Láser que vaporiza columnas microscópicas de piel y deja tejido sano alrededor para una reparación rápida.',
    como: [
      'El láser de dióxido de carbono es absorbido por el agua de la piel. En modo fraccionado trata sólo una parte de la superficie, en forma de miles de columnas diminutas que llegan hasta la dermis.',
      'Al repararse, la piel produce colágeno nuevo y renueva la superficie, lo que mejora las cicatrices y la textura. Requiere unos días de recuperación y protección solar estricta.',
    ],
    sesion: ['Valoración y preparación de la piel.', 'Anestesia tópica.', 'Pasadas del láser con protección ocular.', 'Cuidados de recuperación.'],
    indicaciones: ['Cicatrices de acné', 'Textura irregular', 'Líneas finas', 'Daño solar'],
    preocupaciones: ['acne', 'textura', 'arrugas'],
  },
  {
    slug: 'ipl', nombre: 'Luz pulsada intensa', area: 'dermatologia-laser', tecnologia: 'M22', principio: 'luz', capas: ['epidermis', 'dermis'],
    base: 'Destellos de luz de amplio espectro que calientan de forma selectiva el pigmento y los vasos.',
    como: [
      'La luz se filtra para elegir las longitudes de onda adecuadas. La absorben la melanina de las manchas y la hemoglobina de los vasos, que se calientan y se eliminan poco a poco, mientras la piel de alrededor sufre poco daño.',
      'Las manchas tratadas suelen oscurecer y desprenderse en los días siguientes. También se usa para depilación.',
    ],
    sesion: ['Gel frío y gafas de protección.', 'Disparos de luz sobre la zona.', 'Calmante y protector solar.'],
    indicaciones: ['Manchas solares', 'Enrojecimiento y rosácea', 'Venitas faciales', 'Depilación'],
    preocupaciones: ['manchas', 'vello'],
  },
  {
    slug: 'depilacion-laser', nombre: 'Depilación láser', area: 'dermatologia-laser', tecnologia: 'Soprano Ice Platinum', principio: 'luz', capas: ['dermis'],
    base: 'El láser calienta el folículo a través del pigmento del pelo y reduce su capacidad de producir vello.',
    como: [
      'La melanina del pelo absorbe la energía del láser de diodo y la conduce hasta el folículo, que se daña de forma selectiva. Sólo responden los pelos en fase de crecimiento, por eso se necesitan varias sesiones.',
      'El equipo calienta de forma gradual y enfría la piel por contacto mientras trabaja, para hacer la sesión más cómoda.',
    ],
    sesion: ['Zona rasurada y limpia.', 'Gafas de protección.', 'Pasadas del cabezal sobre la zona.', 'Protector solar.'],
    indicaciones: ['Vello en rostro y cuerpo', 'Foliculitis por rasurado'],
    preocupaciones: ['vello'], foto: 'depilacion-laser',
  },
  {
    slug: 'radiofrecuencia', nombre: 'Radiofrecuencia', area: 'dermatologia-laser', tecnologia: 'Accent Prime · Accentuate', principio: 'calor', capas: ['dermis', 'hipodermis'],
    base: 'Corriente de radiofrecuencia que genera calor en profundidad, contrae el colágeno y estimula su producción.',
    como: [
      'La energía hace vibrar las moléculas del tejido y produce calor en la dermis y el tejido subcutáneo sin dañar la superficie. Las fibras de colágeno se contraen y, con el tiempo, se forma colágeno nuevo.',
      'Accent Prime combina radiofrecuencia con ultrasonido, que actúa además sobre el tejido graso, para trabajar contorno y celulitis.',
    ],
    sesion: ['Limpieza y aplicación de gel o aceite.', 'Movimientos del cabezal hasta alcanzar la temperatura.', 'Sin tiempo de recuperación.'],
    indicaciones: ['Flacidez facial y corporal', 'Celulitis', 'Contorno', 'Textura'],
    preocupaciones: ['flacidez', 'contorno', 'textura'], foto: 'aparatologia',
  },
  {
    slug: 'hifu', nombre: 'HIFU · ultrasonido focalizado', area: 'dermatologia-laser', tecnologia: 'Ultraformer III', principio: 'ultrasonido', capas: ['dermis', 'hipodermis', 'musculo'],
    base: 'Ondas de ultrasonido concentradas en un punto bajo la piel que generan calor a una profundidad precisa.',
    como: [
      'Como una lupa concentra la luz, el equipo enfoca el ultrasonido en puntos diminutos a profundidades elegidas, hasta la capa SMAS que sostiene los músculos del rostro. Ahí forma pequeños puntos de calor sin dañar la superficie.',
      'La reparación de esos puntos tensa el tejido y estimula colágeno de forma progresiva. Los cabezales micro y macro focalizados permiten tratar desde capas superficiales hasta tejido graso.',
    ],
    sesion: ['Limpieza y gel.', 'Disparos en líneas por zonas.', 'Sin tiempo de recuperación; puede haber sensibilidad leve.'],
    indicaciones: ['Flacidez de rostro y cuello', 'Papada', 'Contorno corporal'],
    preocupaciones: ['flacidez', 'contorno'],
  },
]

export const procedimientoPorSlug = (slug: string) => procedimientos.find(p => p.slug === slug)
