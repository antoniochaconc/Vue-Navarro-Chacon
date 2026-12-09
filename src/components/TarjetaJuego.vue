<script setup>
// Componente tarjeta individual: muestra la información resumida de un juego y sus acciones.
// Recibe el objeto juego por props (flujo de datos descendente).
defineProps({
  juego: {
    type: Object,
    required: true,
  },
})

// Emite eventos con el id del juego al padre (flujo ascendente) sin mutar la prop directamente.
const emit = defineEmits(['toggle-favorito', 'eliminar'])
</script>

<template>
  <article class="tarjeta">
    <div>
      <div class="tarjeta-top">
        <div>
          <h3>{{ juego.titulo }}</h3>
          <div class="etiquetas">
            <span class="chip">{{ juego.plataforma }}</span>
            <span class="chip">{{ juego.genero }}</span>
          </div>
        </div>
        <!-- toFixed(1) formatea siempre la nota con un decimal (ej. 9.0) -->
        <span class="nota-badge" title="Valoración">{{ juego.valoracion.toFixed(1) }}</span>
      </div>
      <p class="tarjeta-analisis" style="margin-top: 0.85rem">
        {{ juego.analisis }}
      </p>
    </div>

    <div class="tarjeta-acciones">
      <!-- Clase dinámica :class="{ activo: juego.favorito }" para resaltar si es imprescindible -->
      <button
        type="button"
        class="btn btn-favorito"
        :class="{ activo: juego.favorito }"
        @click="emit('toggle-favorito', juego.id)"
      >
        {{ juego.favorito ? '★ Imprescindible' : '☆ Imprescindible' }}
      </button>

      <div style="display: flex; gap: 0.45rem; align-items: center">
        <!-- Enlace a la ruta dinámica /juego/:id para ver la ficha completa -->
        <RouterLink :to="`/juego/${juego.id}`" class="btn btn-secundario" style="padding: 0.45rem 0.75rem; font-size: 0.85rem">
          Ver ficha
        </RouterLink>
        <button
          type="button"
          class="btn btn-peligro"
          @click="emit('eliminar', juego.id)"
        >
          Eliminar
        </button>
      </div>
    </div>
  </article>
</template>
