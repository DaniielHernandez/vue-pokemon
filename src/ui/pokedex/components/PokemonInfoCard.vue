<template>
  <div v-if="pokemon">
    <div class="card mt-12 w-60 min-h-[165px] bg-white shadow-xl grid grid-rows-[10px_auto]">
      <!-- <h2>{{ pokemon }}</h2> -->
      <figure class="relative -mt-16 h-28 grid justify-self-center items-center z-10">
        <img
          v-if="pokemon.imageUrl"
          :src="pokemon.imageUrl"
          :alt="pokemon.imageUrl"
          class="w-24 h-24 object-contain drop-shadow-lg"
        />
      </figure>
      <div class="card-body items-center text-center">
        <h2 class="card-title capitalize text-yellow-400 font-bold">{{ pokemon.name }}</h2>
        <div class="flex gap-2 mt-2">
          <span
            v-for="type in pokemon.types"
            :key="type"
            class="badge badge-md border-none items-baseline font-bold"
            :class="typeClass(type)"
          >
            {{ type }}
          </span>
        </div>
        <div class="mt-4 grid grid-cols-1 gap-2 text-sm">
          <div><span class="font-semibold">Numero de Pokedex:</span> {{ pokemon.id }}</div>
          <div><span class="font-semibold">Altura:</span> {{ pokemon.height }}</div>
          <div><span class="font-semibold">Peso:</span> {{ pokemon.weight }}</div>
        </div>
        <div class="mt-4 w-full">
          <h3 class="font-bold text-base mb-2">Estadísticas</h3>
          <!-- {{ pokemon.stats }} -->
          <ul class="grid gap-1">
            <li v-for="stat in pokemon.stats" :key="stat.label" class="flex justify-between">
              <span class="capitalize">{{ stat.label.replace('-', ' ') }}</span>
              <span class="font-mono font-bold">{{ stat.value }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Pokemon } from '@/domain/entity/pokemon.interface'
import { typeClass } from '@/shared/constants/type.class'

const { pokemon } = defineProps<{
  pokemon: Pokemon | null
}>()
</script>

<style lang="scss" scoped></style>
