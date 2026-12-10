<!-- Agenda en el inicio: la paciente elige qué le interesa y el mensaje de WhatsApp se arma
     con eso (no es un sistema de citas: la clínica confirma fecha y hora por mensaje).
     Junto, la fachada real con la dirección, el mapa a petición y las vías de contacto. -->
<template>
  <section id="contacto" class="relative isolate overflow-hidden py-14 sm:py-32">

    <div class="mx-auto max-w-(--ui-container) px-5 sm:px-8 lg:px-12 2xl:px-20">
      <div class="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
        <!-- Tarjeta de agenda -->
        <div v-revelar class="relative isolate overflow-hidden rounded-lg degradado-marca p-6 text-marfil sm:p-10 lg:p-12">

          <p class="text-[0.9375rem] text-cobre-200">Agenda tu cita
          </p>
          <h2 class="mt-4 font-serif text-[2.25rem] font-light leading-[0.95] sm:text-6xl">
            Cuéntanos qué <br class="hidden sm:block">te gustaría
            <span class="firma block">cuidar hoy</span>
          </h2>

          <!-- Paso 1: elegir motivo -->
          <fieldset class="mt-7 sm:mt-9">
            <legend class="text-sm text-marfil/75">Elige un motivo y te escribimos el mensaje:</legend>
            <div class="mt-4 flex flex-wrap gap-2">
              <button
                v-for="(m, i) in motivos" :key="m.label" type="button"
                :aria-pressed="elegido === i"
                class="inline-flex min-h-9 items-center rounded-md border px-3 text-[13px] font-medium sm:min-h-11 sm:px-4 transition-all duration-300"
                :class="elegido === i ? 'border-marfil bg-marfil text-morado-900' : 'border-white/20 bg-white/5 text-marfil hover:border-white/50 hover:bg-white/10'"
                @click="elegido = i"
              >{{ m.label }}
              </button>
            </div>
          </fieldset>

          <!-- Vista previa del mensaje -->
          <div class="mt-7 max-w-md">
            <div class="relative rounded-lg rounded-bl-md bg-white/95 px-5 py-4 text-[14px] leading-relaxed text-piedra-800 shadow-xl">
              <Transition name="burbuja" mode="out-in">
                <p :key="elegido">{{ mensaje }}</p>
              </Transition>
              <span class="mt-1.5 block text-right text-xs text-piedra-400">Tu mensaje</span>
            </div>
          </div>

          <div class="mt-6 grid gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
            <a :href="enlaceWhatsapp(mensaje)" target="_blank" rel="noopener" class="boton boton-dorado min-h-11 px-5 text-sm sm:min-h-12 sm:px-6 sm:text-[0.9375rem]"> <UIcon name="i-simple-icons-whatsapp" class="size-4" /> Enviar por WhatsApp
            </a>
            <a :href="clinica.redes.agenda" target="_blank" rel="noopener" class="boton min-h-11 border border-white/25 px-5 text-sm text-marfil hover:bg-white/10 sm:min-h-12 sm:px-6 sm:text-[0.9375rem]">
              Agenda en línea
            </a>
          </div>

          <!-- Cómo sigue -->
          <ol class="mt-8 grid gap-4 border-t border-white/15 pt-8 sm:grid-cols-3">
            <li v-for="(p, i) in pasos" :key="p.t" class="flex gap-3">
              <span class="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/10 font-serif text-lg text-cobre-300">{{ i + 1 }}</span>
              <span>
                <span class="block text-[13px] font-semibold">{{ p.t }}</span>
                <span class="mt-0.5 block text-xs leading-snug text-marfil/65">{{ p.d }}</span>
              </span>
            </li>
          </ol>
        </div>

        <!-- Visítanos -->
        <div class="grid gap-6">
          <div v-revelar.cortina="80" class="relative min-h-[20rem] overflow-hidden rounded-lg bg-arena">
            <Transition name="fundido">
              <SitioMapa v-if="verMapa" inmediato class="absolute inset-0" />
            </Transition>
            <template v-if="!verMapa">
              <Foto nombre="fachada" alt="Fachada de Dermathelia en Boulevard San Cristóbal, Tuxtla Gutiérrez" sizes="(min-width: 1024px) 36rem, 92vw" posicion="50% 40%" />
              <div class="absolute inset-0 bg-gradient-to-t from-morado-950/85 via-morado-950/10 to-transparent" />
              <div class="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 text-marfil sm:p-7">
                <div>
                  <p class="text-[0.9375rem] text-cobre-200">Visítanos</p>
                  <address class="mt-2 not-italic">
                    <span class="block font-serif text-2xl leading-tight sm:text-3xl">{{ clinica.direccion.calle }}</span>
                    <span class="text-sm text-marfil/80">{{ clinica.direccion.colonia }} · C.P. {{ clinica.direccion.cp }} · {{ clinica.direccion.ciudad }}</span>
                  </address>
                </div>
                <div class="flex gap-2">
                  <a :href="clinica.direccion.mapa" target="_blank" rel="noopener" class="boton min-h-10 bg-white px-3.5 text-[0.8125rem] text-morado-900 hover:bg-lino sm:min-h-11 sm:px-4">
                    <UIcon name="i-lucide-navigation" class="size-4" /> Cómo llegar
                  </a>
                  <button type="button" class="boton min-h-10 border border-white/40 px-3.5 text-[0.8125rem] text-marfil hover:bg-white/15 sm:min-h-11 sm:px-4" @click="verMapa = true">
                    <UIcon name="i-lucide-map" class="size-4" /> Ver mapa aquí
                  </button>
                </div>
              </div>
            </template>
          </div>

          <ul class="grid grid-cols-2 gap-2.5 sm:gap-3">
            <li v-for="(c, i) in canales" :key="c.label" v-revelar="i * 60">
              <a :href="c.href" :target="c.externo ? '_blank' : undefined" :rel="c.externo ? 'noopener' : undefined" class="suave suave-hover group flex h-full items-center gap-3.5 p-3.5 sm:p-4">
                <span class="hidden size-11 shrink-0 items-center justify-center rounded-lg sm:flex" :class="c.tono">
                  <UIcon :name="c.icono" class="size-5" />
                </span>
                <span class="min-w-0">
                  <span class="flex items-center gap-1.5 text-xs font-medium text-piedra-500"><UIcon :name="c.icono" class="size-3.5 text-morado-700 sm:hidden" />{{ c.label }}</span>
                  <span class="mt-0.5 block text-[14px] tabular-nums text-piedra-900 [overflow-wrap:anywhere] sm:truncate sm:text-[15px]">{{ c.valor }}</span>
                </span>
              </a>
            </li>
          </ul>
          <p class="flex items-start gap-2 px-1 text-xs leading-relaxed text-piedra-500">
            <UIcon name="i-lucide-clock" class="mt-0.5 size-4 shrink-0 text-morado-400" />
            Pregunta por los horarios de atención por WhatsApp o teléfono; el equipo te confirma la fecha y hora de tu cita.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { clinica, enlaceTelefono, enlaceWhatsapp } from '~/data/clinica'

const motivos = [
  { label: 'Consulta dermatológica', texto: 'agendar una consulta dermatológica' },
  { label: 'Facial', texto: 'agendar un tratamiento facial' },
  { label: 'Láser', texto: 'información sobre los tratamientos con láser' },
  { label: 'Inyectables', texto: 'información sobre toxina botulínica o rellenos' },
  { label: 'Revisión de lunares', texto: 'agendar una revisión de lunares' },
  { label: 'Para mi hijo(a)', texto: 'agendar una consulta de dermatología pediátrica' },
]
const elegido = ref(0)
const mensaje = computed(() => `Hola, me gustaría ${motivos[elegido.value]!.texto} en Dermathelia. ¿Qué fechas tienen disponibles?`)

const pasos = [
  { t: 'Nos escribes', d: 'Por WhatsApp o por teléfono.' },
  { t: 'Te confirmamos', d: 'Fecha y hora de tu cita.' },
  { t: 'Te esperamos', d: 'En Boulevard San Cristóbal.' },
]

const verMapa = ref(false)

const [tel1, tel2] = clinica.contacto.telefonos
const canales = [
  { label: 'WhatsApp', valor: clinica.contacto.whatsapp, href: enlaceWhatsapp(), icono: 'i-simple-icons-whatsapp', tono: 'text-morado-700', externo: true },
  { label: 'Teléfono', valor: tel1, href: enlaceTelefono(tel1), icono: 'i-lucide-phone', tono: 'text-morado-700', externo: false },
  { label: 'Teléfono', valor: tel2, href: enlaceTelefono(tel2), icono: 'i-lucide-phone', tono: 'text-morado-700', externo: false },
  { label: 'Instagram', valor: '@dermatheliaclinica', href: clinica.redes.instagram, icono: 'i-lucide-instagram', tono: 'text-morado-700', externo: true },
]
</script>

<style scoped>
.burbuja-enter-active, .burbuja-leave-active { transition: opacity .25s ease, transform .25s ease; }
.burbuja-enter-from { opacity: 0; transform: translateY(6px); }
.burbuja-leave-to { opacity: 0; transform: translateY(-4px); }
.fundido-enter-active { transition: opacity .5s ease; }
.fundido-enter-from { opacity: 0; }
@media (prefers-reduced-motion: reduce) {
  .burbuja-enter-active, .burbuja-leave-active, .fundido-enter-active { transition: none; }
}
</style>
