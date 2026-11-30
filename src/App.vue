<script setup>
import CabeceraWiki from './components/CabeceraWiki.vue'
import { useJuegos } from './composables/useJuegos'

const { totalJuegos, totalFavoritos, errorAlmacenamiento } = useJuegos()
</script>

<template>
  <CabeceraWiki
    :total-juegos="totalJuegos"
    :total-favoritos="totalFavoritos"
  />

  <main class="contenedor">
    <div v-if="errorAlmacenamiento" class="alerta-error" role="alert">
      {{ errorAlmacenamiento }}
    </div>

    <RouterView />
  </main>
</template>
