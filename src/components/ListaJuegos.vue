<script setup>
// Componente contenedor reutilizable: muestra una rejilla de tarjetas o un mensaje de estado vacío.
import TarjetaJuego from './TarjetaJuego.vue'

// Recibe el array de juegos a pintar (todos o favoritos) y un mensaje personalizable si está vacío.
defineProps({
  juegos: {
    type: Array,
    required: true,
  },
  mensajeVacio: {
    type: String,
    default: 'No hay videojuegos que coincidan con tu búsqueda.',
  },
})

// Reemite hacia la vista padre los eventos generados en cada TarjetaJuego.
const emit = defineEmits(['toggle-favorito', 'eliminar'])
</script>

<template>
  <!-- Renderizado condicional: si no hay elementos, mostramos el estado vacío -->
  <div v-if="juegos.length === 0" class="estado-vacio">
    <p>{{ mensajeVacio }}</p>
  </div>

  <!-- v-for con :key única (juego.id) para que Vue optimice la actualización del DOM -->
  <div v-else class="grid-juegos">
    <TarjetaJuego
      v-for="juego in juegos"
      :key="juego.id"
      :juego="juego"
      @toggle-favorito="emit('toggle-favorito', $event)"
      @eliminar="emit('eliminar', $event)"
    />
  </div>
</template>
