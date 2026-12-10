// Galería de instalaciones: SÓLO fotografías reales publicadas por la clínica en su sitio
// (dermathelia.myshopify.com). Los pies de foto describen lo que se ve, sin nombrar equipos
// ni marcas que la clínica no haya presentado como parte de sus servicios.

export interface FotoInstalacion {
  foto: string
  titulo: string
  alt: string
}

export const instalaciones: FotoInstalacion[] = [
  { foto: 'fachada', titulo: 'Fachada', alt: 'Fachada blanca de la clínica Dermathelia sobre Boulevard San Cristóbal, con el equipo en la entrada' },
  { foto: 'recepcion', titulo: 'Recepción', alt: 'Sala de recepción con sillones y el rótulo de la Dra. Fanny Kramsky Soto' },
  { foto: 'cabina-laser', titulo: 'Cabina de tratamientos', alt: 'Tratamiento facial con equipo de energía en una cabina de la clínica' },
  { foto: 'consulta', titulo: 'Procedimiento facial', alt: 'Dermatóloga realizando un procedimiento facial a una paciente' },
  { foto: 'consultorio', titulo: 'Consultorio', alt: 'Consultorio con equipo de diagnóstico y paciente en camilla' },
  { foto: 'cabina-facial', titulo: 'Cabina facial', alt: 'Especialista realizando un tratamiento facial' },
  { foto: 'sala-cosmetica', titulo: 'Sala de dermocosmética', alt: 'Sala de tratamientos dermocosméticos con paciente en camilla' },
  { foto: 'cabina-tratamiento', titulo: 'Cabina de tecnología', alt: 'Tratamiento con equipo de tecnología dermatológica' },
]
