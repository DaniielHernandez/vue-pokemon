import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/ui/home/pages/HomePage.vue'

import { pokedexRoutes } from '@/ui/pokedex/pokedex.routes'
// import {
//   PokemonsPage,
//   PokemonInfoPage,
//   PokemonsFavoritesPage,
//   PokemonTeamsPage,
// } from '@/ui/pokedex/pages'
// import PokemonsPage from './ui/pokedex/pages/PokemonsPage.vue'
// import PokemonInfoPage from './ui/pokedex/pages/PokemonInfoPage.vue'
// import PokemonsFavoritesPage from './ui/pokedex/pages/PokemonsFavoritesPage.vue'
// import PokemonTeamsPage from './ui/pokedex/pages/PokemonTeamsPage.vue'

import { RegisterPage, LoginPage } from '@/ui/auth/pages'
// import RegisterPage from './ui/auth/pages/RegisterPage.vue'
// import LoginPage from './ui/auth/pages/LoginPage.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    ...pokedexRoutes,
    {
      name: 'home',
      path: '/',
      component: HomePage,
    },
    {
      name: 'register',
      path: '/auth/register',
      component: RegisterPage,
    },
    {
      name: 'login',
      path: '/auth/login',
      component: LoginPage,
    },
  ],
})
