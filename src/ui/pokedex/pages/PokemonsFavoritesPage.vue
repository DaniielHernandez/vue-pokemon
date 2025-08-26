<template>
  <div class="p-5 grid gap-5 justify-items-center">
    <h2 class="text-2xl font-bold mb-4 text-blue-600">Favoritos</h2>
  </div>

  <div
    class="w-full p-4 grid gap-6 justify-items-center grid-cols-[repeat(auto-fit,_minmax(250px,_1fr))]"
  >
    <div v-for="favorite in pokemonsFavorites" :key="favorite.id">
      <PokemonCard :pokemon="favorite" />
    </div>
  </div>
</template>

<script setup lang="ts">
import PokemonCard from '@/ui/pokedex/components/PokemonCard.vue'
import type { Store } from '@/domain/stores/store'
import { inject } from 'vue'
const store = inject<Store>('store')!
const { pokemonsFavorites } = store.preferencePokemons
</script>

<style lang="scss" scoped></style>
