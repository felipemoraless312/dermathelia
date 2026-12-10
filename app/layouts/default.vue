<template>
  <div>
    <a href="#contenido" class="sr-only z-[60] bg-piedra-900 px-4 py-3 text-sm text-marfil focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Saltar al contenido</a>
    <SitioEncabezado />
    <main id="contenido">
      <slot />
    </main>
    <SitioPie />
    <SitioBotonWhatsapp />
  </div>
</template>
