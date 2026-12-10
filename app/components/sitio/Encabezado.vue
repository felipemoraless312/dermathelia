<!-- Encabezado: aviso de promociones en una línea fija y una barra blanca a todo lo ancho
     con filete inferior. El menú de servicios abre un panel con fotografía y acceso a promociones.
     Móvil: aviso en cinta continua, acceso directo a WhatsApp y menú en lista editorial. -->
<template>
  <header class="fixed inset-x-0 top-0 z-50">
    <!-- Barra de anuncio: se pliega al desplazarse. -->
    <div v-if="vigente" class="grid overflow-hidden bg-morado-800 text-marfil transition-[grid-template-rows] duration-500 ease-(--ease-salida)" :class="solido || abierto ? 'grid-rows-[0fr]' : 'grid-rows-[1fr]'">
      <NuxtLink to="/promociones" class="min-h-0 overflow-hidden" aria-label="Ver promociones de diciembre" :tabindex="solido ? -1 : 0">
        <p class="hidden h-9 items-center justify-center gap-2 px-4 text-[0.8125rem] sm:flex">
          <span class="truncate">{{ anuncio }}</span>
          <span class="shrink-0 underline underline-offset-4">Ver promociones</span>
        </p>
        <!-- Celular: el aviso completo gira en bucle como cinta (sin movimiento reducido queda estático). -->
        <p class="cinta-anuncio h-9 overflow-hidden text-[0.8125rem] sm:hidden">
          <span class="cinta-pista flex h-full w-max items-center">
            <span v-for="n in 2" :key="n" class="flex shrink-0 items-center gap-3 pr-3" :aria-hidden="n === 2 ? 'true' : undefined">
              {{ anuncio }}<span class="text-cobre-300" aria-hidden="true">✦</span><span class="underline underline-offset-4">Ver promociones</span><span class="text-cobre-300" aria-hidden="true">✦</span>
            </span>
          </span>
        </p>
      </NuxtLink>
    </div>

    <div class="border-b bg-marfil transition-colors duration-300" :class="solido || abierto ? 'border-default' : 'border-transparent'">
      <div class="mx-auto flex h-[4.25rem] max-w-(--ui-container) items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 2xl:px-20">
        <NuxtLink to="/" aria-label="Dermathelia, ir al inicio" class="relative z-10 shrink-0" @click="cerrar">
          <MarcaLogotipo compacto class="xl:hidden" />
          <MarcaLogotipo class="hidden xl:flex" />
        </NuxtLink>

        <!-- Escritorio -->
        <nav aria-label="Principal" class="hidden items-center gap-0.5 lg:flex">
          <div v-for="e in nav" :key="e.to" class="relative" @mouseenter="e.hijos && abrirPanel()" @mouseleave="e.hijos && cerrarPanel()">
            <button
              v-if="e.hijos"
              type="button"
              class="item"
              :class="{ activo: enSeccion(e.to) || panel }"
              :aria-expanded="panel"
              aria-controls="panel-servicios"
              @click="alternarPanel"
              @keydown.escape="panel = false"
            >
              {{ e.label }}
              <UIcon name="i-lucide-chevron-down" class="size-3.5 transition-transform duration-300" :class="{ 'rotate-180': panel }" />
            </button>
            <NuxtLink v-else :to="e.to" class="item" :class="{ activo: enSeccion(e.to) }" :aria-current="enSeccion(e.to) ? 'page' : undefined">
              {{ e.label }}
              
            </NuxtLink>

            <!-- Panel de servicios -->
            <Transition enter-active-class="transition duration-400 ease-(--ease-salida)" enter-from-class="opacity-0 translate-y-2" leave-active-class="transition duration-200" leave-to-class="opacity-0 translate-y-1">
              <div v-if="e.hijos && panel" id="panel-servicios" class="absolute left-0 top-full w-[46rem] -translate-x-8 pt-4">
                <div class="grid grid-cols-[1.25fr_1fr] gap-2 overflow-hidden rounded-lg bg-white p-2 ring-1 ring-morado-900/5">
                  <ul class="p-2">
                    <li v-for="(c, k) in categorias" :key="c.slug">
                      <NuxtLink :to="`/servicios/${c.slug}`" class="group flex items-center gap-4 rounded-lg px-3 py-3 transition-colors hover:bg-morado-50" @mouseenter="vista = k" @focus="vista = k" @click="panel = false">
                        <span class="flex size-11 shrink-0 items-center justify-center rounded-full bg-lino text-morado-600 transition-colors group-hover:bg-morado-600 group-hover:text-white"><UIcon :name="ICONOS[c.slug] ?? 'i-lucide-sparkles'" class="size-5" /></span>
                        <span>
                          <span class="block font-serif text-[1.35rem] leading-none text-piedra-900">{{ c.titulo }}</span>
                          <span class="mt-1 block text-xs leading-snug text-piedra-500">{{ c.lema }}</span>
                        </span>
                      </NuxtLink>
                    </li>
                    <li class="mt-2 flex flex-wrap gap-2 border-t border-default px-3 pt-4">
                      <NuxtLink v-for="x in extra" :key="x.to" :to="x.to" class="rounded-md bg-lino px-3.5 py-1.5 text-sm font-medium text-morado-800 transition-colors hover:bg-morado-100" @click="panel = false">{{ x.label }}</NuxtLink>
                    </li>
                  </ul>
                  <div class="relative min-h-[22rem] overflow-hidden rounded-[1.6rem]">
                    <Transition mode="out-in" enter-active-class="transition duration-500" enter-from-class="opacity-0 scale-105" leave-active-class="transition duration-200" leave-to-class="opacity-0">
                      <div :key="vista" class="absolute inset-0"><Foto :nombre="categorias[vista]!.foto" alt="" sizes="20rem" /></div>
                    </Transition>
                    <div class="absolute inset-0 bg-gradient-to-t from-morado-950/80 via-morado-950/10 to-transparent" />
                    <NuxtLink v-if="vigente" to="/promociones" class="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-lg bg-white/90 p-3 transition-transform hover:-translate-y-0.5" @click="panel = false">
                      <span class="text-xs leading-snug text-piedra-600"><span class="block font-semibold text-morado-900">{{ campana.titulo }}</span>Válidas hasta el 30 de diciembre</span>
                    </NuxtLink>
                  </div>
                </div>
              </div>
            </Transition>
          </div>
        </nav>

        <div class="flex items-center gap-1.5">
          <a :href="clinica.redes.instagram" target="_blank" rel="noopener" aria-label="Instagram" class="hidden size-11 items-center justify-center rounded-full text-morado-700 transition-colors hover:bg-morado-50 xl:flex"><UIcon name="i-lucide-instagram" class="size-[1.15rem]" /></a>
          <a :href="whatsapp" target="_blank" rel="noopener" class="boton boton-dorado hidden min-h-11 px-5 text-sm sm:inline-flex">
            Agendar cita
          </a>
          <a :href="whatsapp" target="_blank" rel="noopener" aria-label="Agendar cita por WhatsApp" class="flex size-10 items-center justify-center rounded-md bg-cobre-500 text-[#221A12] transition-colors active:bg-cobre-600 sm:hidden">
            <UIcon name="i-simple-icons-whatsapp" class="size-[1.05rem]" />
          </a>
          <button
            type="button"
            class="relative z-10 flex size-10 items-center justify-center rounded-md border transition-colors lg:hidden"
            :class="abierto ? 'border-morado-700 bg-morado-700 text-marfil' : 'border-morado-700/20 text-morado-800'"
            :aria-expanded="abierto"
            aria-controls="menu-movil"
            :aria-label="abierto ? 'Cerrar menú' : 'Abrir menú'"
            @click="abierto = !abierto"
          >
            <span class="relative block h-3 w-[1.15rem]">
              <span class="absolute left-0 top-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-500" :class="{ 'translate-y-[5.25px] rotate-45': abierto }" />
              <span class="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 rounded-full bg-current transition-opacity duration-300" :class="{ 'opacity-0': abierto }" />
              <span class="absolute bottom-0 left-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-500" :class="{ '-translate-y-[5.25px] -rotate-45': abierto }" />
            </span>
          </button>
        </div>
      </div>
    </div>

    <!-- Menú móvil -->
    <Transition enter-active-class="transition duration-500 ease-(--ease-salida)" enter-from-class="opacity-0 translate-y-4" leave-active-class="transition duration-300" leave-to-class="opacity-0">
      <div v-if="abierto" id="menu-movil" class="fixed inset-x-0 bottom-0 top-[4.25rem] overflow-y-auto border-t border-default bg-marfil lg:hidden">
        <nav aria-label="Menú" class="flex min-h-full flex-col px-5 pb-6 pt-4">
          <NuxtLink v-if="vigente" to="/promociones" class="entrada degradado-marca flex items-center gap-3 rounded-lg px-4 py-3.5 text-marfil" @click="cerrar">
            <span class="min-w-0 text-[0.8125rem] leading-snug text-marfil/75"><span class="block text-sm font-semibold text-marfil">{{ campana.titulo }}</span>Válidas hasta el 30 de diciembre</span>
            <UIcon name="i-lucide-arrow-right" class="ml-auto size-4 shrink-0" />
          </NuxtLink>
          <ul class="mt-3">
            <li v-for="(h, i) in enlacesMovil" :key="h.to" class="entrada border-b border-default" :style="{ '--retraso': `${40 + i * 35}ms` }">
              <NuxtLink :to="h.to" class="group flex items-center gap-4 py-3.5" :class="enSeccion(h.to) || (h.to === '/' && route.path === '/') ? 'text-morado-700' : 'text-piedra-900'" @click="cerrar">
                <span class="font-serif text-[1.7rem] leading-none">{{ h.label }}</span>
                <UIcon name="i-lucide-arrow-up-right" class="ml-auto size-4 shrink-0 text-morado-400 transition-transform group-active:translate-x-0.5" />
              </NuxtLink>
            </li>
          </ul>
          <div class="mt-auto pt-8">
            <a :href="whatsapp" target="_blank" rel="noopener" class="boton boton-dorado w-full">
              <UIcon name="i-simple-icons-whatsapp" class="size-4" /> Agendar cita por WhatsApp
            </a>
            <div class="mt-4 flex items-center justify-between gap-3 text-sm text-piedra-600">
              <a :href="enlaceTelefono(clinica.contacto.telefonos[0])" class="enlace">Tel. {{ clinica.contacto.telefonos[0] }}</a>
              <span class="flex gap-2">
                <a :href="clinica.redes.instagram" target="_blank" rel="noopener" aria-label="Instagram" class="flex size-10 items-center justify-center rounded-md border border-default text-morado-700"><UIcon name="i-lucide-instagram" class="size-4" /></a>
                <a :href="clinica.redes.facebook" target="_blank" rel="noopener" aria-label="Facebook" class="flex size-10 items-center justify-center rounded-md border border-default text-morado-700"><UIcon name="i-lucide-facebook" class="size-4" /></a>
              </span>
            </div>
          </div>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
import { clinica, enlaceTelefono, enlaceWhatsapp } from '~/data/clinica'
import { navegacion, type EnlaceNav } from '~/data/navegacion'
import { categorias } from '~/data/servicios'

const route = useRoute()
const whatsapp = enlaceWhatsapp()
const { vigente, promociones, campana } = usePromociones()
const anuncio = computed(() => `${campana.titulo}: ${promociones.length} tratamientos con precio especial hasta el 30 de diciembre`)

const ICONOS: Record<string, string> = {
  'dermatologia-medica': 'i-lucide-stethoscope',
  'dermatologia-cosmetica': 'i-lucide-sparkles',
  'dermatologia-laser': 'i-lucide-zap',
  'farmacia-dermatologica': 'i-lucide-shopping-bag',
}
const extra = [
  { label: 'Cómo funciona cada tratamiento', to: '/procedimientos' },
  { label: 'Tecnología', to: '/tecnologia' },
  { label: 'Instalaciones', to: '/instalaciones' },
]
const vista = ref(0)

// Mientras haya campaña vigente se añade «Promociones» antes de «Contacto».
const nav = computed<EnlaceNav[]>(() => vigente.value
  ? [...navegacion.slice(0, -1), { label: 'Promociones', to: '/promociones' }, navegacion.at(-1)!]
  : navegacion)
const enlacesMovil = computed(() => [{ label: 'Inicio', to: '/' }, ...nav.value, { label: 'Instalaciones', to: '/instalaciones' }, { label: 'Tecnología', to: '/tecnologia' }]
  .map(e => ({ label: e.label, to: e.to })))

const enSeccion = (to: string) => to !== '/' && (route.path === to || route.path.startsWith(`${to}/`))

// Panel de servicios: se abre al pasar el cursor (con un breve margen para cruzar el hueco)
// o con clic/teclado; Escape lo cierra.
const panel = ref(false)
let temporizador: ReturnType<typeof setTimeout> | undefined
let abiertoAl = 0
function abrirPanel() {
  clearTimeout(temporizador)
  if (!panel.value) abiertoAl = Date.now()
  panel.value = true
}
// El cursor ya lo abrió al entrar: el clic que sigue no debe cerrarlo.
function alternarPanel() {
  if (panel.value && Date.now() - abiertoAl < 600) return
  panel.value = !panel.value
}
function cerrarPanel() {
  temporizador = setTimeout(() => { panel.value = false }, 160)
}

// Menú móvil
const abierto = ref(false)
function cerrar() {
  abierto.value = false
}
watch(() => route.fullPath, () => {
  abierto.value = false
  panel.value = false
})
watch(abierto, (v) => {
  if (import.meta.client) document.documentElement.style.overflow = v ? 'hidden' : ''
})

function alTeclear(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    abierto.value = false
    panel.value = false
  }
}

// Cápsula más compacta tras desplazarse
const solido = ref(false)
function alDesplazar() {
  solido.value = window.scrollY > 24
}
onMounted(() => {
  alDesplazar()
  window.addEventListener('scroll', alDesplazar, { passive: true })
  window.addEventListener('keydown', alTeclear)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', alDesplazar)
  window.removeEventListener('keydown', alTeclear)
  document.documentElement.style.overflow = ''
})
</script>

<style scoped>
/* Navegación: texto con filete inferior para la sección activa, sin cápsulas. */
.item { position: relative; display: inline-flex; align-items: center; gap: .35rem; white-space: nowrap; padding: .6rem .8rem; font-size: .9rem; font-weight: 500; color: var(--color-piedra-700); transition: color .25s; }
.item::after { content: ''; position: absolute; left: .8rem; right: .8rem; bottom: .2rem; height: 1px; background: currentColor; transform: scaleX(0); transform-origin: left; transition: transform .35s var(--ease-salida); }
.item:hover { color: var(--color-morado-700); }
.item:hover::after, .item.activo::after { transform: scaleX(1); }
.item.activo { color: var(--color-morado-700); }
@media (min-width: 1280px) { .item { padding: .6rem 1rem; } .item::after { left: 1rem; right: 1rem; } }
/* Cinta del aviso en celular */
.cinta-pista { animation: cinta 22s linear infinite; }
@keyframes cinta { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) { .cinta-pista { animation: none; } }
</style>
