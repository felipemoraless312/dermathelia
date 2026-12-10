<!-- Instalaciones en el inicio: escaparate con las fotografías reales de la clínica.
     Una foto grande que cambia sola con un acercamiento lento, la lista de espacios para
     elegir y miniaturas. Abre el visor al hacer clic. En celular: sólo una tira de fotografías que avanza sola. -->
<template>
  <section ref="seccion" class="relative isolate overflow-hidden degradado-marca py-12 text-marfil sm:py-24 lg:py-32">

    <div class="mx-auto max-w-(--ui-container) px-5 sm:px-8 lg:px-12 2xl:px-20">
      <!-- Celular: sólo una línea de título; el espacio es para las fotografías. -->
      <div class="flex items-center justify-between gap-4 lg:hidden">
        <p class="font-serif text-[1.65rem] leading-none">Nuestra clínica</p>
        <NuxtLink to="/instalaciones" class="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-cobre-300">Ver todas <UIcon name="i-lucide-arrow-right" class="size-3.5" /></NuxtLink>
      </div>
      <div class="hidden flex-col justify-between gap-8 lg:flex lg:flex-row lg:items-end">
        <div>
          <p v-revelar class="text-[0.8125rem] font-medium text-cobre-300">Nuestra clínica</p>
          <h2 v-revelar="80" class="mt-6 font-serif text-[2.5rem] font-light leading-[0.95] sm:text-6xl lg:text-7xl">
            Un espacio para
            <span class="firma block">consentir tu piel</span>
          </h2>
        </div>
        <p v-revelar="140" class="max-w-md text-[15px] leading-relaxed text-marfil/70">
          Consultorios, cabinas de tratamiento con tecnología láser y aparatología, y la farmacia dentro de la misma clínica, en Boulevard San Cristóbal.
        </p>
      </div>

      <div class="mt-14 hidden gap-6 lg:mt-20 lg:grid lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-10 2xl:grid-cols-[minmax(0,1fr)_26rem]">
        <!-- Foto principal -->
        <button
          type="button"
          class="group relative aspect-[4/3] overflow-hidden rounded-lg bg-morado-900 text-left lg:aspect-[16/10]"
          :aria-label="`Ampliar fotografía: ${instalaciones[activa]!.titulo}`"
          @click="abrir(activa)"
        >
          <Transition name="cruce">
            <div :key="activa" class="lento absolute inset-0">
              <Foto :nombre="instalaciones[activa]!.foto" :alt="instalaciones[activa]!.alt" sizes="(min-width: 1024px) 60vw, 92vw" />
            </div>
          </Transition>
          <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-morado-950/80 via-transparent to-transparent" />
          <div class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
            <Transition name="texto" mode="out-in">
              <div :key="activa">
                <p class="font-serif text-sm italic text-cobre-300">{{ String(activa + 1).padStart(2, '0') }} / {{ String(instalaciones.length).padStart(2, '0') }}</p>
                <p class="mt-1 font-serif text-3xl sm:text-4xl">{{ instalaciones[activa]!.titulo }}</p>
              </div>
            </Transition>
            <span class="flex size-12 shrink-0 items-center justify-center rounded-full bg-white/15 transition-all duration-500 group-hover:scale-110 group-hover:bg-white group-hover:text-morado-900">
              <UIcon name="i-lucide-expand" class="size-5" />
            </span>
          </div>
        </button>

        <!-- Lista de espacios -->
        <div class="flex flex-col">
          <ol class="grid grid-cols-2 gap-x-4 sm:grid-cols-4 lg:grid-cols-1">
            <li v-for="(f, i) in instalaciones" :key="f.foto">
              <button
                type="button"
                class="group relative flex w-full items-center gap-4 border-t py-3.5 text-left transition-colors duration-300 lg:py-4"
                :class="i === activa ? 'border-transparent text-marfil' : 'border-white/10 text-marfil/50 hover:text-marfil/90'"
                :aria-current="i === activa ? 'true' : undefined"
                @click="elegir(i)"
              >
                <span class="absolute inset-x-0 top-0 h-px overflow-hidden bg-white/10">
                  <span v-if="i === activa" :key="ciclo" class="progreso block h-full bg-cobre-300" :style="{ animationDuration: `${INTERVALO}ms`, animationPlayState: corriendo ? 'running' : 'paused' }" />
                </span>
                <span class="relative hidden size-14 shrink-0 overflow-hidden rounded-xl transition-all duration-500 lg:block" :class="i === activa ? 'opacity-100 ring-2 ring-cobre-300/70' : 'opacity-50 grayscale group-hover:opacity-90 group-hover:grayscale-0'">
                  <Foto :nombre="f.foto" alt="" sizes="56px" />
                </span>
                <span class="font-serif text-lg leading-tight lg:text-xl">{{ f.titulo }}</span>
              </button>
            </li>
          </ol>
          <NuxtLink to="/instalaciones" class="group mt-auto inline-flex items-center gap-3 pt-8 text-[0.8125rem] font-medium text-cobre-300">
            <span class="enlace">Ver todas las fotografías</span>
            <UIcon name="i-lucide-arrow-right" class="size-4 transition-transform duration-500 group-hover:translate-x-1" />
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- Celular: tira de fotografías que avanza sola; al tocar una se abre el visor. -->
    <ul ref="tira" class="tira mt-6 flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden">
      <li v-for="(f, i) in instalaciones" :key="f.foto" class="foto-tira w-[82vw] max-w-[24rem] shrink-0 snap-center" :class="{ activa: i === activoTira }">
        <button type="button" class="relative block aspect-[4/3] w-full overflow-hidden rounded-lg bg-morado-900 text-left" :aria-label="`Ampliar fotografía: ${f.titulo}`" @click="abrir(i)">
          <Foto :nombre="f.foto" :alt="f.alt" sizes="82vw" />
          <span class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-morado-950/75 to-transparent px-4 pb-3 pt-10 font-serif text-xl">{{ f.titulo }}</span>
        </button>
      </li>
    </ul>
    <div class="mt-4 flex justify-center gap-1.5 lg:hidden" aria-hidden="true">
      <span v-for="(f, i) in instalaciones" :key="f.foto" class="h-1.5 rounded-full transition-all duration-500" :class="i === activoTira ? 'w-6 bg-cobre-300' : 'w-1.5 bg-white/25'" />
    </div>

    <SitioVisor v-model:abierto="visor" v-model:indice="indice" :fotos="instalaciones" />
  </section>
</template>

<script setup lang="ts">
import { instalaciones } from '~/data/instalaciones'

const INTERVALO = 5000
const activa = ref(0)
const ciclo = ref(0)
const visor = ref(false)
const indice = ref(0)
const visible = ref(false)
const auto = ref(false)
const corriendo = computed(() => auto.value && visible.value && !visor.value)

function abrir(i: number) {
  indice.value = i
  visor.value = true
}
function elegir(i: number) {
  activa.value = i
  ciclo.value++
  programar()
}

let reloj: ReturnType<typeof setTimeout> | undefined
function programar() {
  clearTimeout(reloj)
  if (!corriendo.value) return
  reloj = setTimeout(() => elegir((activa.value + 1) % instalaciones.length), INTERVALO)
}
watch(corriendo, programar)

const seccion = ref<HTMLElement>()
const tira = ref<HTMLElement>()
const { activo: activoTira } = useDeslizaAuto(tira, { intervalo: 3500, soloHasta: 1024 })
let observador: IntersectionObserver | undefined
onMounted(() => {
  auto.value = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  observador = new IntersectionObserver(([e]) => { visible.value = !!e?.isIntersecting }, { threshold: 0.35 })
  if (seccion.value) observador.observe(seccion.value)
})
onBeforeUnmount(() => { clearTimeout(reloj); observador?.disconnect() })
</script>

<style scoped>
.cruce-enter-active { transition: opacity 1.1s ease; }
.cruce-leave-active { transition: opacity 1.1s ease; position: absolute; }
.cruce-enter-from, .cruce-leave-to { opacity: 0; }
.lento { animation: acercar 9s ease-out forwards; }
@keyframes acercar { from { transform: scale(1.12); } to { transform: scale(1); } }
.texto-enter-active, .texto-leave-active { transition: opacity .4s ease, transform .4s ease; }
.texto-enter-from { opacity: 0; transform: translateY(10px); }
.texto-leave-to { opacity: 0; transform: translateY(-6px); }
.progreso { width: 0; animation: llenar linear forwards; }
@keyframes llenar { to { width: 100%; } }
@media (prefers-reduced-motion: reduce) {
  .lento, .progreso { animation: none; }
  .progreso { width: 100%; }
  .cruce-enter-active, .cruce-leave-active { transition: none; }
}
.tira { scroll-snap-type: x mandatory; padding-inline: max(1.25rem, calc((100vw - min(82vw, 24rem)) / 2)); }
.foto-tira { transition: transform .6s var(--ease-salida), opacity .6s; transform: scale(.94); opacity: .6; }
.foto-tira.activa { transform: none; opacity: 1; }
@media (prefers-reduced-motion: reduce) { .foto-tira { transition: none; } }
</style>
