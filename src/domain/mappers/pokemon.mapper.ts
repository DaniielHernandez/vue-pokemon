import type { PokemonREST } from '../models/pokemon-rest.interface'
import type { Pokemon } from '../entity/pokemon.interface'

export class PokemonMapper {
  static pokemonRestToPokemon(pokemonRest: PokemonREST): Pokemon {
    return {
      id: pokemonRest.id,
      name: pokemonRest.name,
      types: pokemonRest.types.map((type) => type.type.name),
      imageUrl:
        pokemonRest.sprites.other?.['official-artwork']?.front_default ??
        pokemonRest.sprites.front_default,
      // imageUrl: pokemonRest.sprites.front_default,
      height: pokemonRest.height,
      weight: pokemonRest.weight,
      stats: pokemonRest.stats.map((stat) => ({ label: stat.stat.name, value: stat.base_stat })),
    }
  }
}
