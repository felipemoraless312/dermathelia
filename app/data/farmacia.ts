// Farmacia dermatológica. Fuentes:
//  [C] «Conoce nuestros servicios» (2026): La Roche-Posay, Sensilis, Skymedic, SkinCeuticals,
//      Lazartigue, Segle, Patyka, Mediceutics, Colorescience, Mesoestetic.
//  [P] Promociones de diciembre 2026: además Elementrē y Envera.
//  [T] Tienda en línea (collections.json): Cederm, Skin Therapy, Medlight.
// Logotipos (public/img/marcas), sólo para indicar que la farmacia distribuye la marca:
//  - Originales, del sitio oficial de cada marca: La Roche-Posay (laroche-posay.com.mx),
//    Sensilis (sensilis.mx), Colorescience (colorescience.com), Lazartigue (lazartigue.com),
//    Segle (segle.es), Elementrē (elementre.mx), Medlight (medlight.com.mx); SkinCeuticals de
//    Wikimedia Commons (File:SkinCeuticals_Logo_Black.png).
//  - Patyka, Mesoestetic, Skymedic y Mediceutics: sus sitios no permitieron la descarga; se
//    recortaron del material de la clínica en negro neutro. Sustituir por el original oficial.
// No se publican precios, inventario ni disponibilidad: el sitio invita a consultarla. Los
// logotipos pertenecen a sus titulares; las marcas sin logo se nombran en texto. Las descripciones
// son genéricas sobre cada marca y no afirman qué productos concretos hay en existencia.

export interface Marca {
  nombre: string
  descripcion: string
  /** Logotipo monocromo (public/img/marcas), recortado del material de la clínica. */
  logo?: string
}

export const marcas: Marca[] = [
  { nombre: 'SkinCeuticals', descripcion: 'Sueros antioxidantes, correctores y protección solar.', logo: 'skinceuticals' }, // [C] [P] [T]
  { nombre: 'La Roche-Posay', descripcion: 'Dermocosmética para piel sensible, con tendencia acneica y protección solar.', logo: 'la-roche-posay' }, // [C]
  { nombre: 'Mesoestetic', descripcion: 'Cosmecéuticos para manchas, envejecimiento y cuidado profesional.', logo: 'mesoestetic' }, // [C]
  { nombre: 'Sensilis', descripcion: 'Cuidado facial para pieles sensibles.', logo: 'sensilis' }, // [C] [P]
  { nombre: 'Segle', descripcion: 'Biotech skincare: sueros y tratamientos faciales.', logo: 'segle' }, // [C] [P]
  { nombre: 'Colorescience', descripcion: 'Protección solar mineral y maquillaje con filtro.', logo: 'colorescience' }, // [C]
  { nombre: 'Lazartigue', descripcion: 'Cuidado del cabello y del cuero cabelludo.', logo: 'lazartigue' }, // [C]
  { nombre: 'Mediceutics', descripcion: 'Dermocosmética de uso clínico.', logo: 'mediceutics' }, // [C]
  { nombre: 'Skymedic', descripcion: 'Cuidado dermatológico de la piel.', logo: 'skymedic' }, // [C]
  { nombre: 'Patyka', descripcion: 'Cosmética orgánica de origen francés.', logo: 'patyka' }, // [C] [P]
  { nombre: 'Elementrē', descripcion: 'Limpiadores y cuidado diario.', logo: 'elementre' }, // [P]
  { nombre: 'Envera', descripcion: 'Protección solar facial.' }, // [P]
  { nombre: 'Cederm', descripcion: 'Fórmulas dermatológicas para acné, manchas, psoriasis y cuero cabelludo.' }, // [T]
  { nombre: 'Skin Therapy', descripcion: 'Limpiadores, sueros, protectores solares y cuidado capilar.' }, // [T]
  { nombre: 'Medlight', descripcion: 'Sombreros de protección solar.', logo: 'medlight' }, // [T]
]

// Líneas de producto presentes en el catálogo (agrupadas a partir de los nombres de producto).
export const lineas: { titulo: string, texto: string }[] = [
  { titulo: 'Protección solar', texto: 'Protectores de amplio espectro para distintos tipos de piel, polvos con filtro y sombreros.' },
  { titulo: 'Manchas', texto: 'Despigmentantes y emulsiones aclarantes de uso indicado por la dermatóloga.' },
  { titulo: 'Acné y piel grasa', texto: 'Geles limpiadores, lociones y sueros con activos para piel con tendencia acneica.' },
  { titulo: 'Cabello y cuero cabelludo', texto: 'Lociones y champús para la caída del cabello, caspa y cuero cabelludo seco o graso.' },
  { titulo: 'Sueros y antiedad', texto: 'Sueros antioxidantes, restauradores e hidratantes para el cuidado del rostro.' },
  { titulo: 'Fórmulas dermatológicas', texto: 'Productos para psoriasis, vitíligo, verrugas y estrías, según indicación médica.' },
]
