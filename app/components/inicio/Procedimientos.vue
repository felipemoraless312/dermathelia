<!-- Procedimientos destacados de todas las áreas, con fotografía ilustrativa. -->
<template>
  <section class="mx-auto max-w-(--ui-container) px-5 py-24 sm:px-8 sm:py-32 lg:px-12 2xl:px-20">
    <div class="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
      <div>
        <p v-revelar class="antetitulo">Procedimientos</p>
        <h2 v-revelar="80" class="titular mt-6 text-[2.5rem] sm:text-6xl lg:text-7xl">
          Del diagnóstico <em>al tratamiento.</em>
        </h2>
      </div>
      <p v-revelar="160" class="lectura max-w-md">
        Algunos de los procedimientos que se realizan en la clínica. La indicación de cada uno se define en consulta.
      </p>
    </div>

    <ul class="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
      <li v-for="(p, i) in destacados" :key="p.d.foto" v-revelar="(i % 3) * 110" :class="i % 3 === 1 ? 'lg:mt-20' : ''">
        <SitioTarjetaProcedimiento :d="p.d" :to="`/servicios/${p.slug}`" :etiqueta="p.area" :arco="i % 3 === 0" />
      </li>
    </ul>
    <p class="mt-12 text-xs text-piedra-500">Fotografías ilustrativas.</p>
  </section>
</template>

<script setup lang="ts">
import { categorias } from '~/data/servicios'

// Dos procedimientos por área médica, alternando áreas para que la rejilla no se agrupe.
const porArea = categorias.filter(c => c.destacados.length).map(c => c.destacados.slice(0, 2).map(d => ({ d, slug: c.slug, area: c.corto })))
const destacados = Array.from({ length: 2 }, (_, i) => porArea.map(a => a[i]).filter(Boolean)).flat() as { d: (typeof categorias)[number]['destacados'][number], slug: string, area: string }[]
</script>
