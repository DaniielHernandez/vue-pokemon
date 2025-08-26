import type { Ref } from 'vue'
import type { Pokemon } from '../entity/pokemon.interface'

export type PokemonState = {
  pokemons: Ref<Pokemon[]>
  pokemonSelected: Ref<Pokemon | null>
  loadPokemons: () => Promise<void>
  loadPokemonById: (id: string) => Promise<Pokemon | null>
}
