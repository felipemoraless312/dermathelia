<!-- Imagen responsiva optimizada: AVIF con WebP de respaldo, varios anchos y color de fondo
     mientras carga (generados por el proceso de imágenes; manifiesto en app/data/fotos.json).
     Ocupa todo su contenedor (object-cover): el contenedor define proporción y forma.
       <Foto nombre="piel-luz" alt="…" sizes="(min-width: 1024px) 50vw, 100vw" prioridad /> -->
<template>
  <picture class="block size-full" :style="{ backgroundColor: datos.color }">
    <source type="image/avif" :srcset="srcset('avif')" :sizes="sizes">
    <img
      :src="ruta(predeterminado, 'webp')"
      :srcset="srcset('webp')"
      :sizes="sizes"
      :alt="alt"
      :width="datos.ancho"
      :height="datos.alto"
      :loading="prioridad ? 'eager' : 'lazy'"
      :fetchpriority="prioridad ? 'high' : 'auto'"
      decoding="async"
      class="size-full object-cover"
      :style="{ objectPosition: posicion }"
    >
  </picture>
</template>

<script setup lang="ts">
import fotos from '~/data/fotos.json'

type NombreFoto = keyof typeof fotos

const props = withDefaults(defineProps<{
  nombre: NombreFoto | string
  alt: string
  sizes?: string
  prioridad?: boolean
  posicion?: string
}>(), { sizes: '100vw', posicion: 'center' })

const datos = computed(() => {
  const d = (fotos as Record<string, { carpeta: string, ancho: number, alto: number, anchos: number[], color: string }>)[props.nombre]
  if (!d) throw new Error(`Foto desconocida: ${props.nombre}`)
  return d
})

const ruta = (ancho: number, formato: string) => `/img/${datos.value.carpeta}/${props.nombre}-${ancho}.${formato}`
const srcset = (formato: string) => datos.value.anchos.map(a => `${ruta(a, formato)} ${a}w`).join(', ')
const predeterminado = computed(() => datos.value.anchos.find(a => a >= 800) ?? datos.value.anchos.at(-1)!)
</script>
