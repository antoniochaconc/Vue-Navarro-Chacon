<script setup>
// Vista principal (/): integra el formulario de alta, el buscador con filtros y el listado de reseñas.
import { computed, ref } from 'vue'
import BuscadorPlataforma from '../components/BuscadorPlataforma.vue'
import FormularioResena from '../components/FormularioResena.vue'
import ListaJuegos from '../components/ListaJuegos.vue'
import { useJuegos } from '../composables/useJuegos'

const { juegos, toggleFavorito, agregarResena, eliminarJuego } = useJuegos()

// Estado reactivo local para los filtros de búsqueda (enlazados con v-model en BuscadorPlataforma).
const busqueda = ref('')
const plataforma = ref('Todas')

// Lista derivada (computed): combina el filtro por texto en el título y por plataforma seleccionada.
// Se recalcula automáticamente cada vez que cambia juegos, busqueda o plataforma.
const juegosFiltrados = computed(() => {
  const texto = busqueda.value.trim().toLowerCase()
  return juegos.value.filter((juego) => {
    const coincideTitulo = juego.titulo.toLowerCase().includes(texto)
    const coincidePlataforma =
      plataforma.value === 'Todas' || juego.plataforma === plataforma.value
    return coincideTitulo && coincidePlataforma
  })
})

// Restablece ambos filtros a su estado inicial.
function limpiarFiltros() {
  busqueda.value = ''
  plataforma.value = 'Todas'
}
</script>

<template>
  <section>
    <!-- Escucha el evento 'agregar-resena' del formulario y llama a la acción del composable -->
    <FormularioResena @agregar-resena="agregarResena" />

    <!-- v-model:busqueda y v-model:plataforma crean un enlace bidireccional con las props del hijo -->
    <BuscadorPlataforma
      v-model:busqueda="busqueda"
      v-model:plataforma="plataforma"
      @limpiar="limpiarFiltros"
    />

    <div class="resumen-barra">
      <h2>Reseñas publicadas ({{ juegosFiltrados.length }})</h2>
    </div>

    <ListaJuegos
      :juegos="juegosFiltrados"
      mensaje-vacio="No hay reseñas que coincidan con el título o plataforma seleccionados."
      @toggle-favorito="toggleFavorito"
      @eliminar="eliminarJuego"
    />
  </section>
</template>
