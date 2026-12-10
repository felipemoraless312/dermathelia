<template>
  <div>
    <SitioEncabezadoPagina
      :antetitulo="campana.titulo"
      :descripcion="vigente ? `${campana.vigencia} ${campana.condiciones}` : 'Por ahora no hay una campaña vigente. Pregúntanos por WhatsApp por las promociones del mes.'"
      foto="promo-portada"
      foto-alt="Pieza de la campaña «Promociones de diciembre» de Dermathelia"
      :ruta="[{ label: 'Promociones', to: '/promociones' }]"
    >
      <template #titulo>
        <template v-if="vigente">Promociones <em>de diciembre.</em></template>
        <template v-else>Promociones <em>del mes.</em></template>
      </template>
      <a :href="enlaceWhatsapp('Hola, quisiera información sobre las promociones de Dermathelia.')" target="_blank" rel="noopener" class="boton boton-solido mt-10">
        Preguntar por WhatsApp <UIcon name="i-lucide-arrow-right" class="flecha size-4" />
      </a>
    </SitioEncabezadoPagina>

    <section v-if="vigente" class="border-t border-default">
      <div class="mx-auto max-w-(--ui-container) px-5 py-20 sm:px-8 sm:py-28 lg:px-12 2xl:px-20">
        <ul class="grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          <li v-for="(p, i) in promociones" :key="p.id" v-revelar="(i % 3) * 100" class="flex flex-col">
            <button v-if="p.pieza" type="button" class="group relative block aspect-[4/5] overflow-hidden bg-lino" :aria-label="`Ver la pieza de la promoción ${p.titulo}`" @click="verPieza(p.id)">
              <Foto :nombre="p.pieza" :alt="`Pieza de la promoción ${p.titulo}`" sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 92vw" class="transition-transform duration-1000 ease-(--ease-salida) group-hover:scale-[1.03]" />
              <span class="absolute bottom-4 right-4 flex size-11 items-center justify-center rounded-full bg-marfil/90 text-piedra-900 opacity-0 transition-opacity duration-500 group-hover:opacity-100"><UIcon name="i-lucide-expand" class="size-4" /></span>
            </button>
            <p class="mt-6 text-[0.8125rem] font-medium text-piedra-500">{{ p.titulo }}</p>
            <p class="mt-3 font-serif text-5xl leading-none text-morado-500">{{ p.oferta }}</p>
            <p class="mt-3 text-[15px] leading-relaxed text-piedra-600">{{ p.detalle }}</p>
            <div class="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-6">
              <NuxtLink v-if="p.proc" :to="`/procedimientos?p=${p.proc}`" class="group inline-flex items-center gap-2 text-[0.8125rem] font-medium text-piedra-900">
                <span class="enlace">Cómo funciona</span><UIcon name="i-lucide-arrow-right" class="size-3.5 transition-transform group-hover:translate-x-1" />
              </NuxtLink>
              <NuxtLink v-else to="/servicios/farmacia-dermatologica" class="group inline-flex items-center gap-2 text-[0.8125rem] font-medium text-piedra-900">
                <span class="enlace">Ver farmacia</span><UIcon name="i-lucide-arrow-right" class="size-3.5 transition-transform group-hover:translate-x-1" />
              </NuxtLink>
              <a :href="enlaceWhatsapp(`Hola, quisiera aprovechar la promoción de ${p.titulo} (${p.oferta}).`)" target="_blank" rel="noopener" class="inline-flex items-center gap-2 text-[0.8125rem] font-medium text-piedra-600 hover:text-morado-500">
                <span class="enlace">Apartar</span><UIcon name="i-lucide-arrow-up-right" class="size-3.5" />
              </a>
            </div>
          </li>
        </ul>

        <aside class="mt-20 flex gap-5 bg-lino p-6 sm:p-8">
          <UIcon name="i-lucide-info" class="mt-0.5 size-5 shrink-0 text-morado-500" />
          <p class="text-sm leading-relaxed text-piedra-700">
            {{ campana.vigencia }} {{ campana.condiciones }} Los precios están en pesos mexicanos. Cada tratamiento requiere valoración dermatológica previa.
          </p>
        </aside>
      </div>
    </section>

    <SitioVisor v-model:abierto="visor" v-model:indice="indiceVisor" :fotos="piezas" />
  </div>
</template>

<script setup lang="ts">
import { enlaceWhatsapp } from '~/data/clinica'

const { vigente, campana, promociones } = usePromociones()

const piezas = promociones.filter(p => p.pieza).map(p => ({ foto: p.pieza!, titulo: p.titulo, alt: `${p.titulo}: ${p.oferta} ${p.detalle}` }))
const visor = ref(false)
const indiceVisor = ref(0)
function verPieza(id: string) {
  indiceVisor.value = piezas.findIndex(x => x.titulo === promociones.find(p => p.id === id)?.titulo)
  visor.value = true
}

useCompartir({
  titulo: 'Promociones',
  descripcion: 'Promociones de diciembre en Dermathelia, Tuxtla Gutiérrez: toxina botulínica, láser CO2, barra de faciales, radiofrecuencia, micropunción y marcas seleccionadas.',
})
</script>
