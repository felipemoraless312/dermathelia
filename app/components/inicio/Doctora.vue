<!-- La doctora: retrato real en arco, formación y credenciales. -->
<template>
  <section class="mx-auto max-w-(--ui-container) px-5 py-24 sm:px-8 sm:py-32 lg:px-12 2xl:px-20 lg:py-40">
    <div class="grid items-center gap-14 lg:grid-cols-[0.85fr_1fr] lg:gap-24">
      <figure class="relative mx-auto w-full max-w-md lg:mx-0">
        <div v-revelar.cortina class="arco relative aspect-[4/5] w-full">
          <Foto :nombre="doctora.fotoCompleta" :alt="`La ${doctora.nombre} junto a un equipo láser en su clínica`" sizes="(min-width: 1024px) 28rem, 90vw" posicion="50% 30%" />
        </div>
        <figcaption class="mt-4 flex items-center justify-between text-[0.8125rem] text-piedra-500">
          <span>{{ doctora.nombre }}</span>
          <span>{{ doctora.cargo.split(' · ')[0] }}</span>
        </figcaption>
      </figure>

      <div>
        <p v-revelar class="antetitulo">La doctora</p>
        <h2 v-revelar="80" class="titular mt-6 text-[2.5rem] sm:text-6xl lg:text-[4.5rem]">
          Dra. Fanny <em>Kramsky Soto</em>
        </h2>
        <p v-revelar="140" class="mt-5 text-[13px] font-medium text-morado-500">
          {{ doctora.especialidad }}
        </p>
        <ol v-revelar="200" class="mt-10 space-y-5">
          <li v-for="(f, i) in doctora.formacion" :key="f.titulo" class="grid grid-cols-[2rem_1fr] gap-3">
            <span class="pt-0.5 font-serif text-sm italic text-morado-500">{{ String(i + 1).padStart(2, '0') }}</span>
            <span>
              <span class="block text-[16px] font-medium text-piedra-900">{{ f.titulo }}</span>
              <span class="block text-sm text-piedra-600">{{ f.institucion }}</span>
            </span>
          </li>
        </ol>
        <div v-revelar="260" class="mt-12">
          <SitioCredenciales />
        </div>
        <NuxtLink v-revelar="300" to="/la-doctora" class="group mt-10 inline-flex items-center gap-3 text-[12px] font-medium text-piedra-900">
          <span class="enlace">Conocer su trayectoria</span>
          <UIcon name="i-lucide-arrow-right" class="size-4 transition-transform duration-500 group-hover:translate-x-1" />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { doctora } from '~/data/clinica'
</script>
