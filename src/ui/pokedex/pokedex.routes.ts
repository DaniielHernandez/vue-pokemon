import {
  PokemonsPage,
  PokemonInfoPage,
  PokemonsFavoritesPage,
  PokemonTeamsPage,
} from '@/ui/pokedex/pages'

export const pokedexRoutes = [
  {
    name: 'pokemons',
    path: '/pokemons',
    component: PokemonsPage,
    meta: { requiresAuth: true },
  },
  {
    name: 'pokemon-info',
    path: '/pokemon/info/:id',
    component: PokemonInfoPage,
    meta: { requiresAuth: true },
  },
  {
    name: 'pokemons-favorites',
    path: '/pokemons/favorites',
    component: PokemonsFavoritesPage,
    meta: { requiresAuth: true },
  },
  {
    name: 'pokemon-teams',
    path: '/pokemons/teams',
    component: PokemonTeamsPage,
    meta: { requiresAuth: true },
  },
]
