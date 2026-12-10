<!-- Panel lateral con la explicación completa de un procedimiento. -->
<template>
  <USlideover
    v-model:open="abierto"
    :title="p?.nombre ?? 'Procedimiento'"
    :description="p?.base"
    side="right"
    :close="false"
    :ui="{ content: 'max-w-2xl bg-marfil', header: 'sr-only', body: 'p-0 sm:p-0' }"
  >
    <template #body>
      <article v-if="p" :key="p.slug" class="detalle">
        <!-- Barra superior -->
        <div class="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-default bg-marfil/92 px-6 py-4 sm:px-10">
          <p class="flex items-center gap-2 text-[0.8125rem] font-medium text-piedra-500">
            <UIcon :name="principios[p.principio].icono" class="size-4 text-morado-500" />
            {{ principios[p.principio].label }} · {{ area?.corto }}
          </p>
          <div class="flex items-center gap-2">
            <button type="button" class="boton-icono" aria-label="Procedimiento anterior" @click="emit('mover', -1)"><UIcon name="i-lucide-arrow-left" class="size-4" /></button>
            <button type="button" class="boton-icono" aria-label="Procedimiento siguiente" @click="emit('mover', 1)"><UIcon name="i-lucide-arrow-right" class="size-4" /></button>
            <button type="button" class="boton-icono ml-2" aria-label="Cerrar" @click="abierto = false"><UIcon name="i-lucide-x" class="size-4" /></button>
          </div>
        </div>

        <div class="px-6 pb-16 pt-10 sm:px-10">
          <h2 class="titular text-[2.5rem] sm:text-6xl">{{ p.nombre }}</h2>
          <p v-if="p.tecnologia" class="mt-3 text-[0.8125rem] font-medium text-morado-500">{{ p.tecnologia }}</p>

          <div v-if="promo" class="mt-8 flex items-center gap-5 degradado-marca p-5 text-marfil sm:p-6">
            <p class="font-serif text-4xl leading-none text-cobre-200">{{ promo.oferta }}</p>
            <div class="text-sm leading-snug">
              <p class="text-xs font-medium text-marfil/60">{{ campana.titulo }}</p>
              <p class="mt-1">{{ promo.detalle }}</p>
              <NuxtLink to="/promociones" class="enlace mt-1 inline-block text-xs text-marfil/70">Vigencia y condiciones</NuxtLink>
            </div>
          </div>

          <!-- En qué se basa -->
          <section class="mt-10">
            <p class="antetitulo">En qué se basa</p>
            <p class="mt-4 font-serif text-[1.85rem] leading-[1.2] text-piedra-900">{{ p.base }}</p>
          </section>

          <!-- Esquema -->
          <section class="mt-10 bg-lino p-5 sm:p-7">
            <div class="flex items-baseline justify-between gap-4">
              <p class="text-[0.8125rem] font-medium text-piedra-700">Hasta dónde llega</p>
              <p class="text-xs text-piedra-500">Esquema ilustrativo</p>
            </div>
            <SitioCapasPiel class="mt-4" :activas="p.capas" :principio="p.principio" />
            <ul class="mt-4 grid gap-3 sm:grid-cols-2">
              <li v-for="c in p.capas" :key="c" class="text-sm leading-snug text-piedra-600">
                <span class="font-semibold text-piedra-800">{{ capas[c].label }}.</span> {{ capas[c].texto }}
              </li>
            </ul>
          </section>

          <!-- Cómo funciona -->
          <section class="mt-12">
            <p class="antetitulo">Cómo funciona</p>
            <div class="mt-5 space-y-4">
              <p v-for="(t, i) in p.como" :key="i" class="text-[16px] leading-relaxed text-piedra-700">{{ t }}</p>
            </div>
          </section>

          <div v-if="p.foto" class="arco-suave mt-12 aspect-[16/10] overflow-hidden">
            <Foto :nombre="p.foto" :alt="`Ilustración de ${p.nombre.toLowerCase()}`" sizes="(min-width: 640px) 40rem, 92vw" />
          </div>

          <!-- Sesión -->
          <section class="mt-12">
            <p class="antetitulo">Cómo es una sesión</p>
            <ol class="mt-6 border-l border-arena">
              <li v-for="(s, i) in p.sesion" :key="i" class="relative pb-6 pl-8 last:pb-0">
                <span class="absolute -left-3 top-0 flex size-6 items-center justify-center rounded-full bg-marfil font-serif text-sm italic text-morado-500 ring-1 ring-arena">{{ i + 1 }}</span>
                <p class="text-[15px] leading-relaxed text-piedra-700">{{ s }}</p>
              </li>
            </ol>
          </section>

          <!-- Indicaciones -->
          <section class="mt-12">
            <p class="antetitulo">Puede indicarse en</p>
            <ul class="mt-5 flex flex-wrap gap-2">
              <li v-for="x in p.indicaciones" :key="x" class="rounded-md border border-default px-4 py-2 text-sm text-piedra-700">{{ x }}</li>
            </ul>
          </section>

          <div class="mt-12 flex flex-col gap-3 sm:flex-row">
            <a :href="enlaceWhatsapp(`Hola, me gustaría recibir información sobre: ${p.nombre}.`)" target="_blank" rel="noopener" class="boton boton-solido">
              Preguntar por WhatsApp <UIcon name="i-lucide-arrow-right" class="flecha size-4" />
            </a>
            <NuxtLink :to="`/servicios/${p.area}`" class="boton boton-linea" @click="abierto = false">Ver área</NuxtLink>
          </div>

          <p class="mt-10 text-xs leading-relaxed text-piedra-500">
            Información general con fines de divulgación. No sustituye una consulta médica: la indicación, el número de sesiones y los resultados dependen de la valoración dermatológica individual.
          </p>
        </div>
      </article>
    </template>
  </USlideover>
</template>

<script setup lang="ts">
import { enlaceWhatsapp } from '~/data/clinica'
import { capas, principios, type Procedimiento } from '~/data/procedimientos'
import { categoriaPorSlug } from '~/data/servicios'

const props = defineProps<{ p?: Procedimiento }>()
const emit = defineEmits<{ mover: [number] }>()
const abierto = defineModel<boolean>('abierto', { default: false })

const { campana, de } = usePromociones()
const promo = computed(() => de(props.p?.slug))
const area = computed(() => (props.p ? categoriaPorSlug(props.p.area) : undefined))
</script>

<style scoped>
.boton-icono { display: flex; width: 2.5rem; height: 2.5rem; align-items: center; justify-content: center; border-radius: 9999px; border: 1px solid var(--ui-border); color: var(--color-piedra-800); transition: background-color .3s, color .3s; }
.boton-icono:hover { background: var(--color-piedra-900); color: var(--color-marfil); }
.detalle { animation: aparecer .5s var(--ease-salida); }
@keyframes aparecer { from { opacity: 0; transform: translateY(10px) } }
@media (prefers-reduced-motion: reduce) { .detalle { animation: none; } }
</style>
