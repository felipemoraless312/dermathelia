<template>
  <NuxtLayout>
    <section class="grano flex min-h-svh items-center bg-marfil pt-(--ui-header-height)">
      <div class="mx-auto max-w-(--ui-container) px-5 py-24 sm:px-8 lg:px-12 2xl:px-20">
        <p class="antetitulo">Error {{ error?.statusCode }}</p>
        <h1 class="titular mt-6 text-6xl sm:text-8xl">
          {{ error?.statusCode === 404 ? 'Página' : 'Algo' }} <em>{{ error?.statusCode === 404 ? 'no encontrada.' : 'salió mal.' }}</em>
        </h1>
        <p class="lectura mt-8 max-w-md">
          {{ error?.statusCode === 404 ? 'La dirección que buscó no existe o cambió.' : 'Ocurrió un error inesperado. Intente de nuevo en unos momentos.' }}
        </p>
        <div class="mt-10 flex flex-col gap-3 sm:flex-row">
          <button type="button" class="boton boton-solido" @click="clearError({ redirect: '/' })">Volver al inicio</button>
          <button type="button" class="boton boton-linea" @click="clearError({ redirect: '/servicios' })">Ver servicios</button>
        </div>
      </div>
    </section>
  </NuxtLayout>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
useHead({ title: 'Página no encontrada' })
</script>
