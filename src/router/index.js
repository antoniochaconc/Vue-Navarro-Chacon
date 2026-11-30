import { createRouter, createWebHistory } from 'vue-router'
import InicioView from '../views/InicioView.vue'
import FavoritosView from '../views/FavoritosView.vue'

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
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
