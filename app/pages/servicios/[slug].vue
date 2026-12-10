<!-- Página de un área de servicios, pensada para vender con información verificable:
     portada panorámica, motivos para elegir el área, «¿qué quieres
     mejorar?», tratamientos estrella, promociones vigentes del área, catálogo en tarjetas con
     enlace a «cómo funciona» y a WhatsApp, cómo es la visita, cierre con llamada a la acción. -->
<template>
  <div v-if="categoria">
    <SitioPortadaPanoramica
      :foto="categoria.panorama.foto"
      :alt="categoria.panorama.alt"
      :posicion="categoria.panorama.posicion"
      :antetitulo="categoria.titulo"
      :descripcion="categoria.intro"
      :ruta="[{ label: 'Servicios', to: '/servicios' }, { label: categoria.titulo, to: `/servicios/${categoria.slug}` }]"
      :insignias="insignias"
    >
      <template #titulo>
        {{ categoria.promesa.texto }}
        <span class="firma block">{{ categoria.promesa.firma }}</span>
      </template>
      <a :href="enlaceWhatsapp(`Hola, me gustaría agendar una valoración de ${categoria.titulo.toLowerCase()} en Dermathelia.`)" target="_blank" rel="noopener" class="boton boton-dorado min-h-12 px-7">
        <UIcon name="i-simple-icons-whatsapp" class="size-4" /> Agendar valoración
      </a>
      <a href="#catalogo" class="boton min-h-12 border border-white/30 px-7 text-marfil hover:bg-white/10">
        Ver tratamientos <UIcon name="i-lucide-arrow-down" class="size-4" />
      </a>
    </SitioPortadaPanoramica>

    <!-- Por qué elegirnos -->
    <section class="mx-auto max-w-(--ui-container) px-5 py-20 sm:px-8 sm:py-28 lg:px-12 2xl:px-20">
      <div class="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-start lg:gap-20">
        <div>
          <p v-revelar class="antetitulo">Por qué Dermathelia</p>
          <h2 v-revelar="80" class="titular mt-6 text-[2.5rem] sm:text-6xl">{{ categoria.lema.split('.')[0] }}<em>.</em></h2>
        </div>
        <ul class="grid gap-x-10 sm:grid-cols-3">
          <li v-for="b in categoria.beneficios" :key="b.titulo" class="border-t border-morado-700 pt-6">
            <h3 class="font-serif text-[1.55rem] leading-tight text-piedra-900">{{ b.titulo }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-piedra-600">{{ b.texto }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- ¿Qué quieres mejorar? -->
    <section v-if="necesidades.length" class="relative isolate overflow-hidden degradado-marca py-20 text-marfil sm:py-24">
      <div class="mx-auto max-w-(--ui-container) px-5 sm:px-8 lg:px-12 2xl:px-20">
        <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 v-revelar class="font-serif text-[2.5rem] font-light leading-[0.95] sm:text-6xl">
            ¿Qué te gustaría
            <span class="firma block">mejorar?</span>
          </h2>
          <p v-revelar="80" class="max-w-md text-[15px] leading-relaxed text-marfil/70">Elige lo que te preocupa y te mostramos qué tratamientos pueden ayudarte y cómo funcionan.</p>
        </div>
        <ul class="mt-12 grid gap-3 min-[22rem]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          <li v-for="(n, i) in necesidades" :key="n.c" v-revelar="(i % 5) * 60">
            <NuxtLink :to="`/procedimientos?c=${n.c}`" class="group flex h-full flex-col justify-between gap-6 rounded-lg border border-white/10 bg-white/[0.06] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-cobre-300/60 hover:bg-white/[0.12]">
              <span class="font-serif text-[1.2rem] leading-tight hyphens-auto sm:text-[1.45rem]">{{ n.label }}</span>
              <span class="flex items-center justify-between text-[0.8125rem] font-medium text-cobre-300">
                {{ n.total }} {{ n.total === 1 ? 'opción' : 'opciones' }}
                <UIcon name="i-lucide-arrow-up-right" class="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <!-- Tratamientos estrella -->
    <section v-if="categoria.destacados.length" class="mx-auto max-w-(--ui-container) px-5 py-20 sm:px-8 sm:py-28 lg:px-12 2xl:px-20">
      <p v-revelar class="antetitulo">Los más buscados</p>
      <h2 v-revelar="80" class="titular mt-6 text-[2.5rem] sm:text-6xl">Tratamientos <em>estrella</em></h2>
      <ul class="mt-12 grid gap-5" :class="categoria.destacados.length > 2 ? 'lg:grid-cols-3 lg:grid-rows-2' : 'lg:grid-cols-2'">
        <li v-for="(d, i) in categoria.destacados" :key="d.foto" v-revelar="i * 100" :class="i === 0 && categoria.destacados.length > 2 ? 'lg:col-span-2 lg:row-span-2' : ''">
          <component :is="d.proc ? NuxtLink : 'div'" :to="d.proc ? `/procedimientos?p=${d.proc}` : undefined" class="group relative flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-lg bg-morado-900 p-7 text-marfil sm:p-9" :class="i === 0 ? 'lg:min-h-[36rem]' : ''">
            <div class="absolute inset-0 transition-transform duration-[1.4s] ease-out group-hover:scale-105">
              <Foto :nombre="d.foto" :alt="d.alt" :sizes="i === 0 ? '(min-width: 1024px) 62vw, 92vw' : '(min-width: 1024px) 30vw, 92vw'" />
            </div>
            <div class="absolute inset-0 bg-gradient-to-t from-morado-950/90 via-morado-950/30 to-transparent" />
            <div class="relative">
              <span v-if="d.proc && de(d.proc)" class="mb-4 inline-flex rounded-sm bg-cobre-500 px-2 py-0.5 text-xs font-medium text-[#221A12]">Promo {{ de(d.proc)!.oferta }}</span>
              <h3 class="font-serif leading-tight" :class="i === 0 ? 'text-4xl sm:text-5xl' : 'text-3xl'">{{ d.titulo }}</h3>
              <p class="mt-3 max-w-lg text-[15px] leading-relaxed text-marfil/80">{{ d.texto }}</p>
              <span v-if="d.proc" class="mt-5 inline-flex items-center gap-2 text-[0.8125rem] font-medium text-cobre-300">
                <span class="enlace">Cómo funciona</span><UIcon name="i-lucide-arrow-right" class="size-4 transition-transform duration-500 group-hover:translate-x-1" />
              </span>
            </div>
          </component>
        </li>
      </ul>
      <p class="mt-4 text-xs text-piedra-500">Fotografías ilustrativas.</p>
    </section>

    <!-- Promociones del área -->
    <section v-if="promosArea.length" class="bg-lino">
      <div class="mx-auto grid max-w-(--ui-container) gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:items-center lg:px-12 2xl:px-20">
        <div>
          <p v-revelar class="antetitulo">Sólo en diciembre</p>
          <h2 v-revelar="80" class="titular mt-6 text-[2.5rem] sm:text-6xl">Aprovecha <em>tu promo</em></h2>
          <p v-revelar="140" class="lectura mt-5 max-w-sm">{{ campana.vigencia }}</p>
          <NuxtLink to="/promociones" class="boton boton-linea mt-8">Ver todas las promociones</NuxtLink>
        </div>
        <ul class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <li v-for="(p, i) in promosArea" :key="p.id" v-revelar="i * 90" class="group relative overflow-hidden rounded-lg bg-marfil">
            <div class="aspect-[4/5] overflow-hidden">
              <Foto v-if="p.pieza" :nombre="p.pieza" :alt="`Pieza de la promoción ${p.titulo}`" sizes="(min-width: 1280px) 20vw, (min-width: 640px) 40vw, 92vw" posicion="50% 0%" class="transition-transform duration-[1.2s] group-hover:scale-105" />
            </div>
            <div class="flex items-center justify-between gap-3 p-5">
              <div>
                <p class="font-serif text-xl leading-tight text-piedra-900">{{ p.titulo }}</p>
                <p class="text-sm font-semibold text-morado-700">{{ p.oferta }}</p>
              </div>
              <a :href="enlaceWhatsapp(`Hola, quisiera apartar la promoción de ${p.titulo} (${p.oferta}).`)" target="_blank" rel="noopener" class="boton boton-solido min-h-10 shrink-0 px-4 text-xs">Apartar</a>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <!-- Catálogo -->
    <section id="catalogo" class="scroll-mt-28 border-t border-default">
      <div class="mx-auto grid max-w-(--ui-container) gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[15rem_1fr] lg:gap-16 lg:px-12 2xl:px-20">
        <aside class="min-w-0 lg:sticky lg:top-32 lg:self-start">
          <p class="text-sm text-piedra-500">En esta área</p>
          <ul class="desliza mt-4 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] lg:flex-col lg:gap-1 lg:overflow-visible">
            <li v-for="g in categoria.grupos" :key="g.titulo" class="shrink-0">
              <a :href="`#${ancla(g.titulo)}`" class="flex items-center justify-between gap-3 rounded-md border border-default px-4 py-2 text-[0.9375rem] text-piedra-700 transition-colors hover:text-morado-700 lg:border-0 lg:px-0 lg:py-2">
                <span class="whitespace-nowrap">{{ g.titulo }}</span>
                <span class="hidden text-xs tabular-nums text-piedra-400 lg:inline">{{ g.servicios.length }}</span>
              </a>
            </li>
          </ul>
          <p class="mt-10 hidden text-sm text-piedra-500 lg:block">Otras áreas</p>
          <ul class="mt-4 hidden flex-col gap-1 lg:flex">
            <li v-for="c in otras" :key="c.slug">
              <NuxtLink :to="`/servicios/${c.slug}`" class="flex items-baseline gap-3 py-2 text-[0.9375rem] text-piedra-600 transition-colors hover:text-morado-700">
                {{ c.titulo }}
              </NuxtLink>
            </li>
          </ul>
        </aside>

        <div class="min-w-0 space-y-20">
          <div v-for="g in categoria.grupos" :id="ancla(g.titulo)" :key="g.titulo" class="scroll-mt-32">
            <div class="flex items-end justify-between gap-6 border-b border-default pb-5">
              <h2 class="titular text-4xl sm:text-5xl">{{ g.titulo }}</h2>
              <span class="shrink-0 pb-1 text-sm text-piedra-500">{{ g.servicios.length }} {{ g.servicios.length === 1 ? 'servicio' : 'servicios' }}</span>
            </div>
            <ul class="divide-y divide-(--ui-border)">
              <li v-for="s in g.servicios" :key="s.nombre" class="grid gap-x-10 gap-y-3 py-7 md:grid-cols-[minmax(12rem,1fr)_2fr_auto] md:items-baseline">
                <div>
                  <h3 class="font-serif text-[1.6rem] leading-tight text-piedra-900">{{ s.nombre }}</h3>
                  <p v-if="s.tecnologia && s.tecnologia !== s.nombre" class="mt-1 text-sm text-cobre-700">{{ s.tecnologia }}</p>
                </div>
                <p class="max-w-xl text-[0.9375rem] leading-relaxed text-piedra-600">
                  <span v-if="s.proc && de(s.proc)" class="mr-2 rounded-sm bg-cobre-500 px-1.5 py-0.5 text-xs font-medium text-[#221A12]">Promo {{ de(s.proc)!.oferta }}</span>{{ s.descripcion }}
                </p>
                <div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
                  <a :href="enlaceWhatsapp(`Hola, me gustaría recibir información sobre: ${s.nombre}.`)" target="_blank" rel="noopener" class="inline-flex min-h-11 items-center gap-2 text-morado-700 hover:text-morado-900" :aria-label="`Solicitar información sobre ${s.nombre} por WhatsApp`">
                    <UIcon name="i-simple-icons-whatsapp" class="size-4" /> <span class="enlace">Me interesa</span>
                  </a>
                  <NuxtLink v-if="s.proc" :to="`/procedimientos?p=${s.proc}`" class="inline-flex min-h-11 items-center text-piedra-600 hover:text-morado-700">
                    <span class="enlace">Cómo funciona</span>
                  </NuxtLink>
                </div>
              </li>
            </ul>
          </div>

          <template v-if="categoria.slug === 'farmacia-dermatologica'">
            <div>
              <div class="border-b border-default pb-5">
                <h2 v-revelar class="titular text-4xl sm:text-5xl">Marcas <em>en farmacia</em></h2>
              </div>
              <p v-revelar="80" class="lectura mt-6 max-w-2xl">Marcas que la clínica ofrece en su farmacia. Pregunta por la disponibilidad de cada producto antes de tu visita.</p>
              <div class="mt-10"><SitioMarcas /></div>
            </div>
            <div>
              <div class="border-b border-default pb-5">
                <h2 v-revelar class="titular text-4xl sm:text-5xl">Compra <em>por necesidad</em></h2>
              </div>
              <ul class="mt-8 grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
                <li v-for="(l, i) in lineas" :key="l.titulo" v-revelar="(i % 3) * 60">
                  <a :href="enlaceWhatsapp(`Hola, busco productos de ${l.titulo.toLowerCase()} en la farmacia de Dermathelia.`)" target="_blank" rel="noopener" class="suave suave-hover flex h-full flex-col p-6">
                    <h3 class="font-serif text-[1.55rem] leading-tight text-piedra-900">{{ l.titulo }}</h3>
                    <p class="mt-2 flex-1 text-[14.5px] leading-relaxed text-piedra-600">{{ l.texto }}</p>
                    <span class="mt-5 inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-morado-700"><span class="enlace">Pedir información</span><UIcon name="i-lucide-arrow-up-right" class="size-3.5" /></span>
                  </a>
                </li>
              </ul>
            </div>
          </template>

          <aside class="flex gap-4 rounded-lg bg-lino p-6 sm:p-7">
            <UIcon name="i-lucide-info" class="mt-0.5 size-5 shrink-0 text-morado-500" />
            <p class="text-sm leading-relaxed text-piedra-700">
              La información de esta página es general y no sustituye una consulta médica. La indicación, el número de sesiones y los resultados de cada procedimiento dependen de la valoración dermatológica individual.
            </p>
          </aside>
        </div>
      </div>
    </section>

    <!-- Cómo es tu visita -->
    <section class="bg-lino py-20 sm:py-28">
      <div class="mx-auto max-w-(--ui-container) px-5 sm:px-8 lg:px-12 2xl:px-20">
        <p v-revelar class="antetitulo">Así de fácil</p>
        <h2 v-revelar="80" class="titular mt-6 text-[2.5rem] sm:text-6xl">Tu visita, <em>paso a paso</em></h2>
        <ol class="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="(p, i) in pasos" :key="p.t" v-revelar="i * 90" class="rounded-lg bg-marfil p-7">
            <span class="font-serif text-6xl font-light leading-none text-cobre-300">{{ String(i + 1).padStart(2, '0') }}</span>
            <h3 class="mt-6 font-serif text-2xl leading-tight text-piedra-900">{{ p.t }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-piedra-600">{{ p.d }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- Cierre -->
    <section class="relative isolate overflow-hidden degradado-marca text-marfil">
      <div class="absolute inset-0 -z-10 lg:left-[45%]">
        <Foto :nombre="categoria.fotoCierre.foto" :alt="categoria.fotoCierre.alt" sizes="(min-width: 1024px) 55vw, 100vw" />
      </div>
      <div class="cierre-velo absolute inset-0 -z-10" />
      <div class="mx-auto max-w-(--ui-container) px-5 py-24 sm:px-8 sm:py-32 lg:px-12 2xl:px-20">
        <div class="max-w-xl">
          <h2 v-revelar class="font-serif text-[2.5rem] font-light leading-[0.95] sm:text-6xl">
            Date el gusto de
            <span class="firma block">verte y sentirte bien</span>
          </h2>
          <p v-revelar="100" class="mt-6 text-[16px] leading-relaxed text-marfil/75">Escríbenos y te ayudamos a elegir el tratamiento ideal para ti. El equipo te confirma fecha y hora por WhatsApp.</p>
          <div v-revelar="160" class="mt-9 flex flex-wrap gap-3">
            <a :href="enlaceWhatsapp(`Hola, me gustaría agendar una cita de ${categoria.titulo.toLowerCase()} en Dermathelia.`)" target="_blank" rel="noopener" class="boton boton-dorado min-h-12 px-7">
              <UIcon name="i-simple-icons-whatsapp" class="size-4" /> Agendar por WhatsApp
            </a>
            <NuxtLink :to="`/servicios/${siguiente.slug}`" class="boton min-h-12 border border-white/30 px-7 text-marfil hover:bg-white/10">
              Siguiente: {{ siguiente.titulo }} <UIcon name="i-lucide-arrow-right" class="size-4" />
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { enlaceWhatsapp } from '~/data/clinica'
import { lineas } from '~/data/farmacia'
import { preocupaciones, procedimientos, type Preocupacion } from '~/data/procedimientos'
import { categoriaPorSlug, categorias } from '~/data/servicios'

const NuxtLink = resolveComponent('NuxtLink')
const route = useRoute()
const categoria = computed(() => categoriaPorSlug(String(route.params.slug)))

if (!categoria.value) {
  throw createError({ statusCode: 404, statusMessage: 'Servicio no encontrado', fatal: true })
}

const { vigente, campana, promociones, de: promoDe } = usePromociones()
const de = (proc: string) => (vigente.value ? promoDe(proc) : undefined)


const todos = computed(() => categoria.value!.grupos.flatMap(g => g.servicios))
const otras = computed(() => categorias.filter(c => c.slug !== categoria.value!.slug))

const procsArea = computed(() => {
  const propios = new Set(todos.value.map(s => s.proc).filter(Boolean))
  return procedimientos.filter(p => p.area === categoria.value!.slug || propios.has(p.slug))
})

const necesidades = computed(() => {
  const cuenta = new Map<Preocupacion, number>()
  for (const p of procsArea.value) for (const c of p.preocupaciones) cuenta.set(c, (cuenta.get(c) ?? 0) + 1)
  return [...cuenta.entries()].sort((a, b) => b[1] - a[1]).map(([c, total]) => ({ c, total, label: preocupaciones[c] }))
})

const promosArea = computed(() => {
  if (!vigente.value) return []
  if (categoria.value!.slug === 'farmacia-dermatologica') return promociones.filter(p => !p.proc)
  const propios = new Set(procsArea.value.map(p => p.slug))
  return promociones.filter(p => p.proc && propios.has(p.proc))
})

const insignias = computed(() => {
  const lista = [
    { icono: 'i-lucide-list-checks', texto: `${todos.value.length} servicios`, detalle: 'en esta área' },
    { icono: 'i-lucide-badge-check', texto: 'Dermatóloga certificada', detalle: 'Consejo Mexicano de Dermatología' },
  ]
  const n = promosArea.value.length
  if (n) lista.push({ icono: 'i-lucide-gift', texto: `${n} ${n === 1 ? 'promoción' : 'promociones'}`, detalle: 'vigentes en diciembre' })
  return lista
})

const pasos = [
  { t: 'Escríbenos', d: 'Por WhatsApp o por teléfono; te confirmamos fecha y hora.' },
  { t: 'Valoración', d: 'Revisamos tu piel y escuchamos lo que te gustaría lograr.' },
  { t: 'Tu plan', d: 'Te explicamos el tratamiento indicado, las sesiones y los cuidados.' },
  { t: 'Seguimiento', d: 'Te acompañamos en el proceso y en tu rutina en casa.' },
]

const ancla = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

const siguiente = computed(() => {
  const i = categorias.findIndex(c => c.slug === categoria.value!.slug)
  return categorias[(i + 1) % categorias.length]!
})

useCompartir({
  titulo: () => categoria.value?.titulo,
  descripcion: () => categoria.value ? `${categoria.value.lema} ${categoria.value.intro}` : undefined,
})
</script>

<style scoped>
.cierre-velo { background: linear-gradient(90deg, var(--color-morado-950) 0%, rgb(26 10 36 / .92) 45%, rgb(26 10 36 / .35) 100%); }
@media (min-width: 1024px) {
  .cierre-velo { background: linear-gradient(90deg, var(--color-morado-950) 0%, var(--color-morado-950) 45%, rgb(26 10 36 / .25) 70%, rgb(26 10 36 / 0) 100%); }
}
</style>
