<template>
  <div>
    <SitioEncabezadoPagina
      antetitulo="Contacto"
      descripcion="Escríbanos por WhatsApp o llámenos para agendar su consulta. El equipo de la clínica le confirmará fecha y hora."
      :ruta="[{ label: 'Contacto', to: '/contacto' }]"
    >
      <template #titulo>
        Agende su <em>consulta.</em>
      </template>
      <div class="flex flex-col gap-3 sm:flex-row">
        <a :href="enlaceWhatsapp()" target="_blank" rel="noopener" class="boton boton-solido">
          Escribir por WhatsApp <UIcon name="i-lucide-arrow-right" class="flecha size-4" />
        </a>
        <a :href="enlaceTelefono(clinica.contacto.telefonos[0])" class="boton boton-linea">Llamar al {{ clinica.contacto.telefonos[0] }}</a>
      </div>
    </SitioEncabezadoPagina>

    <section class="mx-auto grid max-w-(--ui-container) gap-14 px-5 pb-24 sm:px-8 sm:pb-32 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:px-12 2xl:px-20">
      <SitioDatosContacto />
      <div class="arco-suave h-[30rem] lg:h-auto">
        <SitioMapa />
      </div>
    </section>

    <section class="bg-lino">
      <div class="mx-auto grid max-w-(--ui-container) gap-10 px-5 py-20 sm:px-8 md:grid-cols-3 lg:px-12 2xl:px-20">
        <div v-for="(p, i) in pasos" :key="p.titulo" v-revelar="i * 100">
          <span class="font-serif text-lg italic text-morado-500">{{ String(i + 1).padStart(2, '0') }}</span>
          <h2 class="mt-4 font-serif text-3xl font-light text-piedra-900">{{ p.titulo }}</h2>
          <p class="mt-3 text-[15px] leading-relaxed text-piedra-600">{{ p.texto }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { clinica, enlaceTelefono, enlaceWhatsapp } from '~/data/clinica'

const pasos = [
  { titulo: 'Escríbanos', texto: 'Envíe un mensaje por WhatsApp o llame a la clínica e indique el motivo de su consulta.' },
  { titulo: 'Confirmación', texto: 'El equipo de Dermathelia le propondrá fecha y hora disponibles y le confirmará su cita.' },
  { titulo: 'Su consulta', texto: 'Acuda a la clínica en Boulevard San Cristóbal 139. Si tiene estudios o tratamientos previos, tráigalos consigo.' },
]

useCompartir({
  titulo: 'Contacto y ubicación',
  descripcion: 'Agende su consulta en Dermathelia por WhatsApp o teléfono. Boulevard San Cristóbal 139, Col. Moctezuma, Tuxtla Gutiérrez, Chiapas.',
})
</script>
