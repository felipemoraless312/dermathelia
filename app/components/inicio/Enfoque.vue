<!-- Declaración de enfoque y franja de datos verificables (trayectoria, certificación, pacientes). -->
<template>
  <section class="mx-auto max-w-(--ui-container) px-5 py-24 sm:px-8 sm:py-32 lg:px-12 2xl:px-20 lg:py-40">
    <div class="grid gap-12 lg:grid-cols-[1fr_2.2fr] lg:gap-20">
      <p v-revelar class="antetitulo self-start">
        La clínica
      </p>
      <div>
        <p v-revelar class="titular text-[2rem] leading-[1.18] sm:text-[2.75rem] lg:text-[3.25rem]">
          Dermathelia reúne en un mismo lugar la <em>consulta dermatológica,</em> los tratamientos cosméticos y láser, y una <em>farmacia especializada</em> para dar continuidad a cada tratamiento.
        </p>
      </div>
    </div>

    <dl class="mt-20 grid border-t border-default sm:grid-cols-3 lg:mt-28">
      <div v-for="(d, i) in datos" :key="d.titulo" v-revelar="i * 120" class="border-b border-default py-8 sm:border-b-0 sm:px-8 sm:py-10 sm:first:pl-0 sm:[&:not(:last-child)]:border-r">
        <dt class="text-[0.8125rem] font-medium text-piedra-500">
          {{ d.titulo }}
        </dt>
        <dd class="mt-4 font-serif text-[1.75rem] font-light leading-snug text-piedra-900">
          {{ d.valor }}
        </dd>
      </div>
    </dl>
  </section>
</template>

<script setup lang="ts">
import { clinica, doctora } from '~/data/clinica'

const datos = [
  { titulo: 'Trayectoria', valor: clinica.trayectoria },
  { titulo: 'Certificación', valor: `${doctora.certificacion.consejo}` },
  { titulo: 'Atención', valor: `${clinica.enfoque} · ${clinica.pacientes.toLowerCase()}` },
]
</script>
