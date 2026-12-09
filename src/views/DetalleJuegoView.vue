<script setup>
// Vista de detalle (/juego/:id): muestra la ficha completa de un videojuego concreto.
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useJuegos } from '../composables/useJuegos'

// useRoute() da acceso a los parámetros de la URL actual (route.params.id).
// useRouter() permite navegar programáticamente (ej. botón "Volver al catálogo").
const route = useRoute()
const router = useRouter()
const { obtenerPorId, toggleFavorito } = useJuegos()

// Propiedad computada que busca el juego correspondiente al id de la ruta de forma reactiva.
const juego = computed(() => obtenerPorId(route.params.id))
</script>

<template>
  <section>
    <div style="margin-bottom: 1rem">
      <button type="button" class="btn btn-secundario" @click="router.push('/')">
        ← Volver al catálogo
      </button>
    </div>

    <!-- Si existe el juego, mostramos su ficha; si el id no existe, mostramos un aviso -->
    <article v-if="juego" class="detalle-card">
      <div class="detalle-cabecera">
        <div>
          <h2>{{ juego.titulo }}</h2>
          <div class="etiquetas">
            <span class="chip">{{ juego.plataforma }}</span>
            <span class="chip">{{ juego.genero }}</span>
            <span class="chip">Año {{ juego.anio }}</span>
          </div>
        </div>
        <span class="nota-badge">{{ juego.valoracion.toFixed(1) }}</span>
      </div>

      <p style="font-size: 1.04rem; color: #dbeafe; line-height: 1.7">
        {{ juego.analisis }}
      </p>

      <div style="margin-top: 1.5rem">
        <button
          type="button"
          class="btn btn-favorito"
          :class="{ activo: juego.favorito }"
          @click="toggleFavorito(juego.id)"
        >
          {{ juego.favorito ? '★ Marcado como imprescindible' : '☆ Marcar como imprescindible' }}
        </button>
      </div>
    </article>

    <div v-else class="estado-vacio">
      <p>No se encontró ninguna reseña con ese identificador.</p>
    </div>
  </section>
</template>
