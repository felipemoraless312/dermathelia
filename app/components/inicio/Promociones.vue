<!-- Anuncio de campaña: lo primero que se ve mientras haya promociones vigentes.
     Carrusel automático (no se detiene con el cursor; sin autoplay con movimiento reducido) con las piezas reales de la clínica en abanico y, debajo, la vigencia y condiciones. -->
<template>
  <section v-if="vigente" aria-roledescription="carrusel" aria-label="Promociones vigentes">
    <!-- Anuncio -->
    <div class="degradado-marca relative isolate overflow-hidden pt-[calc(var(--ui-header-height)+2.25rem)] text-marfil" @touchstart.passive="inicioToque" @touchend.passive="finToque">

      <div class="mx-auto grid max-w-(--ui-container) items-center gap-8 px-5 pb-8 pt-4 sm:gap-10 sm:px-8 sm:pb-10 sm:pt-8 lg:min-h-[calc(92svh-var(--ui-header-height))] lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-12 2xl:px-20 lg:pb-16">
        <div class="relative z-10 text-center lg:text-left">
          <!-- Logotipo con halo dorado y un destello que lo recorre cada pocos segundos. -->
          <div class="logo-brillo entrada relative mx-auto w-64 sm:w-96 lg:mx-0 lg:w-[28rem] xl:w-[32rem] 2xl:w-[38rem]">
            <img src="/img/marca/logo-degradado.svg" alt="Dermathelia" width="591" height="253" class="relative h-auto w-full">
          </div>
          <p class="entrada mt-4 font-serif text-[1.7rem] italic sm:mt-6 leading-tight text-marfil sm:text-[2.4rem] xl:text-[2.75rem]" style="--retraso: 120ms">
            {{ clinica.eslogan }}
          </p>
          <p class="entrada mt-1.5 text-[0.875rem] text-cobre-200 sm:mt-4 sm:text-[0.9375rem]" style="--retraso: 200ms">
            {{ campana.titulo }}, {{ restante }}
          </p>

          <div class="relative mt-4 sm:mt-10 sm:min-h-[14rem]">
            <Transition mode="out-in" enter-active-class="transition duration-700 ease-(--ease-salida)" enter-from-class="opacity-0 translate-y-4" leave-active-class="transition duration-300" leave-to-class="opacity-0 -translate-y-2">
              <div :key="actual.id" aria-live="polite">
                <p class="text-[0.9375rem] font-medium text-marfil">{{ actual.titulo }}</p>
                <p class="mt-1 font-serif text-[3rem] font-normal leading-none sm:mt-3 sm:text-[6rem] sm:leading-[0.95]">{{ actual.oferta }}</p>
                <p class="mx-auto mt-1.5 max-w-md text-[14px] leading-snug sm:leading-relaxed text-marfil/80 sm:mt-4 sm:text-[15px] lg:mx-0">{{ actual.detalle }}</p>
              </div>
            </Transition>
          </div>

          <div class="mt-4 grid grid-cols-2 gap-2.5 sm:mt-6 sm:flex sm:gap-3 sm:justify-center lg:justify-start">
            <a :href="enlaceWhatsapp(`Hola, quisiera apartar la promoción de ${actual.titulo} (${actual.oferta}).`)" target="_blank" rel="noopener" class="boton boton-dorado px-3 text-[0.875rem] sm:px-6 sm:text-[0.9375rem]">
              <UIcon name="i-simple-icons-whatsapp" class="size-4" /> Apartar mi lugar
            </a>
            <NuxtLink :to="actual.proc ? `/procedimientos?p=${actual.proc}` : '/promociones'" class="boton border border-marfil/30 px-3 text-[0.875rem] text-marfil sm:px-6 sm:text-[0.9375rem] hover:bg-marfil hover:text-morado-900">
              {{ actual.proc ? '¿Cómo funciona?' : 'Ver promoción' }}
            </NuxtLink>
          </div>

          <!-- Selector -->
          <div class="mt-6 flex items-center gap-4 sm:mt-10">
            <button type="button" class="flechita" aria-label="Promoción anterior" @click="ir(i - 1)"><UIcon name="i-lucide-arrow-left" class="size-4" /></button>
            <ol class="flex flex-1 gap-1.5" aria-label="Elegir promoción">
              <li v-for="(p, k) in promociones" :key="p.id" class="flex-1">
                <button type="button" class="group block w-full py-3" :aria-label="`${p.titulo}: ${p.oferta}`" :aria-current="k === i ? 'true' : undefined" @click="ir(k)">
                  <span class="block h-px overflow-hidden bg-marfil/25">
                    <span class="block h-full bg-marfil" :class="k < i ? 'w-full' : k === i ? 'barra' : 'w-0'" :style="k === i ? { animationDuration: `${DURACION}ms`, animationPlayState: pausa || !auto ? 'paused' : 'running' } : undefined" />
                  </span>
                </button>
              </li>
            </ol>
            <button type="button" class="flechita" aria-label="Promoción siguiente" @click="ir(i + 1)"><UIcon name="i-lucide-arrow-right" class="size-4" /></button>
          </div>
        </div>

        <!-- Piezas en abanico -->
        <div class="relative mx-auto aspect-[4/5] w-[78%] max-w-[26rem] sm:w-full lg:max-w-[30rem] 2xl:max-w-[36rem]">
          <NuxtLink
            v-for="(p, k) in conPieza"
            :key="p.id"
            to="/promociones"
            class="pieza absolute inset-0 overflow-hidden rounded-lg bg-marfil ring-1 ring-marfil/30"
            :style="estiloPieza(k)"
            :tabindex="k === iPieza ? 0 : -1"
            :aria-hidden="k !== iPieza"
            :aria-label="`Ver la pieza de ${p.titulo}`"
          >
            <Foto :nombre="p.pieza!" :alt="`Pieza de la promoción ${p.titulo}`" sizes="(min-width: 1024px) 30rem, 80vw" :prioridad="k === 0" />
          </NuxtLink>
        </div>
      </div>
      <!-- Vigencia y condiciones publicadas en las piezas, debajo de las promociones -->
      <div class="mx-auto max-w-(--ui-container) px-5 pb-10 sm:px-8 lg:px-12 2xl:px-20">
        <p class="flex items-start gap-2 border-t border-marfil/15 pt-5 text-xs leading-relaxed text-marfil/65"><UIcon name="i-lucide-info" class="mt-0.5 size-3.5 shrink-0" />{{ campana.vigencia }} {{ campana.condiciones }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { clinica, enlaceWhatsapp } from '~/data/clinica'

const { vigente, campana, promociones } = usePromociones()
const DURACION = 6500

const i = ref(0)
const pausa = ref(false)
const auto = ref(true)
const actual = computed(() => promociones[i.value]!)
const conPieza = promociones.filter(p => p.pieza)
const iPieza = computed(() => Math.max(0, conPieza.findIndex(p => p.id === actual.value.id)))

const ir = (k: number) => { i.value = (k + promociones.length) % promociones.length; reiniciar() }

// Abanico: la pieza activa al frente; las siguientes detrás, giradas y desplazadas.
function estiloPieza(k: number) {
  const n = conPieza.length
  const d = (k - iPieza.value + n) % n
  if (d === 0) return { zIndex: 20, transform: 'translate3d(0,0,0) rotate(0deg)', opacity: 1 }
  if (d > 3) return { zIndex: 1, transform: 'translate3d(0,0,0) scale(.85)', opacity: 0 }
  return { zIndex: 20 - d, transform: `translate3d(${d * 26}px, ${d * -14}px, 0) rotate(${d * 4}deg) scale(${1 - d * 0.05})`, opacity: 1 - d * 0.22 }
}

// Avance automático
let reloj: ReturnType<typeof setTimeout> | undefined
function programar() {
  clearTimeout(reloj)
  if (!auto.value || pausa.value) return
  reloj = setTimeout(() => { i.value = (i.value + 1) % promociones.length; programar() }, DURACION)
}
const reiniciar = () => programar()
watch(pausa, programar)
onMounted(() => {
  auto.value = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  programar()
})
onBeforeUnmount(() => clearTimeout(reloj))

let x0 = 0
const inicioToque = (e: TouchEvent) => { x0 = e.changedTouches[0]!.clientX }
function finToque(e: TouchEvent) {
  const dx = e.changedTouches[0]!.clientX - x0
  if (Math.abs(dx) > 50) ir(i.value + (dx < 0 ? 1 : -1))
}

// Días restantes (se calcula en el navegador; al generar muestra la fecha de cierre).
const restante = ref('hasta el 30 de diciembre')
onMounted(() => {
  const fin = new Date(`${campana.hasta}T23:59:59-06:00`).getTime()
  const dias = Math.ceil((fin - Date.now()) / 86400000)
  if (dias > 1) restante.value = `quedan ${dias} días`
  else if (dias === 1) restante.value = 'último día'
})

</script>

<style scoped>
.pieza { transition: transform 0.9s var(--ease-salida), opacity 0.6s, box-shadow 0.6s; }
.flechita { display: none; width: 2.75rem; height: 2.75rem; flex-shrink: 0; align-items: center; justify-content: center; border-radius: .375rem; border: 1px solid rgb(253 249 251 / 0.25); transition: background-color 0.3s, color 0.3s; }
.flechita:hover { background: var(--color-marfil); color: var(--color-morado-900); }
/* En celular las promociones se cambian deslizando o con la barra; sin flechas. */
@media (min-width: 640px) { .flechita { display: flex; } }
.barra { width: 0; animation: llenar linear forwards; }
@keyframes llenar { to { width: 100%; } }
@media (prefers-reduced-motion: reduce) { .barra { width: 100%; animation: none; } }
/* Logotipo: halo cálido detrás y un destello de luz recortado con la forma del propio logo. */
.logo-brillo img { filter: drop-shadow(0 0 18px rgb(223 189 128 / .45)) drop-shadow(0 2px 6px rgb(20 10 25 / .35)); }
.logo-brillo::before {
  content: ''; position: absolute; inset: -30% -12%; z-index: 0; pointer-events: none;
  background: radial-gradient(closest-side, rgb(229 200 140 / .28), transparent 75%);
  animation: latir 5s ease-in-out infinite;
}
.logo-brillo::after {
  content: ''; position: absolute; inset: 0; z-index: 1; pointer-events: none;
  background: linear-gradient(105deg, transparent 34%, rgb(246 223 168 / .9) 45%, rgb(255 252 240) 50%, rgb(246 223 168 / .9) 55%, transparent 66%) no-repeat;
  background-size: 250% 100%;
  -webkit-mask: url('/img/marca/logo-degradado.svg') center / contain no-repeat;
  mask: url('/img/marca/logo-degradado.svg') center / contain no-repeat;
  animation: destello 5s ease-in-out infinite;
}
@keyframes destello { 0%, 55% { background-position: 130% 0; } 85%, 100% { background-position: -30% 0; } }
@keyframes latir { 0%, 100% { opacity: .7; transform: scale(.96); } 50% { opacity: 1; transform: scale(1.04); } }
@media (prefers-reduced-motion: reduce) { .logo-brillo::after, .logo-brillo::before { animation: none; } .logo-brillo::after { display: none; } }
</style>
