<!-- Portada: composición editorial asimétrica. Texto a la izquierda; a la derecha el arco (forma
     propia de la marca, tomada del monograma y de la torre de la fachada) con una fotografía
     ilustrativa de piel y, apoyada en su base, una fotografía real de una cabina de la clínica.
     Debajo, una línea de credenciales verificadas en lugar de insignias flotantes. -->
<template>
  <section class="relative bg-marfil" :class="vigente ? 'pt-6 lg:pt-10' : 'pt-(--ui-header-height)'">
    <div class="mx-auto grid max-w-(--ui-container) gap-14 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:pb-24 2xl:px-20">
      <div class="lg:col-span-6 lg:self-center xl:col-span-5">
        <p class="text-[0.9375rem] text-morado-600">Clínica y farmacia dermatológica en {{ clinica.direccion.ciudad }}</p>
        <h1 class="titular mt-6 text-[2.9rem] sm:text-7xl xl:text-[5.25rem]">
          Piel sana y bonita, con criterio médico
        </h1>
        <p class="lectura mt-7 max-w-lg">
          Dermatología médica, cosmética y láser para ti y tu familia, de la mano de la {{ doctora.nombre }}, dermatóloga certificada, y su equipo.
        </p>
        <div class="mt-9 flex flex-col gap-3 sm:flex-row">
          <a :href="enlaceWhatsapp()" target="_blank" rel="noopener" class="boton boton-solido">
            <UIcon name="i-simple-icons-whatsapp" class="size-4" /> Agendar consulta
          </a>
          <NuxtLink to="/procedimientos" class="boton boton-linea">
            Ver tratamientos <UIcon name="i-lucide-arrow-right" class="flecha size-4" />
          </NuxtLink>
        </div>

        <nav aria-label="Tratamientos por necesidad" class="mt-14 max-w-xl">
          <p class="text-sm text-piedra-500">¿Qué te gustaría mejorar?</p>
          <ul class="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem] text-piedra-800">
            <li v-for="n in necesidades" :key="n.c">
              <NuxtLink :to="`/procedimientos?c=${n.c}`" class="enlace py-1 hover:text-morado-700">{{ n.label }}</NuxtLink>
            </li>
          </ul>
        </nav>
      </div>

      <div class="relative lg:col-span-6 xl:col-span-6 xl:col-start-7">
        <div class="cortina arco relative ml-auto aspect-[4/5] w-[88%] max-w-[36rem] sm:w-[78%] lg:w-[86%] 2xl:max-w-[50rem]" style="--retraso: 120ms">
          <Foto nombre="piel-luz" alt="Rostro de mujer con piel luminosa" sizes="(min-width: 1024px) 34rem, 88vw" posicion="40% 40%" prioridad />
        </div>
        <figure class="absolute bottom-0 left-0 w-[42%] max-w-[15rem] 2xl:max-w-[20rem] bg-marfil pr-3 pt-3 sm:w-[34%] lg:-left-4 lg:w-[38%]">
          <div class="aspect-[4/5] overflow-hidden">
            <Foto nombre="consulta" alt="Procedimiento facial en una cabina de Dermathelia" sizes="240px" posicion="30% 35%" />
          </div>
          <figcaption class="mt-2 text-xs text-piedra-500">Cabina de la clínica</figcaption>
        </figure>
      </div>
    </div>

    <!-- Credenciales verificadas -->
    <div class="border-y border-default bg-arena/50">
      <dl class="mx-auto grid max-w-(--ui-container) grid-cols-2 gap-y-5 px-5 py-6 text-sm sm:px-8 lg:grid-cols-4 lg:px-12 2xl:px-20">
        <div v-for="d in datos" :key="d.t" class="lg:border-l lg:border-default lg:pl-6 lg:first:border-0 lg:first:pl-0">
          <dt class="text-piedra-500">{{ d.t }}</dt>
          <dd class="mt-1 font-medium text-piedra-900">{{ d.v }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup lang="ts">
import { clinica, doctora, enlaceWhatsapp } from '~/data/clinica'

const { vigente } = usePromociones()

const necesidades = [
  { c: 'manchas', label: 'Manchas' },
  { c: 'acne', label: 'Acné' },
  { c: 'arrugas', label: 'Líneas de expresión' },
  { c: 'flacidez', label: 'Flacidez' },
  { c: 'luminosidad', label: 'Luminosidad' },
  { c: 'vello', label: 'Vello' },
  { c: 'lunares', label: 'Revisión de lunares' },
]
const datos = [
  { t: 'Certificación', v: 'Consejo Mexicano de Dermatología' },
  { t: 'Cédula de especialidad', v: '3271675' },
  { t: 'Atención', v: 'Adultos y niños' },
  { t: 'Farmacia', v: 'Dermocosmética en la clínica' },
]
</script>
