// Ajustes globales de Nuxt UI (colores y tipografía en app/assets/css/main.css).
export default defineAppConfig({
  ui: {
    colors: {
      // Cobre del logotipo de Dermathelia; grises «piedra» cálidos.
      primary: 'morado',
      neutral: 'piedra',
    },
    button: {
      slots: { base: 'rounded-full font-semibold tracking-[0.02em] transition-colors duration-300' },
    },
    modal: {
      slots: {
        overlay: 'bg-piedra-950/85 backdrop-blur-sm',
        content: 'bg-transparent shadow-none ring-0 divide-y-0 rounded-none',
      },
    },
  },
})
