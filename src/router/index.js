// Configuración de rutas de la SPA con Vue Router.
import { createRouter, createWebHistory } from 'vue-router'
import DetalleJuegoView from '../views/DetalleJuegoView.vue'
import FavoritosView from '../views/FavoritosView.vue'
import InicioView from '../views/InicioView.vue'

// Tabla de rutas: asocia cada URL con su nombre interno y el componente vista que debe renderizar.
const routes = [
  {
    path: '/',
    name: 'inicio',
    component: InicioView,
  },
  {
    path: '/favoritos',
    name: 'favoritos',
    component: FavoritosView,
  },
  {
    // Ruta dinámica: ":id" actúa como parámetro accesible luego mediante route.params.id
    path: '/juego/:id',
    name: 'detalle',
    component: DetalleJuegoView,
  },
]

// createWebHistory() usa la History API del navegador para tener URLs limpias (sin #).
const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
