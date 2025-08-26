import type { Ref } from 'vue'
import type { Pokemon } from '../entity/pokemon.interface'

export type PreferencePokemonsState = {
  pokemonsFavorites: Ref<Pokemon[]> // Array of favorite Pokemon IDs
  addFavoritesPokemon: (pokemon: Pokemon) => void // Method to add a favorite Pokemon
  removeFavoritesPokemon: (name: string) => void // Method to remove a favorite Pokemon by name
  // --- EQUIPOS ---
  allyTeam: Ref<Pokemon[]> // Array of ally team Pokemon
  enemyTeam: Ref<Pokemon[]> // Array of enemy team Pokemon
  addToAllyTeam: (pokemon: Pokemon) => void // Method to add a Pokemon to the ally team
  addToEnemyTeam: (pokemon: Pokemon) => void // Method to add a Pokemon to the enemy team
  removeFromAllyTeam: (name: string) => void // Method to remove a Pokemon from the ally team by name
  removeFromEnemyTeam: (name: string) => void // Method to remove a Pokemon from the enemy team by name
}
