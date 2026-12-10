<!-- Cifras de la clínica. Todas salen de los datos verificados del sitio (clinica.ts,
     servicios.ts, tecnologia.ts): nada se escribe a mano. Los números cuentan hacia arriba al
     entrar en pantalla; sin JavaScript o con movimiento reducido se ven ya completos. -->
<template>
  <section ref="seccion" class="degradado-suave border-y border-default">
    <dl class="mx-auto grid max-w-(--ui-container) grid-cols-2 px-5 sm:px-8 lg:grid-cols-4 lg:px-12 2xl:px-20">
      <div v-for="(c, i) in cifras" :key="c.etiqueta" class="cifra relative py-10 sm:py-14 lg:px-8 lg:first:pl-0" :class="[i % 2 ? 'pl-5 sm:pl-8' : '', i > 1 ? 'border-t border-default lg:border-t-0' : '']">
        <dt class="mt-3 max-w-[15rem] text-sm leading-snug text-piedra-600">{{ c.etiqueta }}</dt>
        <dd class="font-serif text-[3.5rem] leading-none text-morado-700 sm:text-7xl lg:text-[5.5rem]">
          <span class="text-[0.55em] align-top text-cobre-500">{{ c.prefijo }}</span>{{ valores[i] }}
        </dd>
      </div>
    </dl>
  </section>
</template>

<script setup lang="ts">
import { categorias } from '~/data/servicios'
import { tecnologias } from '~/data/tecnologia'

const servicios = categorias.reduce((n, c) => n + c.grupos.reduce((m, g) => m + g.servicios.length, 0), 0)

// [S] «¡Más de 30 años brindando servicio en Chiapas!»
const cifras = [
  { prefijo: '+', valor: 30, etiqueta: 'años de atención dermatológica en Chiapas' },
  { prefijo: '', valor: categorias.length, etiqueta: 'áreas: médica, cosmética, láser y farmacia' },
  { prefijo: '', valor: servicios, etiqueta: 'servicios y tratamientos en la clínica' },
  { prefijo: '', valor: tecnologias.length, etiqueta: 'equipos de láser, luz y diagnóstico digital' },
]

const valores = ref(cifras.map(c => c.valor))
const seccion = ref<HTMLElement>()
let obs: IntersectionObserver | undefined

function contar() {
  const inicio = performance.now(), duracion = 1600
  const paso = (t: number) => {
    const p = Math.min(1, (t - inicio) / duracion), e = 1 - (1 - p) ** 3
    valores.value = cifras.map(c => Math.round(c.valor * e))
    if (p < 1) requestAnimationFrame(paso)
  }
  requestAnimationFrame(paso)
}

onMounted(() => {
  const el = seccion.value
  if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  // Sólo se anima si la sección aún no se ve (si ya está a la vista, se queda completa).
  if (el.getBoundingClientRect().top < innerHeight) return
  valores.value = cifras.map(() => 0)
  obs = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { contar(); obs?.disconnect() } }, { threshold: 0.4 })
  obs.observe(el)
})
onBeforeUnmount(() => obs?.disconnect())
</script>

<style scoped>
.cifra { display: flex; flex-direction: column-reverse; justify-content: flex-end; }
.cifra dd { font-variant-numeric: lining-nums tabular-nums; }
@media (min-width: 1024px) {
  .cifra + .cifra { border-left: 1px solid var(--ui-border); }
}
</style>
