<!-- Procedimiento destacado: fotografía ilustrativa, título y texto breve. -->
<template>
  <component :is="to ? NuxtLink : 'div'" :to="to" class="group block">
    <span class="zoom-suave relative block overflow-hidden" :class="[arco ? 'arco-suave' : '', proporcion]">
      <Foto :nombre="d.foto" :alt="d.alt" :sizes="sizes" />
      <span v-if="etiqueta" class="absolute left-4 top-4 rounded-sm bg-marfil px-2 py-0.5 text-xs font-medium text-piedra-800">{{ etiqueta }}</span>
    </span>
    <span class="mt-5 block font-serif text-[1.65rem] font-normal leading-tight text-piedra-900">{{ d.titulo }}</span>
    <span class="mt-2 block max-w-sm text-[15px] leading-relaxed text-piedra-600">{{ d.texto }}</span>
    <span v-if="to" class="mt-4 inline-flex items-center gap-2 text-[0.8125rem] font-medium text-piedra-900">
      <span class="enlace">Ver área</span>
      <UIcon name="i-lucide-arrow-right" class="size-3.5 transition-transform duration-500 group-hover:translate-x-1" />
    </span>
  </component>
</template>

<script setup lang="ts">
import type { Destacado } from '~/data/servicios'

const NuxtLink = resolveComponent('NuxtLink')

withDefaults(defineProps<{
  d: Destacado
  to?: string
  etiqueta?: string
  arco?: boolean
  proporcion?: string
  sizes?: string
}>(), { proporcion: 'aspect-[4/5]', sizes: '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw' })
</script>
