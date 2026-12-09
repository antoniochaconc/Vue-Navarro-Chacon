<script setup>
// Componente de cabecera global: muestra la marca, los enlaces de navegación y los contadores.
// Recibe los totales como props desde App.vue para mantener el componente desacoplado y presentacional.
defineProps({
  totalJuegos: {
    type: Number,
    required: true,
  },
  totalFavoritos: {
    type: Number,
    required: true,
  },
})
</script>

<template>
  <header class="cabecera">
    <div class="cabecera-interior">
      <!-- RouterLink navega entre vistas sin recargar la página (comportamiento SPA) -->
      <RouterLink to="/" class="marca">
        <span class="marca-icono">WG</span>
        <div>
          <h1>WikiGame</h1>
          <p>Wiki personal de reseñas · Navarro &amp; Chacón</p>
        </div>
      </RouterLink>

      <nav class="nav-links" aria-label="Navegación principal">
        <RouterLink to="/" class="nav-link">Catálogo</RouterLink>
        <RouterLink to="/favoritos" class="nav-link">Imprescindibles</RouterLink>
      </nav>

      <!-- Contadores reactivos que reflejan en tiempo real las reseñas y favoritos guardados -->
      <div class="nav-links">
        <span class="badge-contador">
          Reseñas: <strong>{{ totalJuegos }}</strong>
        </span>
        <span class="badge-contador">
          Imprescindibles: <strong>{{ totalFavoritos }}</strong>
        </span>
      </div>
    </div>
  </header>
</template>
