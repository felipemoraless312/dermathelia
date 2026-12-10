<!-- Farmacia dermatológica como escaparate: foto real de productos de la clínica, compra por
     necesidad (pedido por WhatsApp) y cinta de marcas. Sin precios ni inventario. -->
<template>
  <section class="relative isolate overflow-hidden bg-lino py-24 sm:py-32">
    <div class="mx-auto max-w-(--ui-container) px-5 sm:px-8 lg:px-12 2xl:px-20">
      <div class="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div>
          <p v-revelar class="antetitulo">Farmacia dermatológica</p>
          <h2 v-revelar="80" class="titular mt-6 text-[2.5rem] sm:text-6xl lg:text-7xl">
            Tu rutina, <em>en un solo lugar</em>
          </h2>
        </div>
        <p v-revelar="140" class="max-w-md text-[15px] leading-relaxed text-piedra-600">
          Medicamentos y dermocosméticos de marcas especializadas, con la orientación del equipo que te atiende. Pregunta por disponibilidad y te lo apartamos.
        </p>
      </div>

      <div class="mt-14 grid gap-5 lg:grid-cols-[0.9fr_1.4fr]">
        <!-- Foto real -->
        <div v-revelar.cortina class="relative min-h-[26rem] overflow-hidden rounded-lg bg-morado-800">
          <Foto nombre="promo-farmacia" alt="Productos dermatológicos de la farmacia de Dermathelia presentados en una charola" sizes="(min-width: 1024px) 34rem, 92vw" posicion="50% 60%" />
          <div class="absolute inset-0 bg-gradient-to-t from-morado-950/90 via-morado-950/10 to-transparent" />
          <div class="absolute inset-x-0 bottom-0 p-7 text-marfil">
            <p class="text-[0.8125rem] font-medium text-cobre-200">En la clínica</p>
            <p class="mt-2 font-serif text-3xl leading-tight">Surte tu tratamiento al salir de consulta</p>
            <a :href="enlaceWhatsapp('Hola, quisiera consultar la disponibilidad de un producto en la farmacia de Dermathelia.')" target="_blank" rel="noopener" class="boton mt-6 bg-white text-morado-900 hover:bg-arena">
              <UIcon name="i-lucide-shopping-bag" class="size-4" /> Consultar disponibilidad
            </a>
          </div>
        </div>

        <!-- Compra por necesidad -->
        <ul class="grid gap-4 sm:grid-cols-2">
          <li v-for="(l, i) in lineas" :key="l.titulo" v-revelar="(i % 2) * 90">
            <a :href="enlaceWhatsapp(`Hola, busco productos de ${l.titulo.toLowerCase()} en la farmacia de Dermathelia.`)" target="_blank" rel="noopener" class="suave suave-hover group flex h-full items-start gap-5 p-6">
              <span class="flex size-10 shrink-0 items-center justify-center text-morado-600">
                <UIcon :name="ICONOS[i] ?? 'i-lucide-sparkles'" class="size-6" />
              </span>
              <span class="flex-1">
                <span class="block font-serif text-[1.6rem] leading-tight text-piedra-900">{{ l.titulo }}</span>
                <span class="mt-1.5 block text-sm leading-snug text-piedra-600">{{ l.texto }}</span>
                <span class="mt-4 inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-morado-700">
                  <span class="enlace">Pedir información</span><UIcon name="i-lucide-arrow-up-right" class="size-3.5" />
                </span>
              </span>
            </a>
          </li>
        </ul>
      </div>
    </div>

    <!-- Marcas -->
    <div class="mt-20">
      <p class="text-center text-[0.8125rem] font-medium text-piedra-500">Marcas que encontrarás</p>
      <div class="relative mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <div class="cinta items-center" style="animation-duration: 60s">
          <template v-for="n in 2" :key="n">
            <span v-for="m in marcas" :key="`${n}-${m.nombre}`" :aria-hidden="n === 2 ? 'true' : undefined" class="marca flex h-24 shrink-0 items-center px-8 sm:px-12">
              <img v-if="m.logo" :src="`/img/marcas/${m.logo}.webp`" :alt="m.nombre" loading="lazy" decoding="async" class="h-auto max-h-11 w-auto max-w-[11rem] opacity-70 grayscale transition duration-500 hover:scale-105 hover:opacity-100 hover:grayscale-0 sm:max-h-12 sm:max-w-[13rem]">
              <span v-else class="whitespace-nowrap font-serif text-3xl text-morado-800/80 sm:text-4xl">{{ m.nombre }}</span>
            </span>
          </template>
        </div>
      </div>
      <p class="mx-auto mt-6 max-w-xl px-5 text-center text-xs text-piedra-500">Los nombres son marcas de sus respectivos titulares. La disponibilidad de cada producto se confirma en la clínica.</p>
      <div class="mt-8 text-center">
        <NuxtLink to="/servicios/farmacia-dermatologica" class="boton boton-linea">Conocer la farmacia</NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { enlaceWhatsapp } from '~/data/clinica'
import { lineas, marcas } from '~/data/farmacia'

const ICONOS = ['i-lucide-sun', 'i-lucide-sparkle', 'i-lucide-droplet', 'i-lucide-wind', 'i-lucide-flask-round', 'i-lucide-pill']
</script>
