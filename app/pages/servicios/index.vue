<!-- Índice de servicios: portada panorámica de piel, las cuatro áreas como tarjetas grandes
     con fotografía y llamada a la acción, accesos por necesidad y cierre. -->
<template>
  <div>
    <SitioPortadaPanoramica
      foto="panorama-piel"
      alt="Retrato de una mujer sonriente con piel luminosa sobre fondo durazno"
      posicion="62% 35%"
      antetitulo="Servicios"
      descripcion="Dermatología médica, cosmética y láser, y una farmacia especializada en un solo lugar. Cada tratamiento comienza con una valoración médica."
      :ruta="[{ label: 'Servicios', to: '/servicios' }]"
      :insignias="[
        { icono: 'i-lucide-list-checks', texto: `${total} servicios`, detalle: 'en cuatro áreas' },
        { icono: 'i-lucide-heart', texto: '+30 años', detalle: 'cuidando la piel en Chiapas' },
      ]"
    >
      <template #titulo>
        Todo lo que tu piel
        <span class="firma block">merece, en un solo lugar</span>
      </template>
      <a :href="enlaceWhatsapp()" target="_blank" rel="noopener" class="boton boton-dorado min-h-12 px-7">
        <UIcon name="i-simple-icons-whatsapp" class="size-4" /> Agendar valoración
      </a>
      <a href="#areas" class="boton min-h-12 border border-white/30 px-7 text-marfil hover:bg-white/10">
        Explorar áreas <UIcon name="i-lucide-arrow-down" class="size-4" />
      </a>
    </SitioPortadaPanoramica>

    <!-- Áreas -->
    <section id="areas" class="mx-auto max-w-(--ui-container) scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28 lg:px-12 2xl:px-20">
      <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p v-revelar class="antetitulo">Nuestras áreas</p>
          <h2 v-revelar="80" class="titular mt-6 text-[2.5rem] sm:text-6xl lg:text-7xl">Elige por dónde <em>empezar</em></h2>
        </div>
        <p v-revelar="140" class="lectura max-w-md">Desde una revisión de lunares hasta tu facial favorito: encuentra el tratamiento ideal y conoce cómo funciona antes de tu cita.</p>
      </div>

      <div class="mt-16 divide-y divide-(--ui-border)">
        <article v-for="(c, i) in categorias" :key="c.slug" class="grid items-center gap-8 py-12 first:pt-0 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <NuxtLink :to="`/servicios/${c.slug}`" class="zoom-suave block overflow-hidden lg:col-span-7" :class="i % 2 ? 'lg:order-2' : ''" tabindex="-1" aria-hidden="true">
            <div v-revelar.cortina class="aspect-[16/10]">
              <Foto :nombre="c.panorama.foto" :alt="c.panorama.alt" sizes="(min-width: 1024px) 56vw, 92vw" :posicion="c.panorama.posicion" />
            </div>
          </NuxtLink>
          <div class="lg:col-span-5" :class="i % 2 ? 'lg:order-1' : ''">
            <p class="text-sm text-piedra-500">{{ contar(c) }} servicios</p>
            <h3 class="titular mt-3 text-4xl sm:text-5xl">{{ c.titulo }}</h3>
            <p class="lectura mt-5 max-w-md">{{ c.lema }}</p>
            <p class="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-piedra-600">Incluye {{ muestra(c).join(', ').toLowerCase() }} y más.</p>
            <NuxtLink :to="`/servicios/${c.slug}`" class="boton boton-linea mt-8">
              Ver {{ c.titulo.toLowerCase() }} <UIcon name="i-lucide-arrow-right" class="flecha size-4" />
            </NuxtLink>
          </div>
        </article>
      </div>
      <p class="mt-2 text-xs text-piedra-500">Fotografías ilustrativas.</p>
    </section>

    <!-- Por necesidad -->
    <section class="relative isolate overflow-hidden degradado-marca py-20 text-marfil sm:py-28">
      <div class="absolute inset-y-0 right-0 -z-10 hidden w-[42%] lg:block">
        <Foto nombre="piel-hidratada" alt="Mujer con los ojos cerrados y la piel hidratada y luminosa" sizes="42vw" posicion="40% 40%" />
        <div class="absolute inset-0 bg-gradient-to-r from-morado-950 via-morado-950/40 to-transparent" />
      </div>
      <div class="mx-auto max-w-(--ui-container) px-5 sm:px-8 lg:px-12 2xl:px-20">
        <div class="max-w-3xl">
          <h2 v-revelar class="font-serif text-[2.5rem] font-light leading-[0.95] sm:text-6xl">
            ¿Qué te gustaría
            <span class="firma block">mejorar hoy?</span>
          </h2>
          <ul class="mt-12 grid gap-3 min-[22rem]:grid-cols-2 sm:grid-cols-3">
            <li v-for="(n, i) in necesidades" :key="n.c" v-revelar="(i % 3) * 60">
              <NuxtLink :to="`/procedimientos?c=${n.c}`" class="group flex h-full flex-col justify-between gap-5 rounded-lg border border-white/10 bg-white/[0.06] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-cobre-300/60 hover:bg-white/[0.12]">
                <span class="font-serif text-[1.2rem] leading-tight hyphens-auto sm:text-[1.35rem]">{{ n.label }}</span>
                <span class="flex items-center justify-between text-[0.8125rem] font-medium text-cobre-300">
                  {{ n.total }} {{ n.total === 1 ? 'opción' : 'opciones' }}
                  <UIcon name="i-lucide-arrow-up-right" class="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Cierre -->
    <section class="mx-auto max-w-(--ui-container) px-5 py-20 sm:px-8 sm:py-28 lg:px-12 2xl:px-20">
      <div class="relative isolate overflow-hidden rounded-lg bg-lino px-7 py-14 text-center sm:px-14 sm:py-20">
        <h2 v-revelar class="titular mx-auto max-w-3xl text-[2.5rem] sm:text-6xl">¿No sabes por dónde <em>empezar?</em></h2>
        <p v-revelar="100" class="lectura mx-auto mt-6 max-w-xl">Cuéntanos qué te preocupa de tu piel y te orientamos para agendar la valoración adecuada.</p>
        <div v-revelar="160" class="mt-9 flex flex-wrap justify-center gap-3">
          <a :href="enlaceWhatsapp('Hola, me gustaría orientación para elegir un tratamiento en Dermathelia.')" target="_blank" rel="noopener" class="boton boton-dorado min-h-12 px-7">
            <UIcon name="i-simple-icons-whatsapp" class="size-4" /> Pedir orientación
          </a>
          <NuxtLink to="/procedimientos" class="boton boton-linea min-h-12">Cómo funciona cada tratamiento</NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { enlaceWhatsapp } from '~/data/clinica'
import { preocupaciones, procedimientos, type Preocupacion } from '~/data/procedimientos'
import { categorias, type CategoriaServicio } from '~/data/servicios'

const contar = (c: CategoriaServicio) => c.grupos.reduce((n, g) => n + g.servicios.length, 0)
const total = categorias.reduce((n, c) => n + contar(c), 0)
const muestra = (c: CategoriaServicio) => c.grupos.flatMap(g => g.servicios).slice(0, 4).map(s => s.nombre)

const necesidades = (() => {
  const cuenta = new Map<Preocupacion, number>()
  for (const p of procedimientos) for (const c of p.preocupaciones) cuenta.set(c, (cuenta.get(c) ?? 0) + 1)
  return [...cuenta.entries()].sort((a, b) => b[1] - a[1]).map(([c, n]) => ({ c, total: n, label: preocupaciones[c] }))
})()

useCompartir({
  titulo: 'Servicios dermatológicos',
  descripcion: 'Dermatología médica, cosmética y láser, y farmacia dermatológica en Tuxtla Gutiérrez. Consulta para adultos y niños con la Dra. Fanny Kramsky Soto.',
})
</script>
