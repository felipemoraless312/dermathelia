<template>
  <div>
    <InicioPromociones />
    <InicioDescubre />
    <InicioPortada />
    <InicioPreocupaciones />
    <InicioServicios />
    <InicioDoctora />
    <InicioCifras />
    <InicioInstalaciones />
    <InicioRedes />
    <InicioTecnologia />
    <InicioFarmacia />
    <InicioContacto />
  </div>
</template>

<script setup lang="ts">
useCompartir({
  titulo: 'Clínica y Farmacia Dermatológica en Tuxtla Gutiérrez',
  descripcion: 'Dermathelia, clínica y farmacia dermatológica de la Dra. Fanny Kramsky Soto. Dermatología médica, cosmética y láser para adultos y niños en Tuxtla Gutiérrez, Chiapas.',
})
useHead({ titleTemplate: 'Dermathelia · %s' })
</script>
