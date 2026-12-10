<!-- Filosofía de atención: sección editorial sobre el valor del cuidado dermatológico.
     Texto institucional general; no se atribuye ninguna declaración a la doctora. -->
<template>
  <section class="relative isolate overflow-hidden bg-morado-900 text-marfil">
    <div class="absolute inset-0 -z-10 opacity-35">
      <Foto nombre="sombra-planta" alt="" sizes="100vw" />
    </div>
    <div class="absolute inset-0 -z-10 bg-gradient-to-b from-morado-900/40 via-morado-900/70 to-morado-900" />

    <div class="mx-auto max-w-(--ui-container) px-5 py-28 sm:px-8 sm:py-36 lg:px-12 2xl:px-20 lg:py-44">
      <p v-revelar class="antetitulo text-marfil/70! before:bg-cobre-300!">Filosofía de atención</p>
      <h2 v-revelar="80" class="titular mt-8 max-w-5xl text-[2.6rem] text-marfil! sm:text-6xl lg:text-[5.25rem]">
        La piel es el órgano más extenso del cuerpo. <em class="text-cobre-200!">Cuidarla es cuidar de usted.</em>
      </h2>

      <ol class="mt-20 grid gap-px overflow-hidden bg-marfil/12 sm:grid-cols-3 lg:mt-28">
        <li v-for="(p, i) in principios" :key="p.titulo" v-revelar="i * 140" class="bg-morado-900/80 p-8 lg:p-10">
          <span class="font-serif text-lg italic text-cobre-200">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3 class="mt-6 font-serif text-[1.75rem] font-light leading-tight text-marfil">{{ p.titulo }}</h3>
          <p class="mt-4 text-[15px] leading-relaxed text-marfil/65">{{ p.texto }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup lang="ts">
const principios = [
  {
    titulo: 'Primero, el diagnóstico',
    texto: 'Antes de cualquier tratamiento, una valoración médica que identifique con precisión lo que la piel necesita.',
  },
  {
    titulo: 'Un plan para cada piel',
    texto: 'Cada paciente es distinto. Las indicaciones se adaptan a su tipo de piel, su historia y sus objetivos.',
  },
  {
    titulo: 'Continuidad en el cuidado',
    texto: 'Consulta, procedimientos y farmacia en un mismo lugar, para acompañar el tratamiento de principio a fin.',
  },
]
</script>
