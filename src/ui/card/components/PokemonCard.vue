<template>
  <div class="card mt-12 w-60 min-h-[172px] bg-white shadow-xl grid grid-rows-[10px_auto]">
    <figure
      class="relative -mt-16 h-28 grid justify-self-center items-center z-10 cursor-pointer"
      @click="goToInfo"
    >
      <img
        v-if="pokemon.imageUrl"
        :src="pokemon.imageUrl"
        :alt="pokemon.name"
        class="w-24 h-24 object-contain drop-shadow-lg"
      />
    </figure>

    <div class="card-body items-center text-center">
      <div class="w-full flex justify-between items-center px-2">
        <span
          :class="['text-xl', isFavorite ? 'text-red-500' : 'text-gray-400', 'cursor-pointer']"
          @click="handleFavorite"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2.5"
            stroke="currentColor"
            class="size-[1.2em] fill-current"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
            />
          </svg>
        </span>
        <span class="text-sm text-gray-500">No.{{ pokemon.id }}</span>
        <span class="text-gray-500">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            class="size-6"
            :class="['text-xl', isAlly ? 'text-blue-500' : 'text-gray-400', 'cursor-pointer']"
            @click="handleAlly"
          >
            <path
              fill-rule="evenodd"
              d="M12.516 2.17a.75.75 0 0 0-1.032 0 11.209 11.209 0 0 1-7.877 3.08.75.75 0 0 0-.722.515A12.74 12.74 0 0 0 2.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 0 0 .374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 0 0-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08Zm3.094 8.016a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z"
              clip-rule="evenodd"
            />
          </svg>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            class="size-6"
            :class="['text-xl', isEnemy ? 'text-red-500' : 'text-gray-400', 'cursor-pointer']"
            @click="handleEnemy"
          >
            <path
              fill-rule="evenodd"
              d="M11.484 2.17a.75.75 0 0 1 1.032 0 11.209 11.209 0 0 0 7.877 3.08.75.75 0 0 1 .722.515 12.74 12.74 0 0 1 .635 3.985c0 5.942-4.064 10.933-9.563 12.348a.749.749 0 0 1-.374 0C6.314 20.683 2.25 15.692 2.25 9.75c0-1.39.223-2.73.635-3.985a.75.75 0 0 1 .722-.516l.143.001c2.996 0 5.718-1.17 7.734-3.08ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75ZM12 15a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75v-.008a.75.75 0 0 0-.75-.75H12Z"
              clip-rule="evenodd"
            />
          </svg>
        </span>
      </div>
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
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Pokemon } from '@/domain/entity/pokemon.interface'
import type { Store } from '@/domain/stores/store'
import { onMounted, inject, computed } from 'vue'

const store = inject<Store>('store')!
const { pokemonsFavorites, addFavoritesPokemon, removeFavoritesPokemon } = store.preferencePokemons
const { loadPokemonById } = store.pokemons

const { pokemon } = defineProps<{ pokemon: Pokemon }>()

onMounted(async () => {
  loadPokemonById(`${pokemon.id}`)
})

const typeClass = (type: string) => {
  const map: Record<string, string> = {
    grass: 'bg-green-200 text-green-900',
    poison: 'bg-purple-200 text-purple-900',
    fire: 'bg-red-200 text-red-900',
    water: 'bg-blue-200 text-blue-900',
    // Agrega más tipos según necesidad
  }
  return map[type] ?? 'bg-gray-200 text-gray-800'
}

// --- FAVORITES ---
const isFavorite = computed(() =>
  pokemonsFavorites.value.some((pokemonFavorite) => pokemonFavorite.name === pokemon.name),
)
console.log('PokemonCard isFavorite:', isFavorite.value)
console.log('PokemonCard isFavorite2:', isFavorite)

function handleFavorite() {
  if (isFavorite.value) {
    // Si ya es favorito, eliminarlo
    removeFavoritesPokemon(pokemon.name)
  } else {
    // Si no es favorito, agregarlo
    addFavoritesPokemon({
      name: pokemon.name,
      id: pokemon.id,
      imageUrl: pokemon.imageUrl,
      types: pokemon.types,
      height: pokemon.height,
      weight: pokemon.weight,
      stats: pokemon.stats,
    })
  }
}

// --- INFO ---
import { useRouter } from 'vue-router'

const router = useRouter()

function goToInfo() {
  if (pokemon.id) {
    router.push({ name: 'pokemon-info', params: { id: pokemon.id } })
  }
}

// --- EQUIPOS ---
const isAlly = computed(() =>
  store.preferencePokemons.allyTeam.value.some((pokemonAlly) => pokemonAlly.name === pokemon.name),
)
const isEnemy = computed(() =>
  store.preferencePokemons.enemyTeam.value.some(
    (pokemonEnemy) => pokemonEnemy.name === pokemon.name,
  ),
)

function handleAlly() {
  if (!isAlly.value) {
    store.preferencePokemons.removeFromEnemyTeam(pokemon.name)
    store.preferencePokemons.addToAllyTeam({
      name: pokemon.name,
      id: pokemon.id,
      imageUrl: pokemon.imageUrl,
      types: pokemon.types,
      height: pokemon.height,
      weight: pokemon.weight,
      stats: pokemon.stats,
    })
  } else {
    store.preferencePokemons.removeFromAllyTeam(pokemon.name)
  }
}

function handleEnemy() {
  if (!isEnemy.value) {
    store.preferencePokemons.removeFromAllyTeam(pokemon.name)
    store.preferencePokemons.addToEnemyTeam({
      name: pokemon.name,
      id: pokemon.id,
      imageUrl: pokemon.imageUrl,
      types: pokemon.types,
      height: pokemon.height,
      weight: pokemon.weight,
      stats: pokemon.stats,
    })
  } else {
    store.preferencePokemons.removeFromEnemyTeam(pokemon.name)
  }
}
</script>
