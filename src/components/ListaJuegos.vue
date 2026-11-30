<script setup>
import TarjetaJuego from './TarjetaJuego.vue'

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

const emit = defineEmits(['toggle-favorito', 'eliminar'])
</script>

<template>
  <div v-if="juegos.length === 0" class="estado-vacio">
    <p>{{ mensajeVacio }}</p>
  </div>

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
