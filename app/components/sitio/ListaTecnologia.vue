<!-- Tabla editorial de equipos: nombre del equipo, para qué se usa y área. -->
<template>
  <ol class="border-t" :class="claro ? 'border-marfil/15' : 'border-default'">
    <li v-for="(t, i) in lista" :key="t.equipo" v-revelar="Math.min(i, 5) * 60" class="border-b" :class="claro ? 'border-marfil/15' : 'border-default'">
      <NuxtLink :to="`/servicios/${t.slug}`" class="group grid gap-x-6 gap-y-2 py-6 sm:grid-cols-[16rem_1fr_auto] sm:items-baseline">
        <span class="font-serif text-[1.75rem] font-normal leading-none transition-transform duration-700 ease-(--ease-salida) group-hover:translate-x-1.5" :class="claro ? 'text-marfil' : 'text-piedra-900'">{{ t.equipo }}</span>
        <span class="text-[15px] leading-relaxed" :class="claro ? 'text-marfil/65' : 'text-piedra-600'">
          <span v-if="t.servicio !== t.equipo" class="font-medium" :class="claro ? 'text-marfil/90' : 'text-piedra-800'">{{ t.servicio }}.</span>
          <template v-if="detalle">{{ ' ' + t.descripcion }}</template>
          <template v-else-if="t.servicio === t.equipo">{{ t.descripcion.split(':')[0] }}</template>
        </span>
        <span class="text-sm" :class="claro ? 'text-marfil/50' : 'text-piedra-500'">{{ t.categoria.replace('Dermatología ', '') }}</span>
      </NuxtLink>
    </li>
  </ol>
</template>

<script setup lang="ts">
import { tecnologias } from '~/data/tecnologia'

const props = defineProps<{ claro?: boolean, detalle?: boolean, max?: number }>()
const lista = computed(() => (props.max ? tecnologias.slice(0, props.max) : tecnologias))
</script>
