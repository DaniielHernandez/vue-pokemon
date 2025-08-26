import { provide, ref, type InjectionKey } from 'vue'
import { type PokemonState } from '@/domain/stores/pokemon.state'
import { getPokemonById, getPokemons } from '@/domain/api/pokemon-service'
import { type Pokemon } from '@/domain/entity/pokemon.interface'
// import { PokemonMapper } from '../mappers/pokemon.mapper'

export const pokemonsKey = Symbol() as InjectionKey<PokemonState>

//   // const page = ref(1)
//   // const loading = ref(false)

//   // nextPage, prefPage
//   // watch
//   // loading

export const providerPokemnonStore = (): PokemonState => {
  const pokemons = ref<Pokemon[]>([])
  const limit = 500
  const offset = ref(0)
  const pokemonSelected = ref<Pokemon | null>(null)

  const loadPokemons = async () => {
    // Logic to load pokemons
    try {
      // loading.value = true // Set loading state to true
      const pokemonsResponse = await getPokemons(limit, offset.value)
      pokemons.value = pokemonsResponse // Asigna los datos al ref
      // pokemons.value = PokemonMapper.pokemonRestToPokemon(pokemonsResponse)
      // console.log('Response :', pokemons.value)
    } catch (error) {
      console.error('Error loading pokemons:', error)
    } finally {
      // Optionally handle any cleanup or final actions
    }
  }

  const loadPokemonById = async (id: string): Promise<Pokemon | null> => {
    try {
      const pokemonResponse = await getPokemonById(id)
      pokemonSelected.value = pokemonResponse // Asigna el pokemon seleccionado
      return pokemonResponse // Returns the pokemon data
    } catch (error) {
      console.error('Error loading pokemon:', error)
      return null
    } finally {
      // Optionally handle any cleanup or final actions
    }
  }

  const store: PokemonState = {
    // State
    pokemons,
    pokemonSelected,
    // Actions
    loadPokemons,
    loadPokemonById,
  }

  provide(pokemonsKey, store)
  return store
}
