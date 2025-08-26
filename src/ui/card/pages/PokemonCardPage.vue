<template>
  <div class="p-5 grid gap-5 justify-items-center">
    <h1 class="text-3xl font-bold">Pokemon Card Page</h1>
    <div
      class="w-full p-4 grid gap-6 justify-items-center grid-cols-[repeat(auto-fit,_minmax(250px,_1fr))]"
    >
      <PokemonCard name="bulbasaur" />
      <PokemonCard name="ivysaur" />
      <PokemonCard name="venusaur" />
      <PokemonCard name="pikachu" />
    </div>
  </div>
</template>

<script setup lang="ts">
import PokemonCard from '@/ui/card/components/PokemonCard.vue'
</script>

<style lang="scss" scoped></style>
