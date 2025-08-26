<template>
  <header class="bg-base-100 shadow-md">
    <div class="container mx-auto px-4 py-2 flex justify-between items-center">
      <h1 class="text-2xl font-bold">Pokedex</h1>
      <nav>
        <ul class="flex space-x-4">
          <li>
            <router-link to="/" class="hover:font-bold">Home</router-link>
          </li>
          <li>
            <router-link to="/pokemons" class="hover:font-bold">Pokemons</router-link>
          </li>
          <li>
            <router-link to="/pokemons/favorites" class="hover:font-bold">Favoritos</router-link>
          </li>
          <li>
            <router-link to="/pokemons/teams" class="hover:font-bold">Equipos</router-link>
          </li>
          <li>
            <router-link to="/auth/register" class="hover:font-bold">Registro</router-link>
          </li>
          <li>
            <router-link to="/auth/login" class="hover:font-bold">Iniciar Sesión</router-link>
          </li>
        </ul>
      </nav>
    </div>
    <div class="container mx-auto px-4 py-2">
      <p class="text-sm text-gray-500">
        {{ auth ? 'Hola! ' + auth.name : 'Invitado' }}. Bienvenido a la Pokedex! Explora tus
        pokemones favoritos.
      </p>
    </div>
  </header>
</template>

<script setup lang="ts">
import type { Store } from '@/domain/stores/store'
import { inject } from 'vue'

const store = inject<Store>('store')!
const { auth } = store.auth
</script>

<style lang="scss" scoped></style>
