<template>
  <!-- <RouterView /> -->
  <div class="p-5 grid gap-5 justify-items-center">
    <h1 class="text-3xl font-bold">Pokedex {{ startIndex }} - {{ endIndex }}</h1>

    <PaginationButtons
      :currentPage="currentPage"
      :totalPages="totalPages"
      @next="goNext"
      @previous="goPrevious"
    />

    <section
      class="w-full p-4 grid gap-6 justify-items-center grid-cols-[repeat(auto-fit,_minmax(250px,_1fr))]"
    >
      <div v-for="pokemon in paginatedPokemons" :key="pokemon.id">
        <PokemonCard :pokemon="pokemon" />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import PokemonCard from '@/ui/pokedex/components/PokemonCard.vue'
import PaginationButtons from '@/ui/pokedex/components/PaginationButtons.vue'
import { usePagination } from '@/ui/pokedex/composables/usePagination'
import type { Store } from '@/domain/stores/store'
import { computed, inject, onMounted } from 'vue'
const store = inject<Store>('store')!
const { pokemons, loadPokemons } = store.pokemons

const itemsPerPage = 15

const totalItems = computed(() => pokemons.value.length)
const { currentPage, totalPages, goNext, goPrevious } = usePagination(totalItems, itemsPerPage)

const paginatedPokemons = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return pokemons.value.slice(start, end)
})

const startIndex = computed(() => {
  if (paginatedPokemons.value.length === 0) return 0
  return (currentPage.value - 1) * itemsPerPage + 1
})

const endIndex = computed(() => {
  if (paginatedPokemons.value.length === 0) return 0
  return (currentPage.value - 1) * itemsPerPage + paginatedPokemons.value.length
})

onMounted(() => {
  loadPokemons()
})
</script>

<style lang="scss" scoped></style>
