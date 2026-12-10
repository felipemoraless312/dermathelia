<!-- Escaparate inicial: presenta de un vistazo las áreas de servicio y las líneas de la farmacia,
     en mosaicos con fotografía, velo degradado de la marca y acceso directo. Fila deslizable con
     flechas y arrastre (en celular avanza sola, con puntos en lugar de flechas); en escritorio, el mosaico bajo el cursor se expande. Fotografías
     ilustrativas (ver créditos), salvo las piezas reales de la clínica. -->
<template>
  <section class="bg-marfil py-14 sm:py-24" aria-labelledby="descubre-titulo">
    <div class="mx-auto max-w-(--ui-container) px-5 sm:px-8 lg:px-12 2xl:px-20">
      <div class="flex flex-wrap items-end justify-between gap-6">
        <div class="max-w-2xl">
          <p class="antetitulo">Descubre Dermathelia</p>
          <h2 id="descubre-titulo" class="titular mt-5 text-4xl sm:text-5xl lg:text-6xl">Tratamientos y productos para cada piel</h2>
        </div>
        <div class="flex items-center gap-2" role="tablist" aria-label="Mostrar">
          <button
            v-for="t in pestanas" :key="t.id" type="button" role="tab" :aria-selected="vista === t.id"
            class="min-h-11 rounded-md px-4 text-[0.9375rem] font-medium transition-colors duration-300"
            :class="vista === t.id ? 'bg-morado-700 text-marfil' : 'text-piedra-600 hover:bg-lino hover:text-morado-800'"
            @click="cambiar(t.id)"
          >{{ t.label }}</button>
        </div>
      </div>
    </div>

    <Transition mode="out-in" enter-active-class="transition duration-500 ease-(--ease-salida)" enter-from-class="opacity-0 translate-x-6" leave-active-class="transition duration-200" leave-to-class="opacity-0">
      <ul :key="vista" ref="fila" class="fila mt-8 flex gap-3 sm:mt-12 sm:gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <li v-for="(m, k) in mosaicos" :key="m.titulo" class="mosaico shrink-0 snap-center lg:snap-start" :class="{ activo: k === activo }">
          <component :is="m.externo ? 'a' : NuxtLink" v-bind="m.externo ? { href: m.to, target: '_blank', rel: 'noopener' } : { to: m.to }" class="group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-lg p-6 text-marfil">
            <Foto :nombre="m.foto" :alt="m.alt" sizes="(min-width: 1024px) 26rem, 78vw" :posicion="m.posicion" class="absolute inset-0 -z-10 transition-transform duration-[1.6s] ease-(--ease-salida) group-hover:scale-105" />
            <span class="velo absolute inset-0 -z-10" aria-hidden="true" />
            <span class="text-sm text-marfil/80">{{ m.etiqueta }}</span>
            <span class="mt-2 font-serif text-[2rem] leading-[1.05]">{{ m.titulo }}</span>
            <span class="extra grid text-[0.9375rem] leading-relaxed text-marfil/85">
              <span class="min-h-0 overflow-hidden"><span class="block pt-3">{{ m.texto }}</span></span>
            </span>
            <span class="mt-5 inline-flex items-center gap-2 text-[0.9375rem] font-medium">
              <span class="enlace">{{ m.accion }}</span>
              <UIcon :name="m.externo ? 'i-simple-icons-whatsapp' : 'i-lucide-arrow-right'" class="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </component>
        </li>
      </ul>
    </Transition>

    <!-- Celular: puntos que siguen al mosaico activo (la fila avanza sola). -->
    <div class="mt-5 flex justify-center gap-1.5 sm:hidden" aria-hidden="true">
      <span v-for="(m, k) in mosaicos" :key="m.titulo" class="h-1.5 rounded-full transition-all duration-500" :class="k === activo ? 'w-6 bg-morado-700' : 'w-1.5 bg-morado-200'" />
    </div>
    <div class="mx-auto mt-6 hidden max-w-(--ui-container) items-center justify-between gap-6 px-5 sm:flex sm:px-8 lg:px-12 2xl:px-20">
      <div class="h-px flex-1 bg-morado-100">
        <div class="h-full bg-morado-700 transition-[width] duration-300" :style="{ width: `${avance}%` }" />
      </div>
      <div class="flex gap-2">
        <button type="button" class="flecha" aria-label="Anterior" @click="mover(-1)"><UIcon name="i-lucide-arrow-left" class="size-4" /></button>
        <button type="button" class="flecha" aria-label="Siguiente" @click="mover(1)"><UIcon name="i-lucide-arrow-right" class="size-4" /></button>
      </div>
    </div>
    <p class="mx-auto mt-5 max-w-(--ui-container) text-center sm:mt-4 sm:text-left px-5 text-xs text-piedra-500 sm:px-8 lg:px-12 2xl:px-20">Fotografías ilustrativas. La disponibilidad de productos se confirma en la clínica.</p>
  </section>
</template>

<script setup lang="ts">
import { categorias } from '~/data/servicios'
import { enlaceWhatsapp } from '~/data/clinica'
import { lineas } from '~/data/farmacia'

const NuxtLink = resolveComponent('NuxtLink')

const pestanas = [{ id: 'servicios', label: 'Servicios' }, { id: 'farmacia', label: 'Farmacia' }] as const
type Vista = typeof pestanas[number]['id']
const vista = ref<Vista>('servicios')

const servicios = categorias.map(c => ({
  etiqueta: `${c.grupos.reduce((n, g) => n + g.servicios.length, 0)} servicios`,
  titulo: c.titulo,
  texto: c.lema,
  foto: c.panorama.foto,
  alt: c.panorama.alt,
  posicion: c.panorama.posicion,
  to: `/servicios/${c.slug}`,
  accion: 'Conocer',
  externo: false,
}))

const FOTOS: Record<string, [string, string]> = {
  'Protección solar': ['piel-luz', 'Rostro con piel luminosa bajo luz natural'],
  'Manchas': ['tarro-crema', 'Crema facial en un tarro abierto'],
  'Acné y piel grasa': ['frascos-ambar', 'Frascos ámbar de productos dermatológicos'],
  'Cabello y cuero cabelludo': ['frascos-neutros', 'Frascos de productos para el cuidado personal'],
  'Sueros y antiedad': ['gotero-reflejo', 'Gotero de sérum facial'],
  'Fórmulas dermatológicas': ['gotero-manos', 'Manos sosteniendo un gotero de sérum'],
}
const productos = [
  { etiqueta: 'Farmacia en la clínica', titulo: 'Tu tratamiento, al salir de consulta', texto: 'Medicamentos y dermocosméticos de marcas especializadas, con orientación del equipo.', foto: 'promo-farmacia', alt: 'Productos de la farmacia de Dermathelia', posicion: '50% 60%', to: '/servicios/farmacia-dermatologica', accion: 'Ver farmacia', externo: false },
  ...lineas.map(l => ({
    etiqueta: 'Farmacia',
    titulo: l.titulo,
    texto: l.texto,
    foto: FOTOS[l.titulo]?.[0] ?? 'gotero-ambar',
    alt: FOTOS[l.titulo]?.[1] ?? 'Producto dermatológico',
    posicion: '50% 50%',
    to: enlaceWhatsapp(`Hola, busco productos de ${l.titulo.toLowerCase()} en la farmacia de Dermathelia.`),
    accion: 'Preguntar',
    externo: true,
  })),
]
const mosaicos = computed(() => vista.value === 'servicios' ? [...servicios, productos[0]!] : productos)

const fila = ref<HTMLElement>()
const avance = ref(0)
const { activo } = useDeslizaAuto(fila, { intervalo: 3800, soloHasta: 1024 })
function medir() {
  const f = fila.value
  if (!f) return
  const max = f.scrollWidth - f.clientWidth
  avance.value = max > 0 ? Math.max(12, (f.scrollLeft / max) * 100) : 100
}
function mover(d: number) {
  const f = fila.value
  const m = f?.querySelector<HTMLElement>('.mosaico')
  if (!f || !m) return
  f.scrollBy({ left: d * (m.offsetWidth + 16), behavior: 'smooth' })
}
function cambiar(v: Vista) {
  vista.value = v
}
watch(fila, (f, antes) => {
  antes?.removeEventListener('scroll', medir)
  if (f) { f.addEventListener('scroll', medir, { passive: true }); nextTick(medir) }
})
onBeforeUnmount(() => fila.value?.removeEventListener('scroll', medir))
</script>

<style scoped>
.fila { scroll-snap-type: x mandatory; scroll-padding-inline: 1.25rem; padding-inline: max(1.25rem, calc((100vw - min(80vw, 22rem)) / 2)); }
@media (min-width: 640px) { .fila { padding-inline: 2rem; } }
.mosaico { width: min(80vw, 22rem); height: 27rem; transition: width .7s var(--ease-salida), transform .6s var(--ease-salida), opacity .6s; }
/* Celular: el mosaico activo al frente; los vecinos, un poco más chicos y tenues. */
@media (max-width: 1023px) {
  .mosaico { transform: scale(.93); opacity: .7; }
  .mosaico.activo { transform: none; opacity: 1; }
}
/* Escritorio: los mosaicos se reparten todo el ancho; el que está bajo el cursor crece. */
@media (min-width: 1024px) {
  .fila { scroll-padding-inline: 3rem; padding-inline: 3rem; }
  .mosaico { flex: 1 0 17rem; width: auto; height: clamp(32rem, 38vw, 42rem); transition: flex-grow .7s var(--ease-salida); }
  .mosaico:hover, .mosaico:focus-within { flex-grow: 1.6; }
}
@media (min-width: 1536px) {
  .fila { scroll-padding-inline: 5rem; padding-inline: 5rem; }
}
/* Velo degradado de la marca: ciruela profunda abajo, malva y transparente arriba. */
.velo { background: linear-gradient(to top, rgb(38 29 44 / .92) 0%, rgb(81 65 95 / .55) 38%, rgb(137 121 149 / .12) 70%, transparent 100%); }
.extra { grid-template-rows: 0fr; transition: grid-template-rows .6s var(--ease-salida); }
.group:hover .extra, .group:focus-visible .extra { grid-template-rows: 1fr; }
@media (hover: none) { .extra { grid-template-rows: 1fr; } }
.flecha { display: flex; width: 2.75rem; height: 2.75rem; align-items: center; justify-content: center; border-radius: .375rem; border: 1px solid rgb(81 65 95 / .25); color: var(--color-morado-800); transition: border-color .3s; }
.flecha:hover { border-color: var(--color-morado-700); }
@media (prefers-reduced-motion: reduce) { .mosaico, .extra { transition: none; } }
</style>
