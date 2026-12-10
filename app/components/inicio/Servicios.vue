<!-- Catálogo de tratamientos por pestañas (faciales, inyectables, láser y aparatología,
     médica). Tarjetas con fotografía ilustrativa o, si no la hay, una tarjeta ilustrada con el
     tipo de energía; insignia de promoción cuando aplica. -->
<template>
  <section class="relative isolate overflow-hidden degradado-suave py-24 sm:py-32">
    <div class="mx-auto max-w-(--ui-container) px-5 sm:px-8 lg:px-12 2xl:px-20">
      <div class="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div>
          <p v-revelar class="antetitulo">Tratamientos</p>
          <h2 v-revelar="80" class="titular mt-6 text-[2.5rem] sm:text-6xl lg:text-7xl">
            Elige lo que tu piel <em>necesita</em>
          </h2>
        </div>
        <NuxtLink v-revelar="140" to="/procedimientos" class="group inline-flex items-center gap-2 text-[12px] font-medium text-morado-800">
          <span class="enlace">Ver todos y cómo funcionan</span><UIcon name="i-lucide-arrow-right" class="size-4 transition-transform group-hover:translate-x-1" />
        </NuxtLink>
      </div>

      <!-- Pestañas -->
      <div v-revelar="120" class="-mx-5 mt-12 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0 [scrollbar-width:none]">
        <div role="tablist" aria-label="Tipo de tratamiento" class="inline-flex gap-6 border-b sm:gap-8 border-default">
          <button
            v-for="(t, k) in pestanas"
            :id="`pestana-${t.id}`"
            :key="t.id"
            type="button"
            role="tab"
            :aria-selected="k === activa"
            :aria-controls="`panel-${t.id}`"
            class="relative -mb-px flex items-center gap-2 whitespace-nowrap border-b py-3 text-[0.9375rem] font-medium transition-colors duration-300"
            :class="k === activa ? 'border-morado-700 text-morado-800' : 'border-transparent text-piedra-500 hover:text-morado-800'"
            @click="activa = k"
          >
            <span class="sm:hidden">{{ t.corto }}</span><span class="hidden sm:inline">{{ t.titulo }}</span>
          </button>
        </div>
      </div>

      <Transition mode="out-in" enter-active-class="transition duration-500 ease-(--ease-salida)" enter-from-class="opacity-0 translate-y-3" leave-active-class="transition duration-200" leave-to-class="opacity-0">
        <ul :id="`panel-${pestanas[activa]!.id}`" :key="activa" role="tabpanel" :aria-labelledby="`pestana-${pestanas[activa]!.id}`" class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="(p, k) in lista" :key="p.slug" :class="k === 0 && p.foto ? 'sm:col-span-2 sm:row-span-2' : ''">
            <article class="suave suave-hover group relative flex h-full flex-col overflow-hidden" :class="k === 0 && p.foto ? 'min-h-[30rem]' : ''">
              <!-- Sin foto: arcos de línea (motivo de la marca) en la esquina -->
              <svg v-if="!p.foto" aria-hidden="true" viewBox="0 0 100 125" fill="none" class="pointer-events-none absolute -bottom-3 right-16 hidden sm:block h-40 w-32 text-morado-100 transition-[color,transform] duration-700 ease-(--ease-salida) group-hover:-translate-y-1 group-hover:text-cobre-200"><path d="M4 125V50a46 46 0 0 1 92 0v75" stroke="currentColor" /><path d="M20 125V54a30 30 0 0 1 60 0v71" stroke="currentColor" /><path d="M36 125V58a14 14 0 0 1 28 0v67" stroke="currentColor" /></svg>
              <!-- Con foto -->
              <div v-if="p.foto" class="overflow-hidden" :class="k === 0 ? 'absolute inset-0' : 'relative aspect-[4/3]'">
                <Foto :nombre="p.foto" :alt="`Ilustración de ${p.nombre.toLowerCase()}`" :sizes="k === 0 ? '(min-width: 1024px) 42rem, 92vw' : '(min-width: 1024px) 20rem, 46vw'" class="transition-transform duration-[1.4s] ease-(--ease-salida) group-hover:scale-[1.05]" />
                <div v-if="k === 0" class="absolute inset-0 bg-gradient-to-t from-morado-950/85 via-morado-950/20 to-transparent" />
              </div>

              <div class="relative flex flex-1 flex-col p-6" :class="k === 0 && p.foto ? 'mt-auto flex-none text-marfil' : ''">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="text-xs" :class="k === 0 && p.foto ? 'text-marfil/80' : 'text-piedra-500'">{{ principios[p.principio].label }}</span>
                  <span v-if="de(p.slug)" class="rounded-sm bg-cobre-500 px-2 py-0.5 text-xs font-medium text-[#221A12]">Promo {{ de(p.slug)!.oferta }}</span>
                </div>
                <h3 class="mt-4 font-serif leading-[1.05]" :class="k === 0 && p.foto ? 'text-[2.6rem] text-marfil' : 'text-[1.7rem] text-piedra-900'">{{ p.nombre }}</h3>
                <p class="mt-2 text-sm leading-relaxed" :class="k === 0 && p.foto ? 'max-w-md text-marfil/80' : 'text-piedra-600'">{{ p.base }}</p>
                <div class="mt-auto flex items-center justify-between gap-3 pt-6">
                  <NuxtLink :to="`/procedimientos?p=${p.slug}`" class="text-sm font-medium" :class="k === 0 && p.foto ? 'text-marfil' : 'text-morado-700'">
                    <span class="enlace">Cómo funciona</span>
                  </NuxtLink>
                  <a :href="enlaceWhatsapp(`Hola, me gustaría agendar: ${p.nombre}.`)" target="_blank" rel="noopener" class="flex size-10 items-center justify-center rounded-md border transition-colors" :class="k === 0 && p.foto ? 'border-white/40 text-marfil hover:bg-white/10' : 'border-default bg-white text-morado-700 hover:border-morado-700'" :aria-label="`Agendar ${p.nombre} por WhatsApp`">
                    <UIcon name="i-simple-icons-whatsapp" class="size-4" />
                  </a>
                </div>
              </div>
            </article>
          </li>
        </ul>
      </Transition>
    </div>
  </section>
</template>

<script setup lang="ts">
import { enlaceWhatsapp } from '~/data/clinica'
import { principios, procedimientoPorSlug } from '~/data/procedimientos'

const { de } = usePromociones()

const pestanas = [
  { id: 'faciales', titulo: 'Faciales', corto: 'Faciales', icono: 'i-lucide-flower-2', slugs: ['hidraskin', 'peeling-quimico', 'oxygeneo', 'hollywood-peel', 'limpieza-facial', 'microdermoabrasion', 'micropuncion'] },
  { id: 'inyectables', titulo: 'Inyectables', corto: 'Inyectables', icono: 'i-lucide-syringe', slugs: ['toxina-botulinica', 'rellenos', 'bioestimuladores', 'revitalizadores', 'enzimas', 'factores-crecimiento', 'fcells'] },
  { id: 'laser', titulo: 'Láser y aparatología', corto: 'Láser', icono: 'i-lucide-zap', slugs: ['depilacion-laser', 'laser-co2', 'radiofrecuencia', 'hifu', 'ipl', 'electroporacion', 'mesojet'] },
  { id: 'medica', titulo: 'Dermatología médica', corto: 'Médica', icono: 'i-lucide-stethoscope', slugs: ['fotofinder', 'skin-vision', 'cirugia-dermatologica', 'crioterapia', 'electrocirugia', 'micologia'] },
]
const activa = ref(0)
// Una tarjeta grande (2×2) y cuatro pequeñas llenan la rejilla de 4 columnas sin huecos.
const lista = computed(() => {
  const todos = pestanas[activa.value]!.slugs.map(s => procedimientoPorSlug(s)!).filter(Boolean)
  return todos.slice(0, todos[0]?.foto ? 5 : 8)
})
</script>
