<script setup>
// Vista de favoritos (/favoritos): reutiliza ListaJuegos filtrando solo los juegos imprescindibles.
import ListaJuegos from '../components/ListaJuegos.vue'
import { useJuegos } from '../composables/useJuegos'

// juegosFavoritos es un computed del composable que se actualiza solo al marcar/desmarcar o eliminar.
const { juegosFavoritos, toggleFavorito, eliminarJuego } = useJuegos()
</script>

<template>
  <section>
    <div class="resumen-barra">
      <h2>Juegos imprescindibles ({{ juegosFavoritos.length }})</h2>
    </div>

    <!-- Reutilizamos ListaJuegos pasándole la lista filtrada y un mensaje vacío específico -->
    <ListaJuegos
      :juegos="juegosFavoritos"
      mensaje-vacio="Todavía no has marcado ningún videojuego como imprescindible."
      @toggle-favorito="toggleFavorito"
      @eliminar="eliminarJuego"
    />
  </section>
</template>
