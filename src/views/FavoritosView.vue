<script setup>
import ListaJuegos from '../components/ListaJuegos.vue'
import { useJuegos } from '../composables/useJuegos'

const { juegosFavoritos, toggleFavorito, eliminarJuego } = useJuegos()
</script>

<template>
  <section>
    <div class="resumen-barra">
      <h2>Juegos imprescindibles ({{ juegosFavoritos.length }})</h2>
    </div>

    <ListaJuegos
      :juegos="juegosFavoritos"
      mensaje-vacio="Todavía no has marcado ningún videojuego como imprescindible."
      @toggle-favorito="toggleFavorito"
      @eliminar="eliminarJuego"
    />
  </section>
</template>
