// Punto de entrada de la aplicación Vue: crea la instancia raíz, registra el router y monta en #app.
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/styles.css'

// .use(router) habilita la navegación SPA (RouterView/RouterLink) antes de montar la app en el DOM.
createApp(App).use(router).mount('#app')
