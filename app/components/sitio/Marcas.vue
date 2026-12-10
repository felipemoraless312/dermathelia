<!-- Marcas de la farmacia, en texto (sin logotipos de terceros). -->
<template>
  <ul class="grid border-t border-default sm:grid-cols-2" :class="columnas === 4 ? 'lg:grid-cols-3' : ''">
    <li v-for="(m, i) in marcas" :key="m.nombre" v-revelar="i * 80" class="border-b border-default py-7 sm:px-6 sm:first:pl-0" :class="columnas === 4 ? 'lg:border-b-0 lg:[&:not(:last-child)]:border-r' : 'sm:odd:border-r sm:odd:pl-0'">
      <img v-if="m.logo" :src="`/img/marcas/${m.logo}.webp`" :alt="m.nombre" loading="lazy" class="h-10 w-auto max-w-[12rem] object-contain object-left">
      <p v-else class="font-serif text-[2rem] font-normal leading-none tracking-tight text-piedra-900">{{ m.nombre }}</p>
      <p class="mt-3 text-sm leading-relaxed text-piedra-600">{{ m.descripcion }}</p>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { marcas } from '~/data/farmacia'

defineProps<{ columnas?: 2 | 4 }>()
</script>
