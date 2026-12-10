<template>
  <div>
    <SitioEncabezadoPagina
      antetitulo="Tecnología"
      descripcion="Plataformas de láser, luz pulsada, radiofrecuencia y diagnóstico digital. Cada tratamiento se indica tras una valoración dermatológica."
      foto="aparatologia"
      foto-alt="Equipo de aparatología en una cabina clara"
      :ruta="[{ label: 'Tecnología', to: '/tecnologia' }]"
    >
      <template #titulo>
        Equipos <em>especializados.</em>
      </template>
    </SitioEncabezadoPagina>

    <section class="border-t border-default">
      <div class="mx-auto max-w-(--ui-container) px-5 py-20 sm:px-8 sm:py-28 lg:px-12 2xl:px-20">
        <SitioListaTecnologia detalle />
      </div>
    </section>

    <section class="bg-lino">
      <div class="mx-auto grid max-w-(--ui-container) gap-x-6 gap-y-14 px-5 py-24 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-12 2xl:px-20">
        <SitioTarjetaProcedimiento v-for="(d, i) in fotos" :key="d.foto" v-revelar="i * 90" :d="d" :arco="i === 0" proporcion="aspect-[3/4]" sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 92vw" />
      </div>
      <p class="mx-auto max-w-(--ui-container) px-5 pb-16 text-xs text-piedra-500 sm:px-8 lg:px-12 2xl:px-20">Fotografías ilustrativas.</p>
    </section>

    <section class="mx-auto max-w-(--ui-container) px-5 py-20 sm:px-8 lg:px-12 2xl:px-20">
      <aside class="flex gap-5 bg-lino p-6 sm:p-8">
        <UIcon name="i-lucide-info" class="mt-0.5 size-5 shrink-0 text-morado-500" />
        <p class="text-sm leading-relaxed text-piedra-700">
          La disponibilidad de cada equipo, el número de sesiones y la indicación de cada tratamiento se confirman en consulta. Los nombres de los equipos son marcas de sus respectivos fabricantes.
        </p>
      </aside>
    </section>
  </div>
</template>

<script setup lang="ts">
import { categorias } from '~/data/servicios'

const fotos = [
  categorias[2]!.destacados[0]!,
  categorias[0]!.destacados[0]!,
  categorias[1]!.destacados[2]!,
  categorias[0]!.destacados[1]!,
]

useCompartir({
  titulo: 'Tecnología dermatológica',
  descripcion: 'Láser CO2 fraccionado, plataforma M22, Alma Q, Nanopore, Soprano Ice Platinum, Accent Prime, OxyGeneo, FotoFinder y Skin Vision en Dermathelia, Tuxtla Gutiérrez.',
})
</script>
