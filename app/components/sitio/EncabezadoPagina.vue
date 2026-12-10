<!-- Encabezado de página interna: ruta de navegación, antetítulo, titular editorial y, si se
     indica, imagen en arco a la derecha. -->
<template>
  <section class="grano degradado-suave relative overflow-hidden border-b border-default pt-(--ui-header-height)">
    <div class="mx-auto grid max-w-(--ui-container) gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:px-12 2xl:px-20" :class="foto ? 'lg:grid-cols-[1.3fr_1fr] lg:items-end' : ''">
      <div>
        <nav aria-label="Ruta" class="entrada flex flex-wrap items-center gap-2 text-[0.8125rem] font-medium text-piedra-500">
          <NuxtLink to="/" class="enlace hover:text-piedra-900">Inicio</NuxtLink>
          <template v-for="r in ruta" :key="r.to">
            <span aria-hidden="true">/</span>
            <NuxtLink :to="r.to" class="enlace hover:text-piedra-900">{{ r.label }}</NuxtLink>
          </template>
        </nav>
        <p v-if="antetitulo" class="antetitulo entrada mt-12" style="--retraso: 80ms">{{ antetitulo }}</p>
        <h1 class="titular entrada mt-6 text-[2.6rem] sm:text-7xl lg:text-[5.5rem]" style="--retraso: 160ms">
          <slot name="titulo">{{ titulo }}</slot>
        </h1>
        <p v-if="descripcion" class="lectura entrada mt-8 max-w-xl text-lg" style="--retraso: 260ms">{{ descripcion }}</p>
        <div v-if="$slots.default" class="entrada mt-10" style="--retraso: 340ms">
          <slot />
        </div>
      </div>
      <div v-if="foto" class="relative mx-auto w-[calc(100%-1.5rem)] max-w-[19rem] -translate-x-3 sm:w-full sm:max-w-sm sm:translate-x-0 lg:mr-4 xl:max-w-md">
        <!-- Arco champán desplazado: eco de la torre redondeada de la fachada y del monograma. -->
        <span aria-hidden="true" class="entrada absolute inset-0 translate-x-4 -translate-y-4 rounded-t-full border border-cobre-400/70" style="--retraso: 420ms" />
        <div class="cortina arco-suave relative aspect-[4/5]" style="--retraso: 200ms">
        <Foto :nombre="foto" :alt="fotoAlt ?? ''" sizes="(min-width: 1024px) 24rem, 90vw" prioridad />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  titulo?: string
  antetitulo?: string
  descripcion?: string
  foto?: string
  fotoAlt?: string
  ruta?: { label: string, to: string }[]
}>()
</script>
