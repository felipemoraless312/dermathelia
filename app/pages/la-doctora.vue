<template>
  <div>
    <SitioEncabezadoPagina
      :antetitulo="doctora.cargo"
      :descripcion="`${doctora.especialidad}. Directora de Dermathelia, clínica y farmacia dermatológica en ${clinica.direccion.ciudad}.`"
      :foto="doctora.foto"
      :foto-alt="`Retrato de la ${doctora.nombre} con bata médica en su clínica`"
      :ruta="[{ label: 'La doctora', to: '/la-doctora' }]"
    >
      <template #titulo>
        Dra. Fanny <em>Kramsky Soto</em>
      </template>
    </SitioEncabezadoPagina>

    <!-- Formación -->
    <section class="border-t border-default">
      <div class="mx-auto grid max-w-(--ui-container) gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[1fr_2fr] lg:gap-20 lg:px-12 2xl:px-20">
        <div>
          <p v-revelar class="antetitulo">Formación</p>
          <h2 v-revelar="80" class="titular mt-6 text-[2.5rem]">Preparación <em>académica.</em></h2>
        </div>
        <ol class="border-t border-default">
          <li v-for="(f, i) in doctora.formacion" :key="f.titulo" v-revelar="i * 80" class="grid grid-cols-[3rem_1fr] gap-4 border-b border-default py-8 sm:grid-cols-[4rem_1fr]">
            <span class="font-serif text-xl italic text-morado-500">{{ String(i + 1).padStart(2, '0') }}</span>
            <div>
              <h3 class="font-serif text-[1.875rem] font-normal leading-tight text-piedra-900">{{ f.titulo }}</h3>
              <p class="mt-2 text-[15px] text-piedra-600">{{ f.institucion }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <!-- Trayectoria -->
    <section class="border-t border-default">
      <div class="mx-auto grid max-w-(--ui-container) gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[1fr_2fr] lg:gap-20 lg:px-12 2xl:px-20">
        <div>
          <p v-revelar class="antetitulo">Trayectoria</p>
          <h2 v-revelar="80" class="titular mt-6 text-[2.5rem]">Práctica hospitalaria <em>y docencia.</em></h2>
          <p v-revelar="140" class="lectura mt-6">{{ doctora.experiencia }}, con recertificación constante ante el {{ doctora.certificacion.consejo }}.</p>
        </div>
        <ol class="border-t border-default">
          <li v-for="(t, i) in doctora.trayectoria" :key="t.lugar" v-revelar="i * 80" class="grid grid-cols-[3rem_1fr] gap-4 border-b border-default py-8 sm:grid-cols-[4rem_1fr]">
            <span class="font-serif text-xl italic text-morado-500">{{ String(i + 1).padStart(2, '0') }}</span>
            <div>
              <h3 class="font-serif text-[1.875rem] font-normal leading-tight text-piedra-900">{{ t.titulo }}</h3>
              <p class="mt-2 text-[15px] text-piedra-600">{{ t.lugar }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <!-- Credenciales -->
    <section class="bg-lino">
      <div class="mx-auto max-w-(--ui-container) px-5 py-24 sm:px-8 sm:py-32 lg:px-12 2xl:px-20">
        <div class="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <p v-revelar class="antetitulo">Credenciales</p>
            <h2 v-revelar="80" class="titular mt-6 text-[2.5rem]">Certificación <em>y registro.</em></h2>
            <p v-revelar="140" class="lectura mt-6">
              Los números de cédula pueden consultarse en el Registro Nacional de Profesionistas de la Secretaría de Educación Pública.
            </p>
            <a v-revelar="180" href="https://www.cedulaprofesional.sep.gob.mx/" target="_blank" rel="noopener" class="group mt-6 inline-flex items-center gap-2 text-[0.8125rem] font-medium text-piedra-900">
              <span class="enlace">Consultar cédula profesional</span>
              <UIcon name="i-lucide-arrow-up-right" class="size-4" />
            </a>
          </div>
          <div v-revelar="120">
            <SitioCredenciales />
          </div>
        </div>
      </div>
    </section>

    <!-- En la clínica (fotografía real) -->
    <section class="mx-auto max-w-(--ui-container) px-5 py-24 sm:px-8 sm:py-32 lg:px-12 2xl:px-20">
      <figure>
        <div v-revelar.cortina class="aspect-[3/2] w-full overflow-hidden sm:aspect-[21/10]">
          <Foto nombre="recepcion" alt="La Dra. Fanny Kramsky Soto con su equipo en la recepción de Dermathelia" sizes="(min-width: 1536px) 84rem, 100vw" posicion="50% 45%" />
        </div>
        <figcaption class="mt-5 flex flex-col justify-between gap-2 text-[0.8125rem] font-medium text-piedra-500 sm:flex-row">
          <span>La doctora y su equipo en la recepción de la clínica</span>
          <span>{{ clinica.direccion.calle }}</span>
        </figcaption>
      </figure>
      <div class="mt-16 flex flex-col items-start justify-between gap-8 border-t border-default pt-12 lg:flex-row lg:items-center">
        <p class="titular text-4xl sm:text-5xl">Agende una consulta con la <em>{{ doctora.nombreCorto }}.</em></p>
        <a :href="enlaceWhatsapp()" target="_blank" rel="noopener" class="boton boton-solido shrink-0">
          Agendar por WhatsApp <UIcon name="i-lucide-arrow-right" class="flecha size-4" />
        </a>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { clinica, doctora, enlaceWhatsapp } from '~/data/clinica'

useCompartir({
  titulo: 'Dra. Fanny Kramsky Soto, dermatóloga',
  descripcion: 'Dermatóloga certificada por el Consejo Mexicano de Dermatología. Egresada de la UANL, con posgrado en Dermatología, Micología y Leprología en el Centro Dermatológico «Dr. Ladislao de la Pascua».',
  imagen: '/img/clinica/doctora-720.webp',
})
</script>
