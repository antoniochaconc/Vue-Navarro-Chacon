<script setup>
// Componente de formulario controlado con validación manual para crear nuevas reseñas.
import { reactive, ref } from 'vue'
import { PLATAFORMAS } from '../data/juegosIniciales'

// Emite el evento 'agregar-resena' hacia InicioView con los datos ya validados.
const emit = defineEmits(['agregar-resena'])

// Excluimos 'Todas' porque un juego concreto debe pertenecer a una plataforma específica.
const plataformasDisponibles = PLATAFORMAS.filter((p) => p !== 'Todas')

// reactive() agrupa todos los campos del formulario en un único objeto reactivo enlazado con v-model.
const formulario = reactive({
  titulo: '',
  plataforma: plataformasDisponibles[0],
  genero: '',
  valoracion: '8.5',
  analisis: '',
  favorito: false,
})

// ref() que almacena un diccionario { campo: mensajeError } para mostrar fallos debajo de cada input.
const errores = ref({})

// Valida todos los campos antes de enviar; devuelve true si no hay errores.
function validar() {
  const nuevosErrores = {}

  if (!formulario.titulo.trim() || formulario.titulo.trim().length < 2) {
    nuevosErrores.titulo = 'El título es obligatorio (mínimo 2 caracteres).'
  }

  if (!formulario.genero.trim()) {
    nuevosErrores.genero = 'Indica el género del videojuego.'
  }

  const nota = Number(formulario.valoracion)
  if (Number.isNaN(nota) || nota < 1 || nota > 10) {
    nuevosErrores.valoracion = 'La valoración debe estar entre 1 y 10.'
  }

  if (!formulario.analisis.trim() || formulario.analisis.trim().length < 10) {
    nuevosErrores.analisis = 'Escribe un análisis breve de al menos 10 caracteres.'
  }

  errores.value = nuevosErrores
  return Object.keys(nuevosErrores).length === 0
}

// Gestiona el envío: valida, emite los datos limpios al padre y resetea el formulario.
function enviarFormulario() {
  if (!validar()) return

  emit('agregar-resena', {
    titulo: formulario.titulo.trim(),
    plataforma: formulario.plataforma,
    genero: formulario.genero.trim(),
    valoracion: Number(formulario.valoracion),
    analisis: formulario.analisis.trim(),
    favorito: formulario.favorito,
  })

  // Restablecemos los valores por defecto tras publicar la reseña.
  formulario.titulo = ''
  formulario.plataforma = plataformasDisponibles[0]
  formulario.genero = ''
  formulario.valoracion = '8.5'
  formulario.analisis = ''
  formulario.favorito = false
  errores.value = {}
}
</script>

<template>
  <section class="panel" aria-label="Añadir nueva reseña">
    <h2 style="margin-top: 0">Añadir nueva reseña</h2>

    <!-- novalidate desactiva los globos nativos del navegador para usar nuestra validación en Vue;
         @submit.prevent evita la recarga de página al enviar el formulario -->
    <form class="form-grid" novalidate @submit.prevent="enviarFormulario">
      <div class="campo">
        <label for="titulo-juego">Título del juego *</label>
        <input
          id="titulo-juego"
          v-model="formulario.titulo"
          type="text"
          placeholder="Ej. Celeste"
        />
        <span v-if="errores.titulo" class="campo-error">{{ errores.titulo }}</span>
      </div>

      <div class="campo">
        <label for="plataforma-juego">Plataforma</label>
        <select id="plataforma-juego" v-model="formulario.plataforma">
          <option v-for="plat in plataformasDisponibles" :key="plat" :value="plat">
            {{ plat }}
          </option>
        </select>
      </div>

      <div class="campo">
        <label for="genero-juego">Género *</label>
        <input
          id="genero-juego"
          v-model="formulario.genero"
          type="text"
          placeholder="Ej. Plataformas indie"
        />
        <span v-if="errores.genero" class="campo-error">{{ errores.genero }}</span>
      </div>

      <div class="campo">
        <label for="valoracion-juego">Valoración (1 - 10) *</label>
        <input
          id="valoracion-juego"
          v-model="formulario.valoracion"
          type="number"
          min="1"
          max="10"
          step="0.1"
        />
        <span v-if="errores.valoracion" class="campo-error">{{ errores.valoracion }}</span>
      </div>

      <div class="campo form-full">
        <label for="analisis-juego">Análisis *</label>
        <textarea
          id="analisis-juego"
          v-model="formulario.analisis"
          rows="3"
          placeholder="¿Qué te ha parecido la jugabilidad, historia o apartado artístico?"
        />
        <span v-if="errores.analisis" class="campo-error">{{ errores.analisis }}</span>
      </div>

      <div
        class="form-full"
        style="display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap"
      >
        <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer">
          <input v-model="formulario.favorito" type="checkbox" />
          Marcar como imprescindible
        </label>

        <button type="submit" class="btn btn-primario">
          Publicar reseña
        </button>
      </div>
    </form>
  </section>
</template>
