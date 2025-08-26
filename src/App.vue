<template>
  <HeaderComponent />
  <RouterView />
  <div>
    <!-- <PokemonCardPage /> -->
    <!-- <PokemonsPage /> -->
  </div>
</template>

<script setup lang="ts">
// import PokemonCardPage from '@/ui/card/pages/PokemonCardPage.vue'
// import PokemonsPage from '@/ui/pokedex/pages/PokemonsPage.vue'
import HeaderComponent from '@/ui/pokedex/components/HeaderComponent.vue'
</script>

<style lang="scss" scoped></style>
