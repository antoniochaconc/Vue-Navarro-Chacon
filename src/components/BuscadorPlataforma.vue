<script setup>
// Componente de búsqueda y filtrado: permite filtrar el catálogo por título y plataforma.
import { PLATAFORMAS } from '../data/juegosIniciales'

// Props recibidas desde el padre (InicioView) para implementar el patrón v-model múltiple.
defineProps({
  busqueda: {
    type: String,
    required: true,
  },
  plataforma: {
    type: String,
    required: true,
  },
})

// Eventos emitidos al padre: 'update:busqueda' y 'update:plataforma' actualizan los v-model en InicioView.
const emit = defineEmits(['update:busqueda', 'update:plataforma', 'limpiar'])
</script>

<template>
  <section class="panel" aria-label="Buscador y filtros">
    <div class="buscador-grid">
      <div class="campo">
        <label for="buscar-titulo">Buscar por título</label>
        <!-- Enlazado bidireccional manual (:value + @input) para comunicar cambios al padre -->
        <input
          id="buscar-titulo"
          type="text"
          :value="busqueda"
          placeholder="Ej. Hollow Knight, Zelda, Elden Ring..."
          @input="emit('update:busqueda', $event.target.value)"
        />
      </div>

      <div class="campo">
        <label for="filtrar-plataforma">Filtrar por plataforma</label>
        <select
          id="filtrar-plataforma"
          :value="plataforma"
          @change="emit('update:plataforma', $event.target.value)"
        >
          <option v-for="plat in PLATAFORMAS" :key="plat" :value="plat">
            {{ plat }}
          </option>
        </select>
      </div>

      <button type="button" class="btn btn-secundario" @click="emit('limpiar')">
        Limpiar filtros
      </button>
    </div>
  </section>
</template>
