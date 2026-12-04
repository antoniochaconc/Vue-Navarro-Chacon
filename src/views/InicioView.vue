<script setup>
import { computed, ref } from 'vue'
import BuscadorPlataforma from '../components/BuscadorPlataforma.vue'
import FormularioResena from '../components/FormularioResena.vue'
import ListaJuegos from '../components/ListaJuegos.vue'
import { useJuegos } from '../composables/useJuegos'

const { juegos, toggleFavorito, agregarResena, eliminarJuego } = useJuegos()

const busqueda = ref('')
const plataforma = ref('Todas')

const juegosFiltrados = computed(() => {
  const texto = busqueda.value.trim().toLowerCase()
  return juegos.value.filter((juego) => {
    const coincideTitulo = juego.titulo.toLowerCase().includes(texto)
    const coincidePlataforma =
      plataforma.value === 'Todas' || juego.plataforma === plataforma.value
    return coincideTitulo && coincidePlataforma
  })
})

function limpiarFiltros() {
  busqueda.value = ''
  plataforma.value = 'Todas'
}
</script>

<template>
  <section>
    <FormularioResena @agregar-resena="agregarResena" />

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
