<!-- Corte esquemático de la piel. Resalta las capas en las que actúa un procedimiento y anima
     el tipo de energía hasta la capa más profunda. Con `interactiva`, cada capa es un botón
     (filtro por profundidad). -->
<template>
  <figure class="capas relative" :class="{ interactiva }">
    <svg viewBox="0 0 520 320" class="block h-auto w-full" role="img" :aria-label="descripcion">
      <defs>
        <linearGradient :id="`haz-${uid}`" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#C8834F" stop-opacity="0.85" />
          <stop offset="1" stop-color="#C8834F" stop-opacity="0" />
        </linearGradient>
        <radialGradient :id="`foco-${uid}`">
          <stop offset="0" stop-color="#C8834F" stop-opacity="0.9" />
          <stop offset="1" stop-color="#C8834F" stop-opacity="0" />
        </radialGradient>
        <clipPath :id="`corte-${uid}`"><rect x="20" y="40" width="340" height="270" rx="6" /></clipPath>
      </defs>

      <g :clip-path="`url(#corte-${uid})`">
        <!-- Capas -->
        <g v-for="c in orden" :key="c" class="capa" :class="estado(c)" :tabindex="interactiva ? 0 : -1" :role="interactiva ? 'button' : undefined" :aria-pressed="interactiva ? seleccion === c : undefined" :aria-label="interactiva ? `Filtrar por ${capas[c].label}` : undefined" @click="elegir(c)" @keydown.enter.prevent="elegir(c)" @keydown.space.prevent="elegir(c)">
          <rect x="20" :y="Y[c][0]" width="340" :height="Y[c][1] - Y[c][0]" :fill="COLOR[c]" />
          <!-- Texturas -->
          <template v-if="c === 'epidermis'">
            <path d="M20 46 Q 60 40 100 46 T 180 46 T 260 46 T 360 46" fill="none" stroke="#B98F6F" stroke-opacity=".5" />
            <path v-for="i in 16" :key="i" :d="`M${20 + i * 21} 52 v8`" stroke="#B98F6F" stroke-opacity=".25" />
          </template>
          <template v-else-if="c === 'dermis'">
            <path v-for="i in 5" :key="i" :d="`M20 ${86 + i * 14} Q 70 ${78 + i * 14} 120 ${86 + i * 14} T 220 ${86 + i * 14} T 320 ${86 + i * 14} T 400 ${86 + i * 14}`" fill="none" stroke="#B7836A" stroke-opacity=".28" stroke-width="1.2" />
            <!-- Folículo -->
            <path d="M300 40 C 302 90, 298 120, 302 150" stroke="#6B5444" stroke-width="2" fill="none" />
            <ellipse cx="302" cy="154" rx="7" ry="9" fill="#9A7A64" />
            <path d="M300 40 L 296 24" stroke="#6B5444" stroke-width="2" />
            <!-- Vasos -->
            <path d="M20 150 C 80 140, 120 160, 180 148 S 300 140, 360 152" stroke="#B4655A" stroke-opacity=".45" stroke-width="2.5" fill="none" />
          </template>
          <template v-else-if="c === 'hipodermis'">
            <circle v-for="(g, i) in GRASA" :key="i" :cx="g[0]" :cy="g[1]" :r="g[2]" fill="#F3E4BD" stroke="#D8BE86" stroke-opacity=".7" />
          </template>
          <template v-else>
            <rect v-for="i in 4" :key="i" x="20" :y="248 + i * 13" width="340" height="7" rx="3.5" fill="#B47F6C" fill-opacity=".35" />
          </template>
        </g>

        <!-- Energía -->
        <g v-if="principio" class="energia" :style="{ '--fondo': `${fondo}px` }" aria-hidden="true">
          <template v-if="principio === 'luz'">
            <rect x="150" y="18" width="16" :height="fondo - 18" :fill="`url(#haz-${uid})`" class="pulso" />
            <rect x="196" y="18" width="16" :height="fondo - 18" :fill="`url(#haz-${uid})`" class="pulso d2" />
            <rect x="242" y="18" width="16" :height="fondo - 18" :fill="`url(#haz-${uid})`" class="pulso d3" />
          </template>
          <template v-else-if="principio === 'calor'">
            <ellipse cx="190" :cy="fondo - 18" rx="120" ry="30" :fill="`url(#foco-${uid})`" class="pulso" />
            <path v-for="i in 3" :key="i" :d="`M${110 + i * 40} ${fondo - 4} q 8 -12 0 -24 q -8 -12 0 -24`" fill="none" stroke="#C8834F" stroke-width="1.6" class="sube" :style="{ animationDelay: `${i * 0.3}s` }" />
          </template>
          <template v-else-if="principio === 'ultrasonido'">
            <path :d="`M140 30 L 200 ${fondo - 10} L 260 30`" fill="none" stroke="#C8834F" stroke-opacity=".5" stroke-dasharray="4 5" class="flujo" />
            <circle cx="200" :cy="fondo - 10" r="16" :fill="`url(#foco-${uid})`" class="pulso" />
            <circle cx="200" :cy="fondo - 10" r="3" fill="#96603D" />
          </template>
          <template v-else-if="principio === 'inyectable'">
            <g class="aguja">
              <line x1="200" y1="0" x2="200" :y2="fondo - 6" stroke="#5A4A3F" stroke-width="2" />
              <circle cx="200" :cy="fondo - 6" r="10" :fill="`url(#foco-${uid})`" class="pulso" />
            </g>
          </template>
          <template v-else-if="principio === 'frio'">
            <ellipse cx="190" cy="54" rx="70" ry="22" fill="#9FB3A5" fill-opacity=".55" class="pulso" />
            <g v-for="i in 5" :key="i" class="cae" :style="{ animationDelay: `${i * 0.25}s` }">
              <path :d="`M${140 + i * 18} 22 v10 M${135 + i * 18} 27 h10`" stroke="#6F877A" stroke-width="1.6" />
            </g>
          </template>
          <template v-else-if="principio === 'electrico'">
            <path :d="`M200 18 l 10 ${(fondo - 18) * 0.25} l -16 ${(fondo - 18) * 0.25} l 16 ${(fondo - 18) * 0.25} l -10 ${(fondo - 18) * 0.25}`" fill="none" stroke="#C8834F" stroke-width="2" class="flujo" />
          </template>
          <template v-else-if="principio === 'quimico'">
            <rect x="80" y="38" width="220" :height="fondo - 38" :fill="`url(#haz-${uid})`" class="pulso" />
            <circle v-for="i in 5" :key="i" :cx="100 + i * 34" cy="28" r="5" fill="#C8834F" fill-opacity=".7" class="cae" :style="{ animationDelay: `${i * 0.2}s` }" />
          </template>
          <template v-else-if="principio === 'mecanico'">
            <rect x="110" y="20" width="170" height="10" rx="5" fill="#5A4A3F" class="toque" />
            <line v-for="i in 9" :key="i" :x1="112 + i * 17" y1="30" :x2="112 + i * 17" :y2="fondo" stroke="#5A4A3F" stroke-width="1.3" class="toque" />
          </template>
          <template v-else-if="principio === 'biologico'">
            <circle v-for="(p, i) in PUNTOS" :key="i" :cx="p[0]" :cy="p[1]" r="4" fill="#96603D" class="brote" :style="{ animationDelay: `${i * 0.15}s` }" />
          </template>
          <template v-else-if="principio === 'digital'">
            <rect x="20" y="40" width="340" height="3" fill="#C8834F" class="escaneo" />
            <circle cx="190" cy="20" r="12" fill="none" stroke="#5A4A3F" stroke-width="2" />
            <line x1="199" y1="29" x2="210" y2="38" stroke="#5A4A3F" stroke-width="2.5" />
          </template>
        </g>
      </g>

      <!-- Etiquetas -->
      <g v-for="c in orden" :key="`e-${c}`" class="etiqueta" :class="estado(c)" @click="elegir(c)">
        <line x1="360" :y1="medio(c)" x2="384" :y2="medio(c)" stroke="currentColor" stroke-opacity=".35" />
        <circle cx="388" :cy="medio(c)" r="3" fill="currentColor" />
        <text x="398" :y="medio(c) + 4" class="font-sans" font-size="12.5" font-weight="600" letter-spacing=".04em" fill="currentColor">{{ capas[c].label }}</text>
      </g>
    </svg>
    <figcaption class="sr-only">{{ descripcion }}</figcaption>
  </figure>
</template>

<script setup lang="ts">
import { capas, type Capa, type Principio } from '~/data/procedimientos'

const props = defineProps<{
  activas?: Capa[]
  principio?: Principio
  interactiva?: boolean
  seleccion?: Capa | null
}>()
const emit = defineEmits<{ elegir: [Capa] }>()

const uid = useId()
const orden: Capa[] = ['epidermis', 'dermis', 'hipodermis', 'musculo']
const Y: Record<Capa, [number, number]> = { epidermis: [40, 66], dermis: [66, 168], hipodermis: [168, 252], musculo: [252, 310] }
const COLOR: Record<Capa, string> = { epidermis: '#EBDCCB', dermis: '#E6CDBB', hipodermis: '#F1E2C4', musculo: '#D7AE9C' }
const GRASA = [[50, 192, 18], [92, 214, 22], [140, 188, 17], [180, 222, 20], [226, 196, 19], [270, 224, 21], [316, 194, 18], [350, 226, 16], [60, 240, 12], [130, 244, 11], [240, 246, 12]]
const PUNTOS = [[120, 100], [160, 128], [200, 92], [240, 132], [280, 104], [180, 150], [220, 116], [140, 140]]

const medio = (c: Capa) => (Y[c][0] + Y[c][1]) / 2
const profunda = computed(() => [...orden].reverse().find(c => props.activas?.includes(c)))
const fondo = computed(() => (profunda.value ? medio(profunda.value) + (profunda.value === 'epidermis' ? 4 : 10) : 60))

function estado(c: Capa) {
  if (props.interactiva) return props.seleccion ? (props.seleccion === c ? 'activa' : 'tenue') : ''
  if (!props.activas?.length) return ''
  return props.activas.includes(c) ? 'activa' : 'tenue'
}
function elegir(c: Capa) { if (props.interactiva) emit('elegir', c) }

const descripcion = computed(() => props.activas?.length
  ? `Esquema de la piel: actúa en ${props.activas.map(c => capas[c].label.toLowerCase()).join(', ')}.`
  : 'Esquema de las capas de la piel: epidermis, dermis, tejido subcutáneo y músculo.')
</script>

<style scoped>
.capa, .etiqueta { transition: opacity .5s var(--ease-salida), filter .5s; color: var(--color-piedra-500); }
.etiqueta.activa { color: var(--color-cobre-600); }
.capa.tenue { opacity: .35; filter: saturate(.4); }
.etiqueta.tenue { opacity: .45; }
.interactiva .capa, .interactiva .etiqueta { cursor: pointer; }
.interactiva .capa:hover, .interactiva .capa:focus-visible { opacity: 1; filter: none; outline: none; }
.interactiva .capa:focus-visible rect:first-child { stroke: var(--color-cobre-600); stroke-width: 2; }

.pulso { animation: pulso 2.4s ease-in-out infinite; }
.d2 { animation-delay: .4s; } .d3 { animation-delay: .8s; }
.sube { animation: sube 2.2s ease-in-out infinite; }
.flujo { stroke-dasharray: 6 6; animation: flujo 1.2s linear infinite; }
.aguja { animation: aguja 2.8s var(--ease-salida) infinite; }
.cae { animation: cae 2s ease-in infinite; }
.toque { animation: toque 1.4s ease-in-out infinite; }
.brote { transform-box: fill-box; transform-origin: center; animation: brote 2.4s ease-in-out infinite; }
.escaneo { animation: escaneo 2.6s ease-in-out infinite alternate; }

@keyframes pulso { 0%, 100% { opacity: .35 } 50% { opacity: 1 } }
@keyframes sube { 0% { opacity: 0; transform: translateY(10px) } 50% { opacity: 1 } 100% { opacity: 0; transform: translateY(-14px) } }
@keyframes flujo { to { stroke-dashoffset: -24 } }
@keyframes aguja { 0% { transform: translateY(-40px); opacity: 0 } 25%, 75% { transform: translateY(0); opacity: 1 } 100% { transform: translateY(-40px); opacity: 0 } }
@keyframes cae { 0% { transform: translateY(-6px); opacity: 0 } 40% { opacity: 1 } 100% { transform: translateY(18px); opacity: 0 } }
@keyframes toque { 0%, 100% { transform: translateY(-10px) } 50% { transform: translateY(0) } }
@keyframes brote { 0%, 100% { transform: scale(.4); opacity: .3 } 50% { transform: scale(1.3); opacity: 1 } }
@keyframes escaneo { from { transform: translateY(0) } to { transform: translateY(24px) } }

@media (prefers-reduced-motion: reduce) {
  .energia * { animation: none !important; }
}
</style>
