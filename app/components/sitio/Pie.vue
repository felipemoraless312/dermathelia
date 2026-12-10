<!-- Pie de página: llamado final, datos de contacto, información profesional y legal. -->
<template>
  <footer class="degradado-marca text-marfil/80">
    <!-- Llamado final -->
    <div class="mx-auto max-w-(--ui-container) px-5 pb-16 pt-20 sm:px-8 sm:pt-28 lg:px-12 2xl:px-20">
      <div v-if="!enServicio" class="grid items-end gap-10 border-b border-marfil/12 pb-16 lg:grid-cols-[1.4fr_1fr] lg:pb-20">
        <h2 v-revelar class="titular text-[2.4rem] text-marfil sm:text-6xl lg:text-7xl">
          Su piel merece<br>una mirada experta.
        </h2>
        <div v-revelar="120" class="flex flex-col gap-3 sm:flex-row lg:justify-end">
          <a :href="enlaceWhatsapp()" target="_blank" rel="noopener" class="boton boton-claro">
            Agendar por WhatsApp <UIcon name="i-lucide-arrow-right" class="flecha size-4" />
          </a>
          <a :href="enlaceTelefono(clinica.contacto.telefonos[0])" class="boton border border-marfil/30 text-marfil hover:border-marfil">
            Llamar
          </a>
        </div>
      </div>

      <div class="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]" :class="enServicio ? '' : 'pt-14'">
        <div class="space-y-6">
          <MarcaLogotipo claro />
          <p class="font-serif text-2xl italic leading-snug text-cobre-200">{{ clinica.eslogan }}</p>
          <p class="max-w-xs text-sm leading-relaxed text-marfil/60">
            {{ clinica.especialidades }}. {{ clinica.trayectoria }}.
          </p>
          <div class="flex gap-3">
            <a v-for="r in redes" :key="r.label" :href="r.href" target="_blank" rel="noopener" :aria-label="r.label" class="flex size-10 items-center justify-center rounded-full border border-marfil/20 transition-colors hover:border-cobre-300 hover:text-cobre-200">
              <UIcon :name="r.icono" class="size-4" />
            </a>
          </div>
        </div>

        <nav aria-label="Pie: servicios" class="space-y-4 text-sm">
          <p class="text-[0.8125rem] font-medium text-cobre-200">Servicios</p>
          <ul class="space-y-2.5">
            <li v-for="c in categorias" :key="c.slug">
              <NuxtLink :to="`/servicios/${c.slug}`" class="enlace hover:text-marfil">{{ c.titulo }}</NuxtLink>
            </li>
          </ul>
        </nav>

        <div class="space-y-4 text-sm">
          <p class="text-[0.8125rem] font-medium text-cobre-200">Visítenos</p>
          <address class="not-italic leading-relaxed">
            {{ clinica.direccion.calle }}<br>
            {{ clinica.direccion.colonia }}, C.P. {{ clinica.direccion.cp }}<br>
            {{ clinica.direccion.ciudad }}, {{ clinica.direccion.estado }}
          </address>
          <a :href="clinica.direccion.mapa" target="_blank" rel="noopener" class="inline-flex items-center gap-2 text-marfil">
            <span class="enlace">Cómo llegar</span> <UIcon name="i-lucide-arrow-up-right" class="size-3.5" />
          </a>
        </div>

        <div class="space-y-4 text-sm">
          <p class="text-[0.8125rem] font-medium text-cobre-200">Contacto</p>
          <ul class="space-y-2.5">
            <li v-for="t in clinica.contacto.telefonos" :key="t">
              <a :href="enlaceTelefono(t)" class="enlace hover:text-marfil">Tel. {{ t }}</a>
            </li>
            <li>
              <a :href="enlaceWhatsapp()" target="_blank" rel="noopener" class="enlace hover:text-marfil">WhatsApp {{ clinica.contacto.whatsapp }}</a>
            </li>
            <li>
              <a :href="`mailto:${clinica.contacto.correo}`" class="enlace break-all hover:text-marfil">{{ clinica.contacto.correo }}</a>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Información profesional y legal -->
    <div class="border-t border-marfil/10">
      <div class="mx-auto flex max-w-(--ui-container) flex-col gap-5 px-5 py-8 text-xs leading-relaxed text-marfil/50 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12 2xl:px-20">
        <p>
          <span class="text-marfil/75">{{ doctora.nombre }}</span> · Céd. Prof. {{ cedula('Cédula profesional') }} · Céd. Esp. {{ cedula('Cédula de especialidad') }} · COFEPRIS {{ cedula('COFEPRIS') }} · Certificada por el {{ doctora.certificacion.consejo }}
        </p>
        <p class="flex flex-wrap gap-x-5 gap-y-2">
          <span>© {{ anio }} {{ clinica.razonSocial }}</span>
          <NuxtLink to="/aviso-de-privacidad" class="enlace hover:text-marfil">Aviso de privacidad</NuxtLink>
          <NuxtLink to="/creditos" class="enlace hover:text-marfil">Créditos de imagen</NuxtLink>
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { clinica, doctora, enlaceTelefono, enlaceWhatsapp } from '~/data/clinica'
import { categorias } from '~/data/servicios'

const anio = new Date().getFullYear()
// Las páginas de servicios ya cierran con su propio llamado; aquí no se repite.
const ruta = useRoute()
const enServicio = computed(() => ruta.path.startsWith('/servicios/'))
const cedula = (etiqueta: string) => doctora.credenciales.find(c => c.etiqueta === etiqueta)?.valor

const redes = [
  { label: 'Instagram', href: clinica.redes.instagram, icono: 'i-lucide-instagram' },
  { label: 'Facebook', href: clinica.redes.facebook, icono: 'i-lucide-facebook' },
  { label: 'Escríbanos por WhatsApp', href: enlaceWhatsapp(), icono: 'i-lucide-message-circle' },
]
</script>
