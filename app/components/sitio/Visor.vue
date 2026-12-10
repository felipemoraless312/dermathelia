<!-- Visor de fotografías a pantalla completa (Nuxt UI Modal: foco atrapado, Escape cierra).
     Flechas del teclado y gestos de deslizar para avanzar. -->
<template>
  <UModal v-model:open="abierto" :title="actual?.titulo ?? 'Fotografía'" :description="`Fotografía ${indice + 1} de ${fotos.length}`" fullscreen :close="false" :ui="{ content: 'bg-piedra-950/96 backdrop-blur-sm', header: 'sr-only', body: 'p-0 sm:p-0 flex' }">
    <template #body>
      <div class="relative flex flex-1 flex-col" @touchstart.passive="inicioToque" @touchend.passive="finToque">
        <div class="flex items-center justify-between px-5 py-4 text-marfil sm:px-8">
          <p class="text-[0.8125rem] font-medium">
            <span class="font-serif text-base normal-case italic tracking-normal text-cobre-200">{{ String(indice + 1).padStart(2, '0') }}</span>
            <span class="mx-3 text-marfil/40">/</span>{{ actual?.titulo }}
          </p>
          <button type="button" class="flex size-11 items-center justify-center rounded-full border border-marfil/25 transition-colors hover:border-marfil" aria-label="Cerrar" @click="abierto = false">
            <UIcon name="i-lucide-x" class="size-5" />
          </button>
        </div>
        <div class="relative flex flex-1 items-center justify-center px-4 pb-6 sm:px-20">
          <Transition mode="out-in" enter-active-class="transition duration-500" enter-from-class="opacity-0" leave-active-class="transition duration-200" leave-to-class="opacity-0">
            <div v-if="actual" :key="actual.foto" class="h-[min(78vh,56rem)] w-full max-w-6xl">
              <Foto :nombre="actual.foto" :alt="actual.alt" sizes="(min-width: 1280px) 72rem, 100vw" class="[&_img]:object-contain! bg-transparent!" />
            </div>
          </Transition>
          <button type="button" class="absolute left-3 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-marfil/10 text-marfil transition-colors hover:bg-marfil/25 sm:left-6" aria-label="Fotografía anterior" @click="mover(-1)">
            <UIcon name="i-lucide-arrow-left" class="size-5" />
          </button>
          <button type="button" class="absolute right-3 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-marfil/10 text-marfil transition-colors hover:bg-marfil/25 sm:right-6" aria-label="Fotografía siguiente" @click="mover(1)">
            <UIcon name="i-lucide-arrow-right" class="size-5" />
          </button>
        </div>
        <p class="px-5 pb-6 text-center text-sm text-marfil/60">{{ actual?.alt }}</p>
      </div>
    </template>
  </UModal>
</template>

<script setup lang="ts">
import type { FotoInstalacion } from '~/data/instalaciones'

const props = defineProps<{ fotos: FotoInstalacion[] }>()
const abierto = defineModel<boolean>('abierto', { default: false })
const indice = defineModel<number>('indice', { default: 0 })

const actual = computed(() => props.fotos[indice.value])

function mover(paso: number) {
  indice.value = (indice.value + paso + props.fotos.length) % props.fotos.length
}

let x0 = 0
const inicioToque = (e: TouchEvent) => { x0 = e.changedTouches[0]!.clientX }
function finToque(e: TouchEvent) {
  const dx = e.changedTouches[0]!.clientX - x0
  if (Math.abs(dx) > 50) mover(dx < 0 ? 1 : -1)
}

function alTeclear(e: KeyboardEvent) {
  if (!abierto.value) return
  if (e.key === 'ArrowLeft') mover(-1)
  if (e.key === 'ArrowRight') mover(1)
}
onMounted(() => window.addEventListener('keydown', alTeclear))
onBeforeUnmount(() => window.removeEventListener('keydown', alTeclear))
</script>
