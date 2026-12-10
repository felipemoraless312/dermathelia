<!-- Publicaciones reales de la clínica en Instagram (@dermatheliaclinica). Imágenes propias de
     la clínica tomadas de su perfil público; enlazan al perfil. -->
<template>
  <section class="relative isolate overflow-hidden degradado-suave py-24 sm:py-32">
    <div class="mx-auto max-w-(--ui-container) px-5 sm:px-8 lg:px-12 2xl:px-20">
      <div class="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div>
          <p v-revelar class="antetitulo">En redes</p>
          <h2 v-revelar="80" class="titular mt-6 text-[2.5rem] sm:text-6xl">
            Consejos, novedades <span class="firma block">y mucho cariño</span>
          </h2>
        </div>
        <div v-revelar="140" class="flex flex-col gap-4 lg:items-end">
          <p class="max-w-sm text-[15px] leading-relaxed text-piedra-600 lg:text-right">Tips de cuidado, promociones y el día a día de la clínica, directo de nuestro Instagram.</p>
          <a :href="clinica.redes.instagram" target="_blank" rel="noopener" class="boton boton-solido">
            <UIcon name="i-lucide-instagram" class="size-4" /> @dermatheliaclinica
          </a>
        </div>
      </div>

      <ul class="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <li v-for="(p, i) in posts" :key="p.foto" v-revelar="(i % 4) * 90" :class="i % 4 === 1 || i % 4 === 3 ? 'lg:translate-y-10' : ''">
          <a :href="clinica.redes.instagram" target="_blank" rel="noopener" class="group relative block aspect-[4/5] overflow-hidden rounded-lg bg-lino" :aria-label="`Ver en Instagram: ${p.alt}`">
            <Foto :nombre="p.foto" :alt="p.alt" sizes="(min-width: 1024px) 22vw, 46vw" class="transition-transform duration-[1.4s] ease-(--ease-salida) group-hover:scale-[1.06]" />
            <span class="absolute inset-0 flex items-end bg-gradient-to-t from-morado-950/70 via-morado-950/0 to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <span class="flex items-center gap-2 text-xs font-semibold text-marfil"><UIcon name="i-lucide-instagram" class="size-4" /> Ver publicación</span>
            </span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { clinica } from '~/data/clinica'

const posts = [
  { foto: 'ig-doctora', alt: 'La Dra. Fanny Kramsky Soto con bata, en una publicación institucional de Dermathelia' },
  { foto: 'ig-acne', alt: 'Publicación «Los mejores tratamientos para el acné»' },
  { foto: 'ig-led', alt: 'Paciente durante una sesión de terapia de luz en Dermathelia' },
  { foto: 'ig-manchas', alt: 'Publicación «Tips para cuidar y mejorar las manchas»' },
  { foto: 'ig-dia-medico', alt: 'La Dra. Fanny Kramsky Soto en la publicación «Feliz día del médico»' },
  { foto: 'ig-adolescentes', alt: 'Publicación «El acné en adolescentes se puede tratar»' },
  { foto: 'ig-agosto', alt: 'Publicación de promociones de agosto con un tratamiento facial' },
  { foto: 'ig-checklist', alt: 'Publicación «Checklist: hábitos que mejoran tu acné»' },
]
</script>
