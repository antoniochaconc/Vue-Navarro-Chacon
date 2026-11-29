import { computed, ref, watch } from 'vue'
import { JUEGOS_INICIALES } from '../data/juegosIniciales'

const STORAGE_KEY = 'wiki_videojuegos_navarro_chacon_v1'

const juegos = ref([])
const errorAlmacenamiento = ref('')
let inicializado = false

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
    juegos.value = [...JUEGOS_INICIALES]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(juegos.value))
  } catch (err) {
    errorAlmacenamiento.value =
      'No se pudieron cargar los datos guardados de localStorage. Se muestran los juegos por defecto.'
    juegos.value = [...JUEGOS_INICIALES]
  }
}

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

  const totalJuegos = computed(() => juegos.value.length)
  const totalFavoritos = computed(
    () => juegos.value.filter((juego) => juego.favorito).length
  )
  const juegosFavoritos = computed(() =>
    juegos.value.filter((juego) => juego.favorito)
  )

  function toggleFavorito(id) {
    const juego = juegos.value.find((item) => item.id === id)
    if (juego) {
      juego.favorito = !juego.favorito
    }
  }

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

  function eliminarJuego(id) {
    juegos.value = juegos.value.filter((item) => item.id !== id)
  }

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
