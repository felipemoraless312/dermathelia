<!-- Datos de contacto verificados: dirección, teléfonos, WhatsApp, correo, horario y redes.
     El horario sólo se publica cuando la clínica lo confirma (clinica.horario.verificado). -->
<template>
  <dl class="divide-y divide-default border-y border-default">
    <div class="grid gap-2 py-6 sm:grid-cols-[9rem_1fr]">
      <dt class="text-[0.8125rem] font-medium text-piedra-500">Dirección</dt>
      <dd>
        <address class="not-italic text-[16px] leading-relaxed text-piedra-900">
          {{ clinica.direccion.calle }}, {{ clinica.direccion.colonia }}<br>
          C.P. {{ clinica.direccion.cp }}, {{ clinica.direccion.ciudad }}, {{ clinica.direccion.estado }}
        </address>
      </dd>
    </div>
    <div class="grid gap-2 py-6 sm:grid-cols-[9rem_1fr]">
      <dt class="text-[0.8125rem] font-medium text-piedra-500">Teléfonos</dt>
      <dd class="flex flex-wrap gap-x-6 gap-y-1 text-[16px] text-piedra-900">
        <a v-for="t in clinica.contacto.telefonos" :key="t" :href="enlaceTelefono(t)" class="enlace tabular-nums">{{ t }}</a>
      </dd>
    </div>
    <div class="grid gap-2 py-6 sm:grid-cols-[9rem_1fr]">
      <dt class="text-[0.8125rem] font-medium text-piedra-500">WhatsApp</dt>
      <dd class="text-[16px] text-piedra-900">
        <a :href="enlaceWhatsapp()" target="_blank" rel="noopener" class="enlace tabular-nums">{{ clinica.contacto.whatsapp }}</a>
      </dd>
    </div>
    <div class="grid gap-2 py-6 sm:grid-cols-[9rem_1fr]">
      <dt class="text-[0.8125rem] font-medium text-piedra-500">Correo</dt>
      <dd class="text-[16px] text-piedra-900">
        <a :href="`mailto:${clinica.contacto.correo}`" class="enlace break-all">{{ clinica.contacto.correo }}</a>
      </dd>
    </div>
    <div class="grid gap-2 py-6 sm:grid-cols-[9rem_1fr]">
      <dt class="text-[0.8125rem] font-medium text-piedra-500">Horario</dt>
      <dd class="text-[16px] text-piedra-900">
        <ul v-if="clinica.horario.verificado" class="space-y-1">
          <li v-for="h in clinica.horario.dias" :key="h.dias" class="flex justify-between gap-6 sm:justify-start">
            <span class="sm:w-40">{{ h.dias }}</span><span class="tabular-nums text-piedra-600">{{ h.horas }}</span>
          </li>
        </ul>
        <p v-else class="text-piedra-700">
          Consulte los horarios de atención por <a :href="enlaceWhatsapp('Hola, ¿cuáles son sus horarios de atención?')" target="_blank" rel="noopener" class="enlace text-piedra-900">WhatsApp</a> o por teléfono.
        </p>
      </dd>
    </div>
    <div class="grid gap-2 py-6 sm:grid-cols-[9rem_1fr]">
      <dt class="text-[0.8125rem] font-medium text-piedra-500">Redes</dt>
      <dd class="flex flex-wrap gap-x-6 gap-y-1 text-[16px] text-piedra-900">
        <a :href="clinica.redes.facebook" target="_blank" rel="noopener" class="enlace">Facebook</a>
        <a :href="clinica.redes.instagram" target="_blank" rel="noopener" class="enlace">Instagram</a>
      </dd>
    </div>
  </dl>
</template>

<script setup lang="ts">
import { clinica, enlaceTelefono, enlaceWhatsapp } from '~/data/clinica'
</script>
