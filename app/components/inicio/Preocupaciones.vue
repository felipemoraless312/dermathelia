<!-- «¿Qué te preocupa?»: de la necesidad a la solución. A la izquierda, las preocupaciones más
     frecuentes; a la derecha, los tratamientos de la clínica que la atienden (datos de
     data/procedimientos.ts) y, cuando aplica, la línea de la farmacia que la complementa.
     Avanza solo mientras está en pantalla; al elegir una preocupación se queda en ella. -->
<template>
  <section ref="seccion" class="fondo relative overflow-hidden py-20 text-marfil sm:py-28" aria-labelledby="preocupa-titulo">
    <div class="mx-auto grid max-w-(--ui-container) gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12 2xl:px-20">
      <div class="lg:col-span-5">
        <p class="text-[0.9375rem] text-cobre-200">De la necesidad a la solución</p>
        <h2 id="preocupa-titulo" class="mt-5 font-serif text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">¿Qué te preocupa de tu piel?</h2>
        <ul class="mt-10 border-t border-white/15" role="tablist" aria-label="Preocupaciones">
          <li v-for="(p, k) in lista" :key="p.c" class="border-b border-white/15">
            <button
              :id="`preocupa-${p.c}`" type="button" role="tab" :aria-selected="k === i" :aria-controls="`preocupa-panel`"
              class="group relative flex w-full items-center justify-between gap-4 py-4 text-left transition-colors duration-300"
              :class="k === i ? 'text-marfil' : 'text-marfil/60 hover:text-marfil'"
              @click="elegir(k)"
            >
              <span class="font-serif text-[1.6rem] leading-tight sm:text-[1.85rem]">{{ p.label }}</span>
              <span class="text-sm tabular-nums text-marfil/60">{{ p.procs.length }}</span>
              <span v-if="k === i" class="absolute bottom-[-1px] left-0 h-px bg-cobre-300" :class="auto ? 'barra' : 'w-full'" :style="auto ? { animationDuration: `${DURACION}ms` } : undefined" />
            </button>
          </li>
        </ul>
      </div>

      <div id="preocupa-panel" role="tabpanel" :aria-labelledby="`preocupa-${actual.c}`" class="lg:col-span-6 lg:col-start-7">
        <Transition mode="out-in" enter-active-class="transition duration-600 ease-(--ease-salida)" enter-from-class="opacity-0 translate-y-4" leave-active-class="transition duration-200" leave-to-class="opacity-0">
          <div :key="actual.c">
            <div class="relative aspect-[16/11] overflow-hidden rounded-lg">
              <Foto :nombre="actual.foto" :alt="`Ilustración de ${actual.procs[0]?.nombre.toLowerCase() ?? 'tratamiento'}`" sizes="(min-width: 1024px) 44rem, 92vw" class="lento" />
              <span class="absolute inset-0 bg-gradient-to-t from-morado-950/70 via-transparent to-transparent" aria-hidden="true" />
              <p class="absolute bottom-5 left-6 right-6 font-serif text-3xl leading-tight sm:text-4xl">{{ actual.label }}</p>
            </div>
            <p class="mt-8 text-[0.9375rem] text-cobre-200">Cómo podemos tratarlo</p>
            <ul class="mt-3 divide-y divide-white/10">
              <li v-for="pr in actual.procs.slice(0, 5)" :key="pr.slug">
                <NuxtLink :to="`/procedimientos?p=${pr.slug}`" class="group flex items-baseline justify-between gap-6 py-3.5">
                  <span>
                    <span class="font-medium">{{ pr.nombre }}</span>
                    <span class="mt-0.5 block text-sm leading-relaxed text-marfil/65">{{ pr.base }}</span>
                  </span>
                  <UIcon name="i-lucide-arrow-right" class="size-4 shrink-0 translate-y-1 text-marfil/60 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-marfil" />
                </NuxtLink>
              </li>
            </ul>
            <p v-if="actual.linea" class="mt-5 text-sm text-marfil/70">En la farmacia: productos de {{ actual.linea.toLowerCase() }} para continuar el cuidado en casa.</p>
            <div class="mt-8 flex flex-wrap gap-3">
              <a :href="enlaceWhatsapp(`Hola, me gustaría una valoración para ${actual.label.toLowerCase()}.`)" target="_blank" rel="noopener" class="boton boton-dorado">
                <UIcon name="i-simple-icons-whatsapp" class="size-4" /> Agendar valoración
              </a>
              <NuxtLink :to="`/procedimientos?c=${actual.c}`" class="boton border border-white/30 text-marfil hover:bg-white/10">Ver todas las opciones</NuxtLink>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { preocupaciones, procedimientos, type Preocupacion } from '~/data/procedimientos'
import { enlaceWhatsapp } from '~/data/clinica'

const ORDEN: Preocupacion[] = ['manchas', 'acne', 'arrugas', 'flacidez', 'luminosidad', 'vello', 'lunares']
const LINEA: Partial<Record<Preocupacion, string>> = {
  manchas: 'Manchas', acne: 'Acné y piel grasa', arrugas: 'Sueros y antiedad', luminosidad: 'Sueros y antiedad', cabello: 'Cabello y cuero cabelludo',
}
const lista = ORDEN.map((c) => {
  const procs = procedimientos.filter(p => p.preocupaciones.includes(c))
  return { c, label: preocupaciones[c], procs, foto: procs.find(p => p.foto)?.foto ?? 'piel-luz', linea: LINEA[c] }
}).filter(p => p.procs.length)

const DURACION = 6000
const i = ref(0)
const actual = computed(() => lista[i.value]!)
const auto = ref(true)
const seccion = ref<HTMLElement>()
let reloj: ReturnType<typeof setInterval> | undefined
let obs: IntersectionObserver | undefined

function elegir(k: number) {
  i.value = k
  auto.value = false
  detener()
  // En móvil el panel queda debajo de la lista: se acerca para que se vea el cambio.
  if (innerWidth < 1024) nextTick(() => document.getElementById('preocupa-panel')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }))
}
function detener() { if (reloj) clearInterval(reloj); reloj = undefined }
function iniciar() {
  detener()
  if (!auto.value) return
  reloj = setInterval(() => { i.value = (i.value + 1) % lista.length }, DURACION)
}
onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { auto.value = false; return }
  obs = new IntersectionObserver(([e]) => (e?.isIntersecting ? iniciar() : detener()), { threshold: 0.35 })
  if (seccion.value) obs.observe(seccion.value)
})
onBeforeUnmount(() => { detener(); obs?.disconnect() })
</script>

<style scoped>
/* Degradado de la marca: ciruela profunda que se aclara hacia malva y un toque rosado. */
.fondo {
  background:
    radial-gradient(60% 70% at 100% 0%, rgb(156 120 135 / .45), transparent 70%),
    linear-gradient(135deg, #2F2437 0%, #51415F 55%, #6C5C79 100%);
}
.barra { width: 0; animation: llenar linear forwards; }
@keyframes llenar { to { width: 100%; } }
.lento :deep(img) { animation: acercar 9s ease-out both; }
@keyframes acercar { from { transform: scale(1.08); } to { transform: scale(1); } }
@media (prefers-reduced-motion: reduce) { .lento :deep(img) { animation: none; } }
</style>
