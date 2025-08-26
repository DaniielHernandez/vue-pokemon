import { inject } from 'vue'
// import { router } from './app.router'
import type { Store } from './domain/stores/store'
import type { Router } from 'vue-router'

export const setupGuard = (router: Router) => {
  router.beforeEach((to, _from, next) => {
    const requiresAuth = to.matched.some((record) => record.meta.requiresAuth)
    // Aquí puedes agregar lógica para manejar la navegación, como autenticación
    const store = inject<Store>('store')!
    const { isLoggedIn } = store.auth

    if (requiresAuth && !isLoggedIn.value) {
      return next({ name: 'login' }) // Redirige a la página de login si no está autenticado
    }

    if (isLoggedIn.value && ['/auth/login', '/auth/register'].includes(to.path as string)) {
      return next({ name: 'pokemons' }) // Redirige a la página de pokemons si ya está autenticado
    }

    next()
  })
}
