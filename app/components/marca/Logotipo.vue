<!-- Logotipo horizontal con las letras del logotipo oficial: monograma en degradado dorado y la
     palabra DERMATHELIA (recortada del logo original, en ciruela o en blanco), con el descriptor
     en versalitas debajo. Imágenes generadas desde public/img/marca/logo-dorado.png. -->
<template>
  <span class="logotipo flex items-center gap-3">
    <img :src="claro ? '/img/marca/monograma-oro.svg' : '/img/marca/monograma-oro-oscuro.svg'" alt="" width="150" height="151" class="monograma size-10 shrink-0 sm:size-11" aria-hidden="true">
    <span class="flex flex-col">
      <img
        :src="claro ? '/img/marca/palabra-blanca.svg' : '/img/marca/palabra-ciruela.svg'"
        alt="Dermathelia" width="591" height="67"
        :class="compacto ? 'h-[1.1rem] w-auto sm:h-[1.25rem]' : 'h-auto w-[13.5rem]'"
      >
      <span v-if="!compacto" class="mt-1.5 whitespace-nowrap text-[0.625rem] font-semibold uppercase tracking-[0.13em]" :class="claro ? 'text-cobre-200' : 'text-cobre-700'">Clínica y Farmacia Dermatológica</span>
    </span>
  </span>
</template>

<script setup lang="ts">
defineProps<{ claro?: boolean, compacto?: boolean }>()
</script>

<style scoped>
.monograma { filter: drop-shadow(0 1px 2px rgb(146 101 46 / .35)); transition: transform .6s var(--ease-salida); }
a:hover .monograma, .logotipo:hover .monograma { transform: rotate(-8deg) scale(1.04); }
@media (prefers-reduced-motion: reduce) { .monograma { transition: none; } }
</style>
