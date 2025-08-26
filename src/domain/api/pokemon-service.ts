// GET, UPDATE, DELETE, and POST requests
import { pokemonsApi } from '@/domain/api/pokemons-api'
import type { PokemonList } from '@/domain/models/pokemon-list.interface'
import { PokemonMapper } from '@/domain/mappers/pokemon.mapper'

// import type { Pokemon } from '../entity/pokemon.interface'
import type { PokemonREST } from '../models/pokemon-rest.interface'

export const getPokemons = async (limit: number, offset: number) => {
  // Cantidad --> Cuantos pokemonse por pagina : Cantidad constante
  // Offset --> Desde que pokemon se empieza a mostrar

  const { data } = await pokemonsApi.get<PokemonList>(`pokemon/?limit=${limit}&offset=${offset}`)

  const pokemonsRest = Promise.all(
    data.results.map(async (pokemonUrl) => {
      const { data: pokemonRest } = await pokemonsApi.get<PokemonREST>(pokemonUrl.url)
      return PokemonMapper.pokemonRestToPokemon(pokemonRest)
    }),
  )
  return pokemonsRest
  //   return pokemonsApi.get('/pokemon')
}

export const getPokemonById = async (id: string) => {
  const { data } = await pokemonsApi.get<PokemonREST>(`pokemon/${id}`)
  return PokemonMapper.pokemonRestToPokemon(data)
}
