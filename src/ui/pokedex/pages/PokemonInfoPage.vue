<template>
  <div class="grid justify-self-center items-center">
    <!-- <LoadingSpinner v-if="loading" /> -->
    <section v-if="pokemonId">
      <PokemonInfoCard v-if="pokemonSelected" :pokemon="pokemonSelected" />
    </section>
  </div>
</template>

<script setup lang="ts">
import { inject, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import type { Store } from '@/domain/stores/store'
import PokemonInfoCard from '@/ui/pokedex/components/PokemonInfoCard.vue'
const route = useRoute()
const pokemonId = +route.params.id

const store = inject<Store>('store')!
const { loadPokemonById, pokemonSelected } = store.pokemons
onMounted(async () => {
  loadPokemonById(`${pokemonId}`)
})
</script>

<style lang="scss" scoped></style>
