// Composable que centraliza el estado global de videojuegos y su persistencia en localStorage.
import { computed, ref, watch } from 'vue'
import { JUEGOS_INICIALES } from '../data/juegosIniciales'

const STORAGE_KEY = 'wiki_videojuegos_navarro_chacon_v1'

// Estado reactivo definido fuera de useJuegos() para compartir la misma instancia (patrón singleton)
// entre App.vue y todas las vistas sin necesidad de usar Pinia o Vuex.
const juegos = ref([])
const errorAlmacenamiento = ref('')
let inicializado = false

// Carga inicial desde localStorage; si no hay datos válidos, carga los juegos por defecto.
function cargarJuegos() {
  if (inicializado) return
  inicializado = true

  try {
    const guardado = localStorage.getItem(STORAGE_KEY)
    if (guardado) {
      const parsed = JSON.parse(guardado)
      if (Array.isArray(parsed)) {
        juegos.value = parsed
        return
      }
    }
    // Si es la primera visita, copiamos el array inicial y lo guardamos.
    juegos.value = [...JUEGOS_INICIALES]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(juegos.value))
  } catch (err) {
    errorAlmacenamiento.value =
      'No se pudieron cargar los datos guardados de localStorage. Se muestran los juegos por defecto.'
    juegos.value = [...JUEGOS_INICIALES]
  }
}

// Observador (watch) con { deep: true } para detectar cambios dentro de los objetos del array
// (por ejemplo al marcar o desmarcar favorito) y sincronizar automáticamente con localStorage.
watch(
  juegos,
  (nuevoValor) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nuevoValor))
      errorAlmacenamiento.value = ''
    } catch (err) {
      errorAlmacenamiento.value =
        'Error al guardar los cambios en localStorage. Comprueba el espacio o permisos del navegador.'
    }
  },
  { deep: true }
)

export function useJuegos() {
  cargarJuegos()

  // Propiedades computadas (computed): se recalculan automáticamente solo cuando cambia juegos.value.
  const totalJuegos = computed(() => juegos.value.length)
  const totalFavoritos = computed(
    () => juegos.value.filter((juego) => juego.favorito).length
  )
  const juegosFavoritos = computed(() =>
    juegos.value.filter((juego) => juego.favorito)
  )

  // Invierte el estado de favorito de un juego concreto por su id.
  function toggleFavorito(id) {
    const juego = juegos.value.find((item) => item.id === id)
    if (juego) {
      juego.favorito = !juego.favorito
    }
  }

  // Crea un nuevo objeto reseña con id único (timestamp) y lo inserta al principio de la lista.
  function agregarResena(nuevaResena) {
    const nuevoJuego = {
      id: Date.now(),
      titulo: nuevaResena.titulo,
      plataforma: nuevaResena.plataforma,
      genero: nuevaResena.genero,
      valoracion: Number(nuevaResena.valoracion),
      analisis: nuevaResena.analisis,
      favorito: Boolean(nuevaResena.favorito),
      anio: new Date().getFullYear(),
    }
    juegos.value.unshift(nuevoJuego)
  }

  // Elimina un juego filtrando el array para excluir el id indicado.
  function eliminarJuego(id) {
    juegos.value = juegos.value.filter((item) => item.id !== id)
  }

  // Busca un juego por id (comparando como String porque route.params.id viene como cadena).
  function obtenerPorId(id) {
    return juegos.value.find((item) => String(item.id) === String(id))
  }

  return {
    juegos,
    errorAlmacenamiento,
    totalJuegos,
    totalFavoritos,
    juegosFavoritos,
    toggleFavorito,
    agregarResena,
    eliminarJuego,
    obtenerPorId,
  }
}
