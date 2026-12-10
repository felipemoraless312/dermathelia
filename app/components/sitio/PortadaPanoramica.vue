<!-- Portada panorámica para páginas de servicios: fotografía a todo lo ancho con acercamiento
     lento, velo ciruela para la lectura, ruta, titular llamadas a la acción y datos
     clave en una línea con filete. -->
<template>
  <section class="relative isolate flex min-h-[38rem] items-end overflow-hidden bg-morado-800 text-marfil sm:min-h-[44rem] lg:min-h-[min(52rem,92svh)]">
    <div class="acercar absolute inset-0 -z-20">
      <Foto :nombre="foto" :alt="alt" sizes="100vw" :posicion="posicion" prioridad />
    </div>
    <!-- Velos: lateral para el texto, inferior para fundir con la página -->
    <div class="absolute inset-0 -z-10 bg-gradient-to-r from-morado-950/90 via-morado-950/55 to-morado-950/5" />
    <div class="absolute inset-0 -z-10 bg-gradient-to-t from-morado-950/85 via-transparent to-morado-950/40" />

    <div class="mx-auto w-full max-w-(--ui-container) px-5 pb-14 pt-[calc(var(--ui-header-height)+5rem)] sm:px-8 sm:pb-20 lg:px-12 2xl:px-20">
      <nav aria-label="Ruta" class="entrada flex flex-wrap items-center gap-2 text-[0.8125rem] text-marfil/70">
        <NuxtLink to="/" class="enlace hover:text-marfil">Inicio</NuxtLink>
        <template v-for="r in ruta" :key="r.to">
          <span aria-hidden="true">/</span>
          <NuxtLink :to="r.to" class="enlace hover:text-marfil">{{ r.label }}</NuxtLink>
        </template>
      </nav>

      <p v-if="antetitulo" class="entrada mt-10 text-[0.9375rem] text-cobre-200" style="--retraso: 80ms">{{ antetitulo }}</p>
      <h1 class="entrada mt-5 max-w-4xl font-serif text-[2.5rem] font-normal leading-[1.02] sm:text-6xl lg:text-[5rem]" style="--retraso: 160ms">
        <slot name="titulo" />
      </h1>
      <p v-if="descripcion" class="entrada mt-7 max-w-xl text-[17px] leading-relaxed text-marfil/80" style="--retraso: 260ms">{{ descripcion }}</p>
      <div v-if="$slots.default" class="entrada mt-9 flex flex-wrap gap-3" style="--retraso: 340ms">
        <slot />
      </div>

      <dl v-if="insignias?.length" class="entrada mt-14 grid max-w-3xl gap-x-10 gap-y-4 border-t border-white/20 pt-6 sm:grid-cols-3" style="--retraso: 460ms">
        <div v-for="d in insignias" :key="d.texto">
          <dt class="text-[0.9375rem] font-medium">{{ d.texto }}</dt>
          <dd v-if="d.detalle" class="mt-0.5 text-sm text-marfil/65">{{ d.detalle }}</dd>
        </div>
      </dl>
    </div>

    <p class="absolute bottom-3 right-5 text-xs text-marfil/45 sm:right-8">Fotografía ilustrativa</p>
  </section>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  foto: string
  alt: string
  posicion?: string
  antetitulo?: string
  descripcion?: string
  ruta?: { label: string, to: string }[]
  insignias?: { icono: string, texto: string, detalle?: string }[]
}>(), { posicion: '50% 50%' })
</script>

<style scoped>
.acercar { animation: acercar 14s ease-out forwards; }
@keyframes acercar { from { transform: scale(1.1); } to { transform: scale(1); } }
@media (prefers-reduced-motion: reduce) { .acercar { animation: none; } }
</style>
