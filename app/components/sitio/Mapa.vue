<!-- Mapa de ubicación que se carga sólo a petición: hasta entonces no se conecta con Google
     (privacidad y rendimiento). Siempre ofrece el enlace oficial «Cómo llegar». -->
<template>
  <div class="relative isolate flex size-full min-h-[22rem] flex-col overflow-hidden bg-arena">
    <iframe
      v-if="cargado"
      :src="`https://www.google.com/maps?q=${clinica.direccion.lat},${clinica.direccion.lng}&z=17&output=embed`"
      title="Mapa de ubicación de Dermathelia"
      class="absolute inset-0 size-full border-0 grayscale-[35%] sepia-[15%]"
      loading="lazy"
      referrerpolicy="no-referrer-when-downgrade"
      allowfullscreen
    />
    <template v-else>
      <!-- Plano abstracto: calles en filetes finos -->
      <svg class="absolute inset-0 -z-10 size-full text-piedra-900/10" preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 300" aria-hidden="true">
        <g fill="none" stroke="currentColor" stroke-width="1">
          <path d="M-10 210 L410 120" stroke-width="7" class="text-marfil" stroke="currentColor" />
          <path d="M-10 210 L410 120" />
          <path d="M60 -10 L120 310M180 -10 L230 310M300 -10 L330 310M-10 60 L410 20M-10 280 L410 240" />
          <path d="M-10 140 Q120 120 200 160 T410 190" />
        </g>
      </svg>
      <div class="m-auto flex flex-col items-center px-6 py-10 text-center">
        <span class="relative flex size-16 items-center justify-center">
          <span class="relative flex size-14 items-center justify-center rounded-full bg-marfil">
            <MarcaMonograma class="size-8 text-cobre-500" />
          </span>
        </span>
        <p class="mt-6 font-serif text-2xl text-piedra-900">{{ clinica.direccion.calle }}</p>
        <p class="mt-1 text-sm text-piedra-600">{{ clinica.direccion.colonia }} · {{ clinica.direccion.ciudad }}</p>
        <div class="mt-7 flex flex-wrap justify-center gap-3">
          <a :href="clinica.direccion.mapa" target="_blank" rel="noopener" class="boton boton-solido min-h-11 px-5 text-[0.8125rem]">
            Cómo llegar <UIcon name="i-lucide-arrow-up-right" class="size-4" />
          </a>
          <button type="button" class="boton boton-linea min-h-11 bg-marfil/60 px-5 text-[0.8125rem]" @click="cargado = true">
            Ver mapa aquí
          </button>
        </div>
        <p class="mt-4 max-w-xs text-xs text-piedra-500">Al cargar el mapa se establece conexión con Google Maps.</p>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { clinica } from '~/data/clinica'

const props = defineProps<{ inmediato?: boolean }>()
const cargado = ref(props.inmediato)
</script>
