<template>
  <UApp :locale="es" :tooltip="{ delayDuration: 200 }">
    <NuxtLoadingIndicator color="var(--color-cobre-400)" :height="2" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

<script setup lang="ts">
import { es } from '@nuxt/ui/locale'
import { clinica, doctora } from '~/data/clinica'
import { categorias } from '~/data/servicios'

// Imagen y URL al compartir cualquier página (cada página afina título y descripción).
useCompartir()

// Datos estructurados (schema.org) para buscadores: clínica dermatológica y su médica.
const base = baseUrl()
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'MedicalClinic',
      'name': `${clinica.marca} · ${clinica.nombre}`,
      'description': `${clinica.especialidades}. ${clinica.enfoque}.`,
      'medicalSpecialty': 'Dermatology',
      'url': base || undefined,
      'image': base ? `${base}/img/marca/compartir.jpg` : undefined,
      'telephone': `+52 ${clinica.contacto.telefonos[0]}`,
      'email': clinica.contacto.correo,
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': `${clinica.direccion.calle}, ${clinica.direccion.colonia}`,
        'postalCode': clinica.direccion.cp,
        'addressLocality': clinica.direccion.ciudad,
        'addressRegion': clinica.direccion.estado,
        'addressCountry': 'MX',
      },
      'geo': { '@type': 'GeoCoordinates', 'latitude': clinica.direccion.lat, 'longitude': clinica.direccion.lng },
      'hasMap': clinica.direccion.mapa,
      'sameAs': [clinica.redes.facebook, clinica.redes.instagram],
      'availableService': categorias.map(c => ({ '@type': 'MedicalProcedure', 'name': c.titulo })),
      'employee': {
        '@type': 'Physician',
        'name': doctora.nombre,
        'medicalSpecialty': 'Dermatology',
      },
    }),
  }],
})
</script>
