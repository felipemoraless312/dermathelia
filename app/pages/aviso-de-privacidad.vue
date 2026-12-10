<!-- BORRADOR para revisión jurídica (Ley Federal de Protección de Datos Personales en Posesión
     de los Particulares). La clínica debe validar responsable, finalidades y medios. -->
<template>
  <div>
    <SitioEncabezadoPagina
      antetitulo="Información legal"
      titulo="Aviso de privacidad"
      :ruta="[{ label: 'Aviso de privacidad', to: '/aviso-de-privacidad' }]"
    />
    <section class="border-t border-default px-5 py-20 sm:px-8 sm:py-24">
      <SitioTexto>
        <p class="bg-lino p-5 text-sm">
          <strong>Documento en revisión.</strong> Este aviso es una versión preliminar pendiente de validación por la clínica y su asesoría jurídica.
        </p>

        <h2>Responsable</h2>
        <p>
          <strong>{{ clinica.razonSocial }}</strong> ({{ clinica.marca }}, {{ clinica.nombre }}), con domicilio en {{ direccionEnLinea }}, es responsable del uso y protección de sus datos personales.
        </p>

        <h2>Datos que recabamos</h2>
        <p>
          Este sitio web no cuenta con formularios ni registra datos personales. Cuando usted se comunica con la clínica por teléfono, WhatsApp o correo electrónico, podemos recabar su nombre, teléfono, correo electrónico y el motivo de su consulta. Durante la atención médica se recaban datos de salud, considerados sensibles, que se tratan conforme a la normativa sanitaria aplicable al expediente clínico.
        </p>

        <h2>Finalidades</h2>
        <ul>
          <li>Agendar, confirmar y dar seguimiento a sus citas.</li>
          <li>Brindarle atención médica dermatológica y los servicios de farmacia que solicite.</li>
          <li>Integrar su expediente clínico conforme a la normativa aplicable.</li>
          <li>Responder a sus solicitudes de información.</li>
        </ul>

        <h2>Derechos ARCO</h2>
        <p>
          Usted puede solicitar el acceso, rectificación, cancelación u oposición al tratamiento de sus datos, así como revocar su consentimiento, enviando su solicitud a <a :href="`mailto:${clinica.contacto.correo}`">{{ clinica.contacto.correo }}</a> o presentándola en el domicilio de la clínica.
        </p>

        <h2>Servicios de terceros</h2>
        <p>
          El mapa de ubicación sólo se carga si usted lo solicita y, en ese caso, establece conexión con Google Maps. Los enlaces a WhatsApp, Facebook e Instagram le dirigen a servicios de terceros, sujetos a sus propias políticas de privacidad. Este sitio no utiliza cookies de publicidad ni de rastreo.
        </p>

        <h2>Cambios al aviso</h2>
        <p>
          Cualquier modificación a este aviso se publicará en esta misma página.
        </p>
      </SitioTexto>
    </section>
  </div>
</template>

<script setup lang="ts">
import { clinica, direccionEnLinea } from '~/data/clinica'

useCompartir({ titulo: 'Aviso de privacidad', descripcion: 'Aviso de privacidad de Dermathelia, Clínica y Farmacia Dermatológica.' })
</script>
