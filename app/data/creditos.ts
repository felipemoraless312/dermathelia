// Registro de fuentes y licencias de cada imagen del sitio (se publica en /creditos).
//  - concepto: fotografía de banco de imágenes, ilustrativa. NO muestra la clínica, su equipo
//    ni a sus pacientes. Licencia Pexels: uso libre, sin atribución obligatoria
//    (https://www.pexels.com/license/); se acredita por buena práctica.
//  - clinica: fotografía real publicada por la propia clínica en su sitio
//    (dermathelia.myshopify.com). Conviene obtener de la clínica los archivos originales en alta
//    resolución y su confirmación de uso.

export interface Credito {
  titulo: string
  autor: string
  fuente: string
  licencia: string
}

const PEXELS = 'Licencia Pexels'

export const creditos: Record<string, Credito> = {
  'panorama-piel': { titulo: 'Woman With Pink Lipstick Smiling', autor: 'Shiny Diamond', fuente: 'https://www.pexels.com/photo/woman-with-pink-lipstick-smiling-3762756/', licencia: PEXELS },
  'dermatoscopio-rostro': { titulo: 'Dermatologist Examines Skin with Magnifying Lens', autor: 'Hülya Ermiş Belek', fuente: 'https://www.pexels.com/photo/dermatologist-examines-skin-with-magnifying-lens-41057961/', licencia: PEXELS },
  'consulta-cosmetica': { titulo: 'A Woman Consulting with a Cosmetologist Doctor', autor: 'Anna Shvets', fuente: 'https://www.pexels.com/photo/a-woman-consulting-with-a-cosmetologist-doctor-4586740/', licencia: PEXELS },
  'mascarilla-blanca': { titulo: 'Woman With White Facial Mask', autor: 'Gustavo Fring', fuente: 'https://www.pexels.com/photo/woman-with-white-facial-mask-3985338/', licencia: PEXELS },
  'facial-cabina': { titulo: 'Woman Getting a Facial Treatment', autor: 'Gustavo Fring', fuente: 'https://www.pexels.com/photo/woman-getting-a-facial-treatment-3985329/', licencia: PEXELS },
  'luz-roja': { titulo: 'Woman Having Facial Care', autor: 'Polina Tankilevitch', fuente: 'https://www.pexels.com/photo/woman-having-facial-care-3738355/', licencia: PEXELS },
  'laser-cabina': { titulo: 'A Woman Doing Facial Care to her Patient', autor: 'Anna Shvets', fuente: 'https://www.pexels.com/photo/a-woman-doing-facial-care-to-her-patient-4586728/', licencia: PEXELS },
  'gotero-ambar': { titulo: 'Close-up of a Person Holding a Brown Bottle and a Dropper', autor: 'SHVETS production', fuente: 'https://www.pexels.com/photo/close-up-of-a-person-holding-a-brown-bottle-and-a-dropper-9775170/', licencia: PEXELS },
  'frascos-gua-sha': { titulo: 'Brown Glass Bottles on Black Textile Beside Gua Sha and Soap', autor: 'Polina', fuente: 'https://www.pexels.com/photo/8102129/', licencia: PEXELS },
  'piel-hidratada': { titulo: 'A Woman with Her Eyes Closed', autor: 'cottonbro studio', fuente: 'https://www.pexels.com/photo/a-woman-with-her-eyes-closed-6730060/', licencia: PEXELS },
  'piel-luz': { titulo: 'Face of a Woman Lying on her Side', autor: 'Nastasia Barlit', fuente: 'https://www.pexels.com/photo/face-of-a-woman-lying-on-her-side-14941481/', licencia: PEXELS },
  'crema-textura': { titulo: 'Close-Up Photo of a White Paste on a White Surface', autor: 'Karina Nesterchuk', fuente: 'https://www.pexels.com/photo/close-up-photo-of-a-white-paste-on-a-white-surface-7780352/', licencia: PEXELS },
  'sombra-planta': { titulo: 'Shadow of a Plant on the Wall', autor: 'Hanna Pad', fuente: 'https://www.pexels.com/photo/shadow-of-a-plant-on-the-wall-8516749/', licencia: PEXELS },
  'rostro-perfil': { titulo: 'A Woman\'s Face', autor: 'Alexander Krivitskiy', fuente: 'https://www.pexels.com/photo/a-woman-s-face-10658350/', licencia: PEXELS },
  'rostro-cerca': { titulo: 'Woman\'s Face', autor: 'Shiny Diamond', fuente: 'https://www.pexels.com/photo/woman-s-face-3373716/', licencia: PEXELS },
  'arco-luz': { titulo: 'Gray, Plain Wall Surface', autor: 'nugroho indro', fuente: 'https://www.pexels.com/photo/gray-plain-wall-surface-17885652/', licencia: PEXELS },
  'gotero-manos': { titulo: 'Minimalist Hand Holding Glass Dropper Bottle', autor: 'Artem Podrez', fuente: 'https://www.pexels.com/photo/hand-relaxation-glass-transparent-6800941/', licencia: PEXELS },
  'gotero-reflejo': { titulo: 'Clear Serum Dropper with Liquid Reflection', autor: 'Ani Coloca', fuente: 'https://www.pexels.com/photo/clear-serum-dropper-with-liquid-reflection-30229020/', licencia: PEXELS },
  'tarro-crema': { titulo: 'Elegant Gold-Topped Cream Jar on Neutral Background', autor: 'Noemí Jiménez', fuente: 'https://www.pexels.com/photo/elegant-gold-topped-cream-jar-on-neutral-background-30345423/', licencia: PEXELS },
  'serum-espalda': { titulo: 'Back View Shot of a Woman Holding a Serum Bottle', autor: 'Misolo Cosmetic', fuente: 'https://www.pexels.com/photo/back-view-shot-of-a-woman-holding-a-serum-bottle-11179594/', licencia: PEXELS },

  // Procedimientos (ilustrativas: no son pacientes ni personal de la clínica)
  'dermatoscopio': { titulo: 'A Tablet with a Magnifier', autor: 'Gustavo Fring', fuente: 'https://www.pexels.com/photo/a-tablet-with-a-magnifier-7446660/', licencia: PEXELS },
  'analisis-lunar': { titulo: 'Doctor Examining Patient\'s Mole', autor: 'Gustavo Fring', fuente: 'https://www.pexels.com/photo/doctor-examining-patient-s-mole-7446661/', licencia: PEXELS },
  'analisis-digital': { titulo: 'Doctor Examining Patient Using a Gadget', autor: 'Gustavo Fring', fuente: 'https://www.pexels.com/photo/doctor-examining-patient-using-a-gadget-7446672/', licencia: PEXELS },
  'depilacion-laser': { titulo: 'Laser hair removal in clinic', autor: 'Gustavo Fring', fuente: 'https://www.pexels.com/photo/crop-faceless-beautician-conducting-laser-hair-removal-to-young-lady-in-safety-glasses-in-clinic-3985354/', licencia: PEXELS },
  'toxina': { titulo: 'Woman Getting a Face Botox', autor: 'Gustavo Fring', fuente: 'https://www.pexels.com/photo/woman-getting-a-face-botox-3985311/', licencia: PEXELS },
  'peeling': { titulo: 'Woman Getting a Facial Treatment', autor: 'Gustavo Fring', fuente: 'https://www.pexels.com/photo/woman-getting-a-facial-treatment-3985330/', licencia: PEXELS },
  'mascarilla': { titulo: 'Woman during Beauty Treatment', autor: 'Kerim Eveyik', fuente: 'https://www.pexels.com/photo/woman-during-beauty-treatment-15866041/', licencia: PEXELS },
  'facial-equipo': { titulo: 'Specialist making face skin procedure with modern equipment', autor: 'Anna Shvets', fuente: 'https://www.pexels.com/photo/specialist-making-face-skin-procedure-with-modern-equipment-5069612/', licencia: PEXELS },
  'aparatologia': { titulo: 'Equipment in Beauty Salon', autor: 'Polina Tankilevitch', fuente: 'https://www.pexels.com/photo/equipment-in-beauty-salon-3736280/', licencia: PEXELS },
  'cirugia': { titulo: 'Dermatologist Performing Skin Treatment in Clinic', autor: 'Dr. Haror\'s Wellness', fuente: 'https://www.pexels.com/photo/dermatologist-performing-skin-treatment-in-clinic-32260065/', licencia: PEXELS },
  'frascos-neutros': { titulo: 'Close up of Vials of Cosmetics', autor: 'alleksana', fuente: 'https://www.pexels.com/photo/close-up-of-vials-of-cosmetics-7670694/', licencia: PEXELS },
  'frascos-ambar': { titulo: 'Set of skincare products placed on white table', autor: 'Monstera Production', fuente: 'https://www.pexels.com/photo/set-of-skincare-products-placed-on-white-table-6621462/', licencia: PEXELS },
  'inyeccion': { titulo: 'Close Up Photo of Injecting Botox on Forehead', autor: 'cottonbro studio', fuente: 'https://www.pexels.com/photo/close-up-photo-of-injecting-botox-on-forehead-7581590/', licencia: PEXELS },
}

export const FUENTE_CLINICA = 'https://dermathelia.myshopify.com'

// Fotografías y piezas propias de la clínica (no requieren licencia de terceros):
//  - public/img/redes/ig-*: publicaciones del perfil público de Instagram @dermatheliaclinica.
//  - public/img/promos/promo-*: piezas de la campaña de diciembre 2026 entregadas por la clínica.
