<!-- Fuentes y licencias de las imágenes del sitio (app/data/creditos.ts). -->
<template>
  <div>
    <SitioEncabezadoPagina
      antetitulo="Información legal"
      titulo="Créditos de imagen"
      descripcion="Fuentes y licencias de las fotografías utilizadas en este sitio."
      :ruta="[{ label: 'Créditos', to: '/creditos' }]"
    />
    <section class="border-t border-default px-5 py-20 sm:px-8 sm:py-24">
      <SitioTexto>
        <h2>Fotografías de la clínica</h2>
        <p>
          Las fotografías de la Dra. Fanny Kramsky Soto, de las instalaciones y del equipo pertenecen a {{ clinica.marca }} y fueron publicadas por la clínica en su sitio web.
        </p>

        <h2>Fotografías ilustrativas</h2>
        <p>
          Las siguientes imágenes provienen de Pexels y se usan bajo la <a href="https://www.pexels.com/license/" target="_blank" rel="noopener">Licencia Pexels</a>. Son ilustrativas: no muestran a la clínica, a su equipo ni a sus pacientes.
        </p>
      </SitioTexto>
      <ul class="mx-auto mt-10 grid max-w-3xl gap-px bg-piedra-900/10 sm:grid-cols-2">
        <li v-for="(c, nombre) in creditos" :key="nombre" class="flex gap-4 bg-marfil p-4">
          <span class="block size-16 shrink-0 overflow-hidden">
            <Foto :nombre="nombre" alt="" sizes="64px" />
          </span>
          <span class="min-w-0 text-sm">
            <span class="block truncate font-medium text-piedra-900">{{ c.titulo }}</span>
            <span class="block text-piedra-600">{{ c.autor }} · {{ c.licencia }}</span>
            <a :href="c.fuente" target="_blank" rel="noopener" class="enlace text-xs text-morado-500">Ver en Pexels</a>
          </span>
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup lang="ts">
import { clinica } from '~/data/clinica'
import { creditos } from '~/data/creditos'

useCompartir({ titulo: 'Créditos de imagen', descripcion: 'Fuentes y licencias de las fotografías del sitio de Dermathelia.' })
</script>
