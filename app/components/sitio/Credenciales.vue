<!-- Credenciales profesionales de la doctora: tabla sobria con filetes. -->
<template>
  <dl class="grid border-t border-default sm:grid-cols-2" :class="columnas === 4 ? 'lg:grid-cols-4' : ''">
    <div class="border-b border-default py-5 sm:pr-6">
      <dt class="text-xs font-medium text-piedra-500">Certificación</dt>
      <dd class="mt-2 text-[15px] leading-snug text-piedra-900">
        {{ doctora.certificacion.consejo }}
        <span class="block text-sm text-piedra-600">No. {{ doctora.certificacion.numero }}</span>
      </dd>
    </div>
    <div v-for="c in doctora.credenciales" :key="c.etiqueta" class="border-b border-default py-5 sm:pr-6">
      <dt class="text-xs font-medium text-piedra-500">{{ c.etiqueta }}</dt>
      <dd class="mt-2 text-[15px] leading-snug text-piedra-900">
        <span class="tabular-nums tracking-wide">{{ c.valor }}</span>
        <span class="block text-sm text-piedra-600">{{ c.detalle }}</span>
      </dd>
    </div>
  </dl>
</template>

<script setup lang="ts">
import { doctora } from '~/data/clinica'

defineProps<{ columnas?: 2 | 4 }>()
</script>
