import { createRouter, createWebHistory } from 'vue-router'
import DetalleJuegoView from '../views/DetalleJuegoView.vue'
import FavoritosView from '../views/FavoritosView.vue'
import InicioView from '../views/InicioView.vue'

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
    path: '/juego/:id',
    name: 'detalle',
    component: DetalleJuegoView,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
