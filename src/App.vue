<script setup>
// Componente raíz de la aplicación: muestra la cabecera fija y el contenedor de vistas del router.
import CabeceraWiki from './components/CabeceraWiki.vue'
import { useJuegos } from './composables/useJuegos'

// Obtenemos del composable los contadores globales (computed) y el posible error de localStorage (ref).
const { totalJuegos, totalFavoritos, errorAlmacenamiento } = useJuegos()
</script>

<template>
  <!-- Pasamos los totales reactivos como props a la cabecera para que se actualicen automáticamente -->
  <CabeceraWiki
    :total-juegos="totalJuegos"
    :total-favoritos="totalFavoritos"
  />

  <main class="contenedor">
    <!-- Alerta condicional que solo se renderiza si falla la lectura o escritura en localStorage -->
    <div v-if="errorAlmacenamiento" class="alerta-error" role="alert">
      {{ errorAlmacenamiento }}
    </div>

    <!-- Aquí Vue Router renderiza la vista correspondiente a la ruta activa (Inicio, Favoritos o Detalle) -->
    <RouterView />
  </main>
</template>
