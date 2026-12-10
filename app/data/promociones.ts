// Promociones vigentes. Fuente: piezas de diciembre 2026 entregadas por la clínica
// (promos_diciembre/*.jpg). Precios y condiciones transcritos tal como aparecen en ellas.
// El sitio oculta la sección automáticamente cuando termina la vigencia (en el servidor al
// generar y en el navegador al cargar). Para una campaña nueva, sustituir este archivo.

export interface Promocion {
  id: string
  titulo: string
  /** Oferta principal, en grande. */
  oferta: string
  detalle: string
  /** Procedimiento al que remite (slug en data/procedimientos.ts). */
  proc?: string
  /** Pieza original de la clínica (public/img/promos). */
  pieza?: string
}

export const campana = {
  titulo: 'Promociones de diciembre',
  lema: 'Que tu glow up adorne esta navidad',
  desde: '2026-12-09',
  hasta: '2026-12-30',
  vigencia: 'Válidas del 9 al 30 de diciembre de 2026 o hasta agotar existencias.',
  condiciones: 'Aplican restricciones, términos y condiciones. No acumulables con otros descuentos o promociones.',
}

export const promociones: Promocion[] = [
  { id: 'toxina', titulo: 'Toxina botulínica', oferta: '15%', detalle: 'de descuento y facial premium de regalo.', proc: 'toxina-botulinica', pieza: 'promo-toxina' },
  { id: 'co2', titulo: 'Láser CO2 facial', oferta: '15%', detalle: 'de descuento en el tratamiento para cicatrices de acné.', proc: 'laser-co2', pieza: 'promo-co2' },
  { id: 'faciales', titulo: 'Barra de faciales', oferta: '2 + 1', detalle: 'Paga 2 sesiones y recibe 1 de regalo: HidraSkin, OxyGeneo, Hollywood Peel, Foto Age y Facial Premium.', proc: 'hidraskin', pieza: 'promo-faciales' },
  { id: 'radiofrecuencia', titulo: 'Radiofrecuencia facial', oferta: '2 + 1', detalle: 'Paga 2 sesiones y recibe 1 de regalo.', proc: 'radiofrecuencia', pieza: 'promo-radiofrecuencia' },
  { id: 'micropuncion', titulo: 'Micropunción facial', oferta: '$7,000', detalle: 'Paquete de 3 sesiones.', proc: 'micropuncion', pieza: 'promo-micropuncion' },
  { id: 'electroporacion', titulo: 'Electroporación + AGF Mesenchymal', oferta: '$8,000', detalle: 'Paquete de 3 sesiones con Toskani y factores de crecimiento.', proc: 'electroporacion', pieza: 'promo-electroporacion' },
  { id: 'marcas', titulo: 'Marcas seleccionadas', oferta: 'Descuentos', detalle: 'En la farmacia: Patyka, Elementrē, Segle, Sensilis y SkinCeuticals.', pieza: 'promo-marcas' },
]

/** Fecha local de México (YYYY-MM-DD) para comparar con la vigencia. */
export const hoyMexico = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Mexico_City' }).format(new Date())
export const campanaVigente = (hoy = hoyMexico()) => hoy >= campana.desde && hoy <= campana.hasta
export const promoDe = (proc: string) => promociones.find(p => p.proc === proc)
