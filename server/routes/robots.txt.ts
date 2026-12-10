// robots.txt: todo el sitio es público e indexable (patrón heredado de FEACOMECH).
export default defineEventHandler((event) => {
  const base = (useRuntimeConfig(event).public.urlPublica as string).replace(/\/$/, '')
  setResponseHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  return [
    'User-agent: *',
    'Allow: /',
    '',
    ...(base ? [`Sitemap: ${base}/sitemap.xml`, ''] : []),
  ].join('\n')
})
