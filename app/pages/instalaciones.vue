<template>
  <div>
    <SitioEncabezadoPagina
      antetitulo="Instalaciones"
      :descripcion="`Fotografías de la clínica en ${clinica.direccion.calle}, ${clinica.direccion.colonia}, ${clinica.direccion.ciudad}.`"
      :ruta="[{ label: 'Instalaciones', to: '/instalaciones' }]"
    >
      <template #titulo>
        Nuestra <em>clínica.</em>
      </template>
    </SitioEncabezadoPagina>

    <section class="mx-auto max-w-(--ui-container) px-5 pb-24 sm:px-8 sm:pb-32 lg:px-12 2xl:px-20">
      <SitioGaleria :fotos="instalaciones" modo="mosaico" />
      <p class="mt-12 text-sm text-piedra-500">
        Fotografías de la propia clínica. Seleccione cualquier imagen para ampliarla.
      </p>
    </section>

    <section class="bg-lino">
      <div class="mx-auto grid max-w-(--ui-container) items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:px-12 2xl:px-20">
        <div>
          <p class="antetitulo">Visítenos</p>
          <h2 class="titular mt-6 text-[2.5rem]">{{ clinica.direccion.calle }}, <em>{{ clinica.direccion.colonia }}.</em></h2>
          <div class="mt-10 flex flex-col gap-3 sm:flex-row">
            <a :href="clinica.direccion.mapa" target="_blank" rel="noopener" class="boton boton-solido">Cómo llegar <UIcon name="i-lucide-arrow-up-right" class="size-4" /></a>
            <NuxtLink to="/contacto" class="boton boton-linea">Contacto</NuxtLink>
          </div>
        </div>
        <div class="arco-suave h-[24rem]">
          <SitioMapa />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { clinica } from '~/data/clinica'
import { instalaciones } from '~/data/instalaciones'

useCompartir({
  titulo: 'Instalaciones',
  descripcion: 'Conozca las instalaciones de Dermathelia, clínica y farmacia dermatológica en Boulevard San Cristóbal 139, Tuxtla Gutiérrez.',
  imagen: '/img/clinica/fachada-1200.webp',
})
</script>
