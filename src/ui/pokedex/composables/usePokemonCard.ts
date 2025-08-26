import type { Pokemon } from '@/domain/entity/pokemon.interface'
import type { ComputedRef } from 'vue'
import type { Router } from 'vue-router'

export function usePokemonCard(
  pokemon: Pokemon,
  router: Router,
  isFavorite: ComputedRef<boolean>,
  isAlly: ComputedRef<boolean>,
  isEnemy: ComputedRef<boolean>,
  addFavoritesPokemon: (pokemon: Pokemon) => void,
  addToAllyTeam: (pokemon: Pokemon) => void,
  addToEnemyTeam: (pokemon: Pokemon) => void,
  removeFavoritesPokemon: (name: string) => void,
  removeFromAllyTeam: (name: string) => void,
  removeFromEnemyTeam: (name: string) => void,
) {
  const pokemonParams: Pokemon = {
    name: pokemon.name,
    id: pokemon.id,
    imageUrl: pokemon.imageUrl,
    types: pokemon.types,
    height: pokemon.height,
    weight: pokemon.weight,
    stats: pokemon.stats,
  }

  function handleFavorite() {
    if (isFavorite.value) {
      // Si ya es favorito, eliminarlo
      removeFavoritesPokemon(pokemon.name)
    } else {
      // Si no es favorito, agregarlo
      addFavoritesPokemon(pokemonParams)
    }
  }

  function handleAlly() {
    if (!isAlly.value) {
      removeFromEnemyTeam(pokemon.name)
      addToAllyTeam(pokemonParams)
    } else {
      removeFromAllyTeam(pokemon.name)
    }
  }

  function handleEnemy() {
    if (!isEnemy.value) {
      removeFromAllyTeam(pokemon.name)
      addToEnemyTeam(pokemonParams)
    } else {
      removeFromEnemyTeam(pokemon.name)
    }
  }

  function goToInfo() {
    if (pokemon.id) {
      router.push({ name: 'pokemon-info', params: { id: pokemon.id } })
    }
  }

  return {
    goToInfo,
    handleFavorite,
    handleAlly,
    handleEnemy,
  }
}
