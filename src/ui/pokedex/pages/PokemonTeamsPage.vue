<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
    <!-- Equipo Aliado -->
    <div>
      <h2 class="text-2xl font-bold mb-4 text-blue-600">Equipo Aliado</h2>
      <ul>
        <li
          v-for="pokemon in store.preferencePokemons.allyTeam.value"
          :key="pokemon.name"
          class="mb-2 p-2 rounded bg-blue-50 flex items-center gap-2"
        >
          <img
            v-if="pokemon.imageUrl"
            :src="pokemon.imageUrl"
            :alt="pokemon.name"
            class="w-10 h-10"
          />
          <span class="capitalize font-semibold">{{ pokemon.name }}</span>
        </li>
      </ul>
    </div>
    <!-- Equipo Enemigo -->
    <div>
      <h2 class="text-2xl font-bold mb-4 text-red-600">Equipo Enemigo</h2>
      <ul>
        <li
          v-for="pokemon in store.preferencePokemons.enemyTeam.value"
          :key="pokemon.name"
          class="mb-2 p-2 rounded bg-red-50 flex items-center gap-2"
        >
          <img
            v-if="pokemon.imageUrl"
            :src="pokemon.imageUrl"
            :alt="pokemon.name"
            class="w-10 h-10"
          />
          <span class="capitalize font-semibold">{{ pokemon.name }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Store } from '@/domain/stores/store'
import { inject } from 'vue'

const store = inject<Store>('store')!
</script>

<style lang="scss" scoped></style>
