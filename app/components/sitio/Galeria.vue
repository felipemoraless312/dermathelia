<!-- Galería de instalaciones (fotografías reales de la clínica).
     modo "carrusel": franja horizontal con desplazamiento por pasos (inicio).
     modo "mosaico": rejilla editorial (página de instalaciones). Ambas abren el visor. -->
<template>
  <div>
    <div v-if="modo === 'carrusel'" class="relative">
      <ul ref="pista" class="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:gap-6 sm:px-8 lg:-mx-12 lg:px-12 2xl:-mx-20 2xl:px-20 [&::-webkit-scrollbar]:hidden">
        <li v-for="(f, i) in fotos" :key="f.foto" class="w-[78vw] shrink-0 snap-start sm:w-[46vw] lg:w-[30vw]" :class="i % 3 === 1 ? 'lg:mt-16' : ''">
          <button type="button" class="group block w-full text-left" :aria-label="`Ampliar fotografía: ${f.titulo}`" @click="abrir(i)">
            <span class="zoom-suave block overflow-hidden" :class="i % 3 === 0 ? 'arco-suave aspect-[4/5]' : 'aspect-[4/3]'">
              <Foto :nombre="f.foto" :alt="f.alt" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 78vw" />
            </span>
            <span class="mt-4 flex items-baseline gap-3">
              <span class="font-serif text-sm italic text-morado-500">{{ String(i + 1).padStart(2, '0') }}</span>
              <span class="text-[12px] font-medium text-piedra-700">{{ f.titulo }}</span>
            </span>
          </button>
        </li>
      </ul>
      <div class="mt-8 flex items-center justify-between gap-6">
        <div class="h-px flex-1 bg-piedra-900/15">
          <div class="h-px bg-piedra-900 transition-[width] duration-300" :style="{ width: `${avance}%` }" />
        </div>
        <div class="flex gap-2">
          <button type="button" class="flex size-12 items-center justify-center rounded-full border border-piedra-900/20 transition-colors hover:border-piedra-900 disabled:opacity-30" aria-label="Anterior" :disabled="avance <= 1" @click="desplazar(-1)">
            <UIcon name="i-lucide-arrow-left" class="size-4" />
          </button>
          <button type="button" class="flex size-12 items-center justify-center rounded-full border border-piedra-900/20 transition-colors hover:border-piedra-900 disabled:opacity-30" aria-label="Siguiente" :disabled="avance >= 99" @click="desplazar(1)">
            <UIcon name="i-lucide-arrow-right" class="size-4" />
          </button>
        </div>
      </div>
    </div>

    <ul v-else class="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-12">
      <li v-for="(f, i) in fotos" :key="f.foto" v-revelar="(i % 4) * 80" :class="celdas[i % celdas.length]">
        <button type="button" class="group block size-full text-left" :aria-label="`Ampliar fotografía: ${f.titulo}`" @click="abrir(i)">
          <span class="zoom-suave block h-[calc(100%-2.5rem)] min-h-40 overflow-hidden">
            <Foto :nombre="f.foto" :alt="f.alt" sizes="(min-width: 1024px) 50vw, 50vw" />
          </span>
          <span class="mt-3 flex items-baseline gap-3">
            <span class="font-serif text-sm italic text-morado-500">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="text-[0.8125rem] font-medium text-piedra-700">{{ f.titulo }}</span>
          </span>
        </button>
      </li>
    </ul>

    <SitioVisor v-model:abierto="visor" v-model:indice="indice" :fotos="fotos" />
  </div>
</template>

<script setup lang="ts">
import type { FotoInstalacion } from '~/data/instalaciones'

withDefaults(defineProps<{ fotos: FotoInstalacion[], modo?: 'carrusel' | 'mosaico' }>(), { modo: 'carrusel' })

// Mosaico: celdas de distinto tamaño, en rejilla de 12 columnas.
const celdas = [
  'col-span-2 lg:col-span-7 aspect-[4/3] lg:aspect-auto lg:row-span-2 lg:h-[44rem]',
  'col-span-1 lg:col-span-5 aspect-[4/5] lg:aspect-auto lg:h-[21rem]',
  'col-span-1 lg:col-span-5 aspect-[4/5] lg:aspect-auto lg:h-[21rem]',
  'col-span-2 lg:col-span-4 aspect-[4/3] lg:aspect-auto lg:h-[24rem]',
  'col-span-1 lg:col-span-4 aspect-[4/5] lg:aspect-auto lg:h-[24rem]',
  'col-span-1 lg:col-span-4 aspect-[4/5] lg:aspect-auto lg:h-[24rem]',
  'col-span-1 lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:h-[22rem]',
  'col-span-1 lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:h-[22rem]',
]

const visor = ref(false)
const indice = ref(0)
function abrir(i: number) {
  indice.value = i
  visor.value = true
}

// Carrusel
const pista = ref<HTMLElement>()
const avance = ref(0)
function medir() {
  const el = pista.value
  if (!el) return
  const max = el.scrollWidth - el.clientWidth
  avance.value = max > 0 ? Math.max(4, (el.scrollLeft / max) * 100) : 100
}
function desplazar(dir: number) {
  const el = pista.value
  if (!el) return
  el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
}
onMounted(() => {
  medir()
  pista.value?.addEventListener('scroll', medir, { passive: true })
  window.addEventListener('resize', medir, { passive: true })
})
onBeforeUnmount(() => {
  pista.value?.removeEventListener('scroll', medir)
  window.removeEventListener('resize', medir)
})
</script>
