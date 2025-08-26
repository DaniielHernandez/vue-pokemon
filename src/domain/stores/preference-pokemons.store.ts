import { ref, watchEffect, type InjectionKey } from 'vue'
import { type PreferencePokemonsState } from '@/domain/stores/preference-pokemons.state'
import { type Pokemon } from '@/domain/entity/pokemon.interface'

export const preferencePokemonsKey = Symbol() as InjectionKey<PreferencePokemonsState>

export const providerPreferencePokemonsStore = (): PreferencePokemonsState => {
  const storedFavorites = JSON.parse(localStorage.getItem('favoritePokemons') || '[]') as Pokemon[]
  const pokemonsFavorites = ref<Pokemon[]>(storedFavorites)

  const addFavoritesPokemon = (pokemon: Pokemon) => {
    if (!pokemonsFavorites.value.some((p) => p.name === pokemon.name)) {
      pokemonsFavorites.value.push(pokemon)
      console.log('Added favorite pokemon:', pokemon)
      console.log('Current favorite pokemons:', pokemonsFavorites.value)
    }
  }

  const removeFavoritesPokemon = (name: string) => {
    pokemonsFavorites.value = pokemonsFavorites.value.filter((pokemon) => pokemon.name !== name)
  }

  // --- EQUIPOS ---
  const storedAlly = JSON.parse(localStorage.getItem('allyTeam') || '[]') as Pokemon[]
  const allyTeam = ref<Pokemon[]>(storedAlly)
  const storedEnemy = JSON.parse(localStorage.getItem('enemyTeam') || '[]') as Pokemon[]
  const enemyTeam = ref<Pokemon[]>(storedEnemy)

  const addToAllyTeam = (pokemon: Pokemon) => {
    // Quitar de enemigo si está
    enemyTeam.value = enemyTeam.value.filter((p) => p.name !== pokemon.name)
    // Agregar a aliado si no está
    if (!allyTeam.value.some((p) => p.name === pokemon.name)) {
      allyTeam.value.push(pokemon)
    }
  }

  const addToEnemyTeam = (pokemon: Pokemon) => {
    // Quitar de aliado si está
    allyTeam.value = allyTeam.value.filter((p) => p.name !== pokemon.name)
    // Agregar a enemigo si no está
    if (!enemyTeam.value.some((p) => p.name === pokemon.name)) {
      enemyTeam.value.push(pokemon)
    }
  }

  const removeFromAllyTeam = (name: string) => {
    allyTeam.value = allyTeam.value.filter((p) => p.name !== name)
  }

  const removeFromEnemyTeam = (name: string) => {
    enemyTeam.value = enemyTeam.value.filter((p) => p.name !== name)
  }

  watchEffect(() => {
    localStorage.setItem('favoritePokemons', JSON.stringify(pokemonsFavorites.value))
    localStorage.setItem('allyTeam', JSON.stringify(allyTeam.value))
    localStorage.setItem('enemyTeam', JSON.stringify(enemyTeam.value))
  })

  const store: PreferencePokemonsState = {
    // STATE
    pokemonsFavorites,
    allyTeam,
    enemyTeam,
    // METHODS
    addFavoritesPokemon,
    removeFavoritesPokemon,
    addToAllyTeam,
    addToEnemyTeam,
    removeFromAllyTeam,
    removeFromEnemyTeam,
  }
  return store
}
