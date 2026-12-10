<!-- Explorador de procedimientos: filtros por preocupación, área, tipo de energía y capa de la
     piel (esquema interactivo), búsqueda y panel con la explicación de cada procedimiento.
     El procedimiento abierto se refleja en la URL (?p=slug) para poder compartirlo. -->
<template>
  <div>
    <!-- Portada -->
    <section class="mx-auto max-w-(--ui-container) px-5 pb-16 pt-32 sm:px-8 sm:pt-40 lg:px-12 2xl:px-20">
      <nav aria-label="Ruta" class="text-[0.8125rem] font-medium text-piedra-500">
        <NuxtLink to="/" class="enlace">Inicio</NuxtLink><span class="mx-2">/</span><span class="text-piedra-800">Procedimientos</span>
      </nav>
      <div class="mt-10 grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <p class="antetitulo entrada">Procedimientos</p>
          <h1 class="titular entrada mt-6 text-6xl sm:text-7xl lg:text-[5.5rem]" style="animation-delay: 80ms">
            Cómo funciona <em>cada tratamiento.</em>
          </h1>
          <p class="lectura entrada mt-8 max-w-lg" style="animation-delay: 160ms">
            En qué se basa cada procedimiento, hasta qué capa de la piel llega y cómo es una sesión. Filtra por lo que te gustaría tratar o toca una capa del esquema.
          </p>
        </div>
        <div class="entrada bg-lino p-5 sm:p-8" style="animation-delay: 240ms">
          <div class="flex items-baseline justify-between gap-4">
            <p class="text-[0.8125rem] font-medium text-piedra-700">Explora por capa</p>
            <button v-if="capa" type="button" class="enlace text-xs text-piedra-600" @click="capa = null">Ver todas</button>
          </div>
          <SitioCapasPiel class="mt-4" interactiva :seleccion="capa" :activas="capa ? [capa] : []" @elegir="c => capa = capa === c ? null : c" />
          <p class="mt-3 min-h-10 text-sm leading-snug text-piedra-600" aria-live="polite">
            <template v-if="capa"><span class="font-semibold text-piedra-800">{{ capas[capa].label }}.</span> {{ capas[capa].texto }}</template>
            <template v-else>Toca una capa para ver qué procedimientos actúan en ella.</template>
          </p>
        </div>
      </div>
    </section>

    <!-- Filtros -->
    <section class="sticky top-(--ui-header-height) z-30 overflow-x-clip border-y border-default bg-marfil">
      <div class="mx-auto max-w-(--ui-container) px-5 py-4 sm:px-8 lg:px-12 2xl:px-20">
        <div class="flex min-w-0 flex-col gap-3 lg:flex-row lg:items-center lg:gap-6 [&>*]:min-w-0">
          <label class="relative flex-1 lg:max-w-xs">
            <span class="sr-only">Buscar procedimiento</span>
            <UIcon name="i-lucide-search" class="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-piedra-500" />
            <input v-model="busqueda" type="search" placeholder="Buscar: láser, manchas, colágeno…" class="h-11 w-full rounded-md border border-default bg-white/60 pl-11 pr-4 text-sm text-piedra-900 outline-none transition-colors placeholder:text-piedra-400 focus:border-piedra-700">
          </label>
          <div class="desliza -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0 lg:pb-0" role="group" aria-label="Área">
            <button v-for="a in areas" :key="a.slug" type="button" class="chip" :class="{ activo: area === a.slug }" :aria-pressed="area === a.slug" @click="area = area === a.slug ? null : a.slug">{{ a.titulo }}</button>
          </div>
          <div class="desliza -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0 lg:ml-auto lg:pb-0" role="group" aria-label="Tipo de energía">
            <button v-for="(v, k) in principiosUsados" :key="k" type="button" class="chip icono" :class="{ activo: principio === k }" :aria-pressed="principio === k" :title="v.label" @click="principio = principio === k ? null : k">
              <UIcon :name="v.icono" class="size-4" /><span class="sr-only lg:not-sr-only xl:inline">{{ v.label }}</span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-(--ui-container) px-5 py-14 sm:px-8 lg:px-12 2xl:px-20 lg:py-20">
      <div class="grid gap-12 lg:grid-cols-[15rem_1fr] lg:gap-16 [&>*]:min-w-0">
        <!-- Preocupaciones -->
        <aside>
          <p class="text-[0.8125rem] font-medium text-piedra-500">¿Qué te gustaría tratar?</p>
          <ul class="mt-5 flex flex-wrap gap-2 lg:flex-col lg:gap-0 lg:border-t lg:border-default">
            <li v-for="(label, k) in preocupaciones" :key="k" class="lg:border-b lg:border-default">
              <button type="button" class="preocupacion" :class="{ activo: preocupacion === k }" :aria-pressed="preocupacion === k" @click="preocupacion = preocupacion === k ? null : k">
                <span>{{ label }}</span>
                <span class="text-xs tabular-nums text-piedra-400">{{ cuenta(k) }}</span>
              </button>
            </li>
          </ul>
        </aside>

        <div>
          <div class="flex flex-wrap items-baseline justify-between gap-4">
            <p class="text-sm text-piedra-600" aria-live="polite">
              <span class="font-serif text-3xl text-piedra-900">{{ lista.length }}</span>
              {{ lista.length === 1 ? 'procedimiento' : 'procedimientos' }}
              <template v-if="hayFiltros"> con los filtros elegidos</template>
            </p>
            <button v-if="hayFiltros" type="button" class="inline-flex items-center gap-2 text-[0.8125rem] font-medium text-piedra-700" @click="limpiar">
              <UIcon name="i-lucide-x" class="size-3.5" /><span class="enlace">Limpiar filtros</span>
            </button>
          </div>

          <TransitionGroup tag="ul" name="tarjeta" class="relative mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            <li v-for="p in lista" :key="p.slug">
              <button type="button" class="tarjeta group" :aria-label="`${p.nombre}: ver cómo funciona`" @click="abrir(p.slug)">
                <span class="flex items-center justify-between gap-3">
                  <span class="flex items-center gap-2 text-xs font-medium text-piedra-500">
                    <span class="flex size-8 items-center justify-center rounded-full bg-lino text-morado-500 transition-colors duration-500 group-hover:bg-morado-700 group-hover:text-marfil"><UIcon :name="principios[p.principio].icono" class="size-4" /></span>
                    {{ principios[p.principio].label }}
                  </span>
                  <span v-if="de(p.slug)" class="rounded-sm bg-cobre-500 px-2 py-0.5 text-xs font-medium text-[#221A12]">Promo</span>
                </span>
                <span class="mt-5 block font-serif text-[1.55rem] leading-[1.1] text-piedra-900 sm:mt-6 sm:text-[1.9rem] sm:leading-[1.05]">{{ p.nombre }}</span>
                <span v-if="p.tecnologia" class="mt-2 block text-xs font-medium text-morado-500">{{ p.tecnologia }}</span>
                <span class="mt-4 block text-[14.5px] leading-relaxed text-piedra-600">{{ p.base }}</span>
                <!-- Profundidad -->
                <span class="mt-6 block">
                  <span class="flex gap-1" aria-hidden="true">
                    <span v-for="c in ORDEN" :key="c" class="h-1.5 flex-1 rounded-full transition-colors duration-500" :class="p.capas.includes(c) ? 'bg-cobre-400' : 'bg-arena/70'" />
                  </span>
                  <span class="mt-2 flex justify-between text-xs text-piedra-400">
                    <span>Superficie</span><span class="sr-only">Actúa en: {{ p.capas.map(c => capas[c].label).join(', ') }}</span><span>Profundo</span>
                  </span>
                </span>
                <span class="mt-6 flex items-center gap-2 text-[0.8125rem] font-medium text-piedra-900">
                  <span class="enlace">Cómo funciona</span>
                  <UIcon name="i-lucide-arrow-right" class="size-3.5 transition-transform duration-500 group-hover:translate-x-1" />
                </span>
              </button>
            </li>
          </TransitionGroup>

          <div v-if="!lista.length" class="mt-8 bg-lino p-10 text-center">
            <p class="font-serif text-3xl text-piedra-900">Sin resultados</p>
            <p class="mt-3 text-sm text-piedra-600">Prueba con otra combinación o pregúntanos directamente.</p>
            <button type="button" class="boton boton-linea mt-6" @click="limpiar">Limpiar filtros</button>
          </div>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-(--ui-container) px-5 pb-24 sm:px-8 lg:px-12 2xl:px-20">
      <aside class="flex gap-5 bg-lino p-6 sm:p-8">
        <UIcon name="i-lucide-info" class="mt-0.5 size-5 shrink-0 text-morado-500" />
        <p class="text-sm leading-relaxed text-piedra-700">
          Información general con fines de divulgación; no sustituye una consulta médica. La indicación de cada procedimiento, el número de sesiones y los resultados dependen de la valoración dermatológica individual. Los nombres de equipos y productos son marcas de sus fabricantes.
        </p>
      </aside>
    </section>

    <SitioDetalleProcedimiento v-model:abierto="abierto" :p="actual" @mover="mover" />
  </div>
</template>

<script setup lang="ts">
import { capas, preocupaciones, principios, procedimientos, type Capa, type Preocupacion, type Principio } from '~/data/procedimientos'
import { categorias } from '~/data/servicios'

const ORDEN: Capa[] = ['epidermis', 'dermis', 'hipodermis', 'musculo']
const areas = categorias.filter(c => procedimientos.some(p => p.area === c.slug))
const principiosUsados = Object.fromEntries(
  Object.entries(principios).filter(([k]) => procedimientos.some(p => p.principio === k)),
) as typeof principios

const route = useRoute()
const router = useRouter()
const { de } = usePromociones()

const busqueda = ref('')
const area = ref<string | null>(null)
const principio = ref<Principio | null>(null)
const preocupacion = ref<Preocupacion | null>(null)
const capa = ref<Capa | null>(null)

const normal = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const indice = procedimientos.map(p => ({ p, texto: normal([p.nombre, p.tecnologia, p.base, ...p.como, ...p.indicaciones, ...p.preocupaciones.map(k => preocupaciones[k])].join(' ')) }))

const lista = computed(() => {
  const q = normal(busqueda.value.trim())
  return indice.filter(({ p, texto }) =>
    (!q || q.split(/\s+/).every(w => texto.includes(w)))
    && (!area.value || p.area === area.value)
    && (!principio.value || p.principio === principio.value)
    && (!preocupacion.value || p.preocupaciones.includes(preocupacion.value))
    && (!capa.value || p.capas.includes(capa.value)),
  ).map(x => x.p)
})
const cuenta = (k: Preocupacion) => procedimientos.filter(p => p.preocupaciones.includes(k)).length
const hayFiltros = computed(() => !!(busqueda.value || area.value || principio.value || preocupacion.value || capa.value))
function limpiar() { busqueda.value = ''; area.value = null; principio.value = null; preocupacion.value = null; capa.value = null }

// Panel de detalle, sincronizado con ?p=
const seleccion = ref<string | null>(null)
const abierto = computed({
  get: () => !!seleccion.value,
  set: (v) => { if (!v) seleccion.value = null },
})
const actual = computed(() => procedimientos.find(p => p.slug === seleccion.value))
const abrir = (slug: string) => { seleccion.value = slug }
function mover(paso: number) {
  const base = lista.value.some(p => p.slug === seleccion.value) ? lista.value : procedimientos
  const i = base.findIndex(p => p.slug === seleccion.value)
  seleccion.value = base[(i + paso + base.length) % base.length]!.slug
}
watch(seleccion, (p) => {
  router.replace({ query: { ...route.query, p: p ?? undefined } })
})
onMounted(() => {
  const p = route.query.p, c = route.query.c
  if (typeof c === 'string' && c in preocupaciones) preocupacion.value = c as Preocupacion
  if (typeof p === 'string' && procedimientos.some(x => x.slug === p)) seleccion.value = p
})

useCompartir({
  titulo: 'Procedimientos dermatológicos: cómo funcionan',
  descripcion: 'En qué se basa cada procedimiento de Dermathelia: láser, luz pulsada, radiofrecuencia, HIFU, toxina botulínica, rellenos, peelings, micropunción y más, con un esquema de las capas de la piel.',
})
</script>

<style scoped>
.chip { display: inline-flex; flex-shrink: 0; align-items: center; gap: .5rem; height: 2.5rem; padding: 0 1rem; border-radius: 9999px; border: 1px solid var(--ui-border); font-size: .8125rem; white-space: nowrap; color: var(--color-piedra-700); transition: background-color .35s, color .35s, border-color .35s; }
.chip.icono { padding: 0 .85rem; }
.chip:hover { border-color: var(--color-piedra-700); color: var(--color-piedra-900); }
.chip.activo { background: var(--color-piedra-900); border-color: var(--color-piedra-900); color: var(--color-marfil); }

.preocupacion { display: flex; width: 100%; align-items: baseline; justify-content: space-between; gap: 1rem; border-radius: 9999px; border: 1px solid var(--ui-border); padding: .5rem 1rem; font-size: .875rem; color: var(--color-piedra-600); text-align: left; transition: color .3s, background-color .3s, padding .4s var(--ease-salida); }
.preocupacion.activo { background: var(--color-piedra-900); color: var(--color-marfil); border-color: var(--color-piedra-900); }
@media (min-width: 1024px) {
  .preocupacion { border: 0; border-radius: 0; padding: .9rem 0; }
  .preocupacion:hover { color: var(--color-piedra-900); padding-left: .4rem; }
  .preocupacion.activo { background: transparent; color: var(--color-cobre-600); padding-left: .4rem; }
}

.tarjeta { display: flex; height: 100%; width: 100%; flex-direction: column; text-align: left; background: #fff; background: color-mix(in oklab, white 55%, var(--color-marfil)); border: 1px solid var(--ui-border); padding: 1.75rem; transition: border-color .5s, transform .6s var(--ease-salida), box-shadow .6s var(--ease-salida); }
.tarjeta:hover { border-color: var(--color-arena); transform: translateY(-4px); box-shadow: 0 24px 40px -28px rgb(60 45 35 / .35); }
.tarjeta > span:last-child { margin-top: auto; padding-top: 1.5rem; }

.tarjeta-move, .tarjeta-enter-active, .tarjeta-leave-active { transition: opacity .45s var(--ease-salida), transform .55s var(--ease-salida); }
.tarjeta-enter-from, .tarjeta-leave-to { opacity: 0; transform: translateY(14px) scale(.98); }
.tarjeta-leave-active { display: none; }

@media (prefers-reduced-motion: reduce) {
  .tarjeta, .tarjeta-move, .tarjeta-enter-active, .tarjeta-leave-active { transition: none; }
}
</style>
