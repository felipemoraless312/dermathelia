<!-- Tecnología: equipos con los que trabaja la clínica. En celular y tableta, cuadrícula compacta
     (equipo, uso y área); en escritorio, tabla editorial con fotografía. -->
<template>
  <section class="mx-auto max-w-(--ui-container) px-5 py-14 sm:px-8 sm:py-24 lg:px-12 lg:py-32 2xl:px-20">
    <div class="grid gap-8 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
      <div>
        <p v-revelar class="antetitulo">Tecnología</p>
        <h2 v-revelar="80" class="titular mt-5 text-[2.25rem] sm:mt-6 sm:text-6xl">
          Equipos <em>especializados.</em>
        </h2>
        <p v-revelar="140" class="lectura mt-4 max-w-sm text-[15px] sm:mt-6">
          Plataformas de láser, luz, radiofrecuencia y diagnóstico digital, operadas por personal capacitado.
        </p>
        <div v-revelar.cortina class="arco mt-12 hidden aspect-[4/5] w-full max-w-xs lg:block">
          <Foto nombre="depilacion-laser" alt="Sesión de tratamiento láser en una cabina clara" sizes="20rem" posicion="60% 50%" />
        </div>
      </div>
      <div>
        <SitioListaTecnologia class="hidden lg:block" />
        <ul class="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-default bg-morado-100 sm:grid-cols-3 lg:hidden">
          <li v-for="(t, i) in tecnologias" :key="t.equipo" class="bg-marfil" :class="{ 'col-span-2 sm:col-span-1': i === tecnologias.length - 1 && tecnologias.length % 2 }">
            <NuxtLink :to="`/servicios/${t.slug}`" class="flex h-full flex-col p-4 transition-colors active:bg-lino">
              <span class="text-[0.6875rem] font-medium text-cobre-700">{{ t.categoria.replace('Dermatología ', '').replace(/^./, c => c.toUpperCase()) }}</span>
              <span class="mt-1.5 font-serif text-[1.25rem] leading-[1.1] text-piedra-900">{{ t.equipo }}</span>
              <span class="mt-1 text-xs leading-snug text-piedra-500">{{ t.servicio }}</span>
            </NuxtLink>
          </li>
        </ul>
        <NuxtLink v-revelar to="/tecnologia" class="group mt-6 inline-flex sm:mt-10 items-center gap-3 text-[12px] font-medium text-piedra-900">
          <span class="enlace">Conocer la tecnología</span>
          <UIcon name="i-lucide-arrow-right" class="size-4 transition-transform duration-500 group-hover:translate-x-1" />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { tecnologias } from '~/data/tecnologia'
</script>
