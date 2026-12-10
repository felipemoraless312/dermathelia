// https://nuxt.com/docs/api/configuration/nuxt-config
// Arquitectura heredada de FEACOMECH (Nuxt 4 + Nuxt UI 4 + Tailwind 4, SSR, @nuxt/fonts,
// View Transitions, directiva v-revelar, useCompartir, sitemap/robots como rutas del servidor),
// sin base de datos ni plataforma privada: es un sitio institucional que se genera estático.
export default defineNuxtConfig({
  compatibilityDate: '2026-10-01',
  devtools: { enabled: true },

  modules: ['@nuxt/ui'],

  css: ['~/assets/css/main.css'],

  // Identidad clara siempre (la paleta marfil es parte de la marca).
  colorMode: {
    preference: 'light',
    fallback: 'light',
    storageKey: 'dermathelia-tema',
  },

  // Se descargan al compilar y se sirven desde el propio sitio (sin peticiones a Google).
  fonts: {
    families: [
      // Títulos editoriales: serif de alto contraste, con cursiva para los acentos.
      { name: 'Cormorant Garamond', provider: 'google', weights: [300, 400, 500, 600], styles: ['normal', 'italic'], global: true },
      // Texto y navegación: sans geométrica, muy legible en tamaños pequeños.
      { name: 'Manrope', provider: 'google', weights: [400, 500, 600, 700], global: true },
    ],
  },

  // Sólo se usan los iconos de Lucide; se empaquetan los que aparecen en el código.
  icon: {
    serverBundle: false,
    clientBundle: { scan: true },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'es-MX' },
      titleTemplate: '%s · Dermathelia',
      meta: [
        { name: 'description', content: 'Clínica y Farmacia Dermatológica de la Dra. Fanny Kramsky Soto en Tuxtla Gutiérrez, Chiapas. Dermatología médica, cosmética y láser.' },
        { name: 'theme-color', content: '#F7F4F1' },
        { property: 'og:site_name', content: 'Dermathelia' },
        { property: 'og:locale', content: 'es_MX' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'format-detection', content: 'telephone=no' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/manifest.webmanifest' },
      ],
    },
  },

  routeRules: {
    // Las fotografías no cambian de nombre al reemplazarse: se publican con otro nombre.
    '/img/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
  },

  runtimeConfig: {
    public: {
      // NUXT_PUBLIC_URL_PUBLICA: dirección pública del sitio para enlaces absolutos.
      urlPublica: '',
    },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/sitemap.xml', '/robots.txt'],
    },
  },

  // Transición suave entre páginas (estilos en main.css); se respeta «reducir movimiento».
  experimental: {
    viewTransition: true,
  },

  typescript: {
    strict: true,
  },
})
