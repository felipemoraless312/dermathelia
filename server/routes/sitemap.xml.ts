// Mapa del sitio para buscadores (se prerenderiza al generar el sitio).
import { categorias } from '~~/app/data/servicios'

const RUTAS = [
  '/', '/servicios', ...categorias.map(c => `/servicios/${c.slug}`),
  '/procedimientos', '/promociones', '/tecnologia', '/la-doctora', '/instalaciones', '/contacto', '/aviso-de-privacidad', '/creditos',
]

export default defineEventHandler((event) => {
  const base = (useRuntimeConfig(event).public.urlPublica as string).replace(/\/$/, '')
  setResponseHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  const urls = RUTAS.map(r => `  <url><loc>${base}${r}</loc></url>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
})
