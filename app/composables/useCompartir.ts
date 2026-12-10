// Metadatos de cada página (título, descripción, Open Graph / X) con URLs absolutas.
// Adaptado de FEACOMECH: la base sale de la configuración, nunca de la petición.
//   useCompartir({ titulo: 'La doctora', descripcion: '…', imagen: '/img/…' })
import type { MaybeRefOrGetter } from 'vue'

export const IMAGEN_COMPARTIR = '/img/marca/compartir.jpg'

export function baseUrl(): string {
  const publica = useRuntimeConfig().public.urlPublica as string
  const base = publica || (import.meta.client ? window.location.origin : '')
  return base.replace(/\/$/, '')
}

const unir = (base: string, ruta: string) => (/^https?:\/\//.test(ruta) ? ruta : `${base}${ruta}`)

interface OpcionesCompartir {
  titulo?: MaybeRefOrGetter<string | undefined>
  descripcion?: MaybeRefOrGetter<string | undefined>
  imagen?: MaybeRefOrGetter<string | undefined>
  tipo?: 'website' | 'article'
}

export function useCompartir(o: OpcionesCompartir = {}) {
  const route = useRoute()
  const base = baseUrl()
  const imagen = () => unir(base, toValue(o.imagen) || IMAGEN_COMPARTIR)
  useSeoMeta({
    title: o.titulo ? () => toValue(o.titulo) : undefined,
    description: o.descripcion ? () => toValue(o.descripcion) : undefined,
    ogType: o.tipo ?? 'website',
    ogUrl: () => unir(base, route.path),
    ogTitle: o.titulo ? () => `${toValue(o.titulo)} · Dermathelia` : 'Dermathelia · Clínica y Farmacia Dermatológica',
    ogDescription: o.descripcion ? () => toValue(o.descripcion) : undefined,
    ogImage: imagen,
    ogImageAlt: 'Dermathelia, Clínica y Farmacia Dermatológica',
    twitterImage: imagen,
  })
  useHead({
    link: [{ rel: 'canonical', href: () => unir(base, route.path) }],
  })
}
